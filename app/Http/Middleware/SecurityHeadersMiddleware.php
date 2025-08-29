<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeadersMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);
        
        // Get security headers from config
        $headers = config('security.headers', []);
        
        // Add security headers
        foreach ($headers as $header => $value) {
            $response->headers->set($header, $value);
        }
        
        // Add CSP header if enabled
        if (config('security.csp.enabled', true)) {
            $cspDirectives = config('security.csp.directives', []);
            $cspHeader = collect($cspDirectives)
                ->map(fn($value, $directive) => "$directive $value")
                ->implode('; ');
            
            $response->headers->set('Content-Security-Policy', $cspHeader);
        }
        
        // Remove potentially dangerous headers
        $response->headers->remove('X-Powered-By');
        $response->headers->remove('Server');
        
        return $response;
    }
}
