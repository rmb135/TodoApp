<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Cache\RateLimiter;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response as BaseResponse;

class RateLimitMiddleware
{
    protected $limiter;

    public function __construct(RateLimiter $limiter)
    {
        $this->limiter = $limiter;
    }

    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string $type = 'general'): BaseResponse
    {
        $key = $this->resolveRequestSignature($request, $type);
        
        $limits = $this->getLimits($type);
        
        if ($this->limiter->tooManyAttempts($key, $limits['max'])) {
            return $this->buildResponse($key, $limits['max'], $limits['decay']);
        }
        
        $this->limiter->hit($key, $limits['decay']);
        
        $response = $next($request);
        
        return $this->addHeaders(
            $response, $limits['max'], 
            $this->calculateRemainingAttempts($key, $limits['max'])
        );
    }
    
    /**
     * Resolve the request signature.
     */
    protected function resolveRequestSignature(Request $request, string $type): string
    {
        $user = Auth::user();
        
        if ($user) {
            return sprintf('rate_limit:%s:%s:%s', $type, $user->id, $request->ip());
        }
        
        return sprintf('rate_limit:%s:%s', $type, $request->ip());
    }
    
    /**
     * Get rate limits based on type.
     */
    protected function getLimits(string $type): array
    {
        return match($type) {
            'auth' => ['max' => 5, 'decay' => 60 * 15], // 5 attempts per 15 minutes for auth
            'api' => ['max' => 100, 'decay' => 60], // 100 requests per minute for API
            'bulk' => ['max' => 10, 'decay' => 60], // 10 bulk operations per minute
            'file_upload' => ['max' => 20, 'decay' => 60 * 5], // 20 uploads per 5 minutes
            default => ['max' => 60, 'decay' => 60], // 60 requests per minute for general
        };
    }
    
    /**
     * Create a 'too many attempts' response.
     */
    protected function buildResponse(string $key, int $maxAttempts, int $decayMinutes): Response
    {
        $retryAfter = $this->limiter->availableIn($key);
        
        return response()->json([
            'message' => 'Too many requests. Please try again later.',
            'retry_after' => $retryAfter,
        ], 429, [
            'Retry-After' => $retryAfter,
            'X-RateLimit-Limit' => $maxAttempts,
            'X-RateLimit-Remaining' => 0,
        ]);
    }
    
    /**
     * Add rate limit headers to response.
     */
    protected function addHeaders($response, int $maxAttempts, int $remainingAttempts)
    {
        $response->headers->add([
            'X-RateLimit-Limit' => $maxAttempts,
            'X-RateLimit-Remaining' => max(0, $remainingAttempts),
        ]);
        
        return $response;
    }
    
    /**
     * Calculate remaining attempts.
     */
    protected function calculateRemainingAttempts(string $key, int $maxAttempts): int
    {
        return $maxAttempts - $this->limiter->attempts($key);
    }
}
