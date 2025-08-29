<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Security Configuration
    |--------------------------------------------------------------------------
    |
    | This file contains security-related configuration for the application,
    | including input validation, file upload restrictions, and other
    | security measures.
    |
    */

    /*
    |--------------------------------------------------------------------------
    | Input Validation
    |--------------------------------------------------------------------------
    |
    | Configuration for input validation and sanitization
    |
    */
    'validation' => [
        'todo' => [
            'title_max_length' => 255,
            'description_max_length' => 1000,
            'tags_max_count' => 10,
            'tag_max_length' => 50,
        ],
        'category' => [
            'name_max_length' => 255,
            'description_max_length' => 500,
            'color_pattern' => '/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Rate Limiting
    |--------------------------------------------------------------------------
    |
    | Configuration for rate limiting different types of requests
    |
    */
    'rate_limits' => [
        'auth' => [
            'max_attempts' => 5,
            'decay_minutes' => 15,
        ],
        'api' => [
            'max_attempts' => 100,
            'decay_minutes' => 1,
        ],
        'bulk_operations' => [
            'max_attempts' => 10,
            'decay_minutes' => 1,
        ],
        'file_upload' => [
            'max_attempts' => 20,
            'decay_minutes' => 5,
        ],
        'general' => [
            'max_attempts' => 60,
            'decay_minutes' => 1,
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Content Security Policy (CSP)
    |--------------------------------------------------------------------------
    |
    | Content Security Policy configuration
    |
    */
    'csp' => [
        'enabled' => env('CSP_ENABLED', true),
        'directives' => [
            'default-src' => "'self'",
            'script-src' => "'self' 'unsafe-inline' 'unsafe-eval' http://localhost:* http://[::1]:* http://127.0.0.1:* https://localhost:*",
            'style-src' => "'self' 'unsafe-inline' https://fonts.googleapis.com https://fonts.bunny.net",
            'font-src' => "'self' https://fonts.gstatic.com https://fonts.bunny.net data:",
            'img-src' => "'self' data: https:",
            'connect-src' => "'self' http://localhost:* http://[::1]:* http://127.0.0.1:* https://localhost:* ws://localhost:* ws://[::1]:* ws://127.0.0.1:* wss://localhost:*",
            'frame-ancestors' => "'none'",
            'object-src' => "'none'",
            'base-uri' => "'self'",
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | File Upload Security
    |--------------------------------------------------------------------------
    |
    | Security settings for file uploads
    |
    */
    'uploads' => [
        'max_file_size' => 2048, // KB
        'allowed_mimes' => [
            'images' => ['jpg', 'jpeg', 'png', 'gif', 'webp'],
            'documents' => ['pdf', 'doc', 'docx', 'txt'],
        ],
        'virus_scan_enabled' => env('VIRUS_SCAN_ENABLED', false),
    ],

    /*
    |--------------------------------------------------------------------------
    | Input Sanitization
    |--------------------------------------------------------------------------
    |
    | Configuration for sanitizing user inputs
    |
    */
    'sanitization' => [
        'strip_tags' => true,
        'remove_scripts' => true,
        'allowed_html_tags' => '<p><br><strong><em><ul><ol><li>',
        'max_input_vars' => 1000,
    ],

    /*
    |--------------------------------------------------------------------------
    | Session Security
    |--------------------------------------------------------------------------
    |
    | Security settings for sessions
    |
    */
    'session' => [
        'httponly' => true,
        'secure' => env('SESSION_SECURE_COOKIE', false),
        'same_site' => 'lax',
        'regenerate_on_login' => true,
        'timeout_minutes' => 120,
    ],

    /*
    |--------------------------------------------------------------------------
    | Password Security
    |--------------------------------------------------------------------------
    |
    | Password strength and security requirements
    |
    */
    'password' => [
        'min_length' => 8,
        'require_uppercase' => true,
        'require_lowercase' => true,
        'require_numbers' => true,
        'require_symbols' => false,
        'max_attempts' => 5,
        'lockout_duration' => 15, // minutes
    ],

    /*
    |--------------------------------------------------------------------------
    | Two-Factor Authentication
    |--------------------------------------------------------------------------
    |
    | Settings for 2FA security
    |
    */
    'two_factor' => [
        'enabled' => true,
        'recovery_codes_count' => 8,
        'recovery_codes_length' => 10,
        'qr_code_size' => 200,
        'window' => 1, // Number of time slices to check
    ],

    /*
    |--------------------------------------------------------------------------
    | Trusted Proxies
    |--------------------------------------------------------------------------
    |
    | Configuration for trusted proxies when behind a load balancer
    |
    */
    'trusted_proxies' => [
        'ips' => env('TRUSTED_PROXY_IPS', ''),
        'headers' => [
            'X-Forwarded-For',
            'X-Forwarded-Proto',
            'X-Forwarded-Host',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Security Headers
    |--------------------------------------------------------------------------
    |
    | Additional security headers to include in responses
    |
    */
    'headers' => [
        'X-Content-Type-Options' => 'nosniff',
        'X-Frame-Options' => 'DENY',
        'X-XSS-Protection' => '1; mode=block',
        'Referrer-Policy' => 'strict-origin-when-cross-origin',
        'Permissions-Policy' => 'camera=(), microphone=(), geolocation=()',
    ],

    /*
    |--------------------------------------------------------------------------
    | Audit Logging
    |--------------------------------------------------------------------------
    |
    | Configuration for security audit logging
    |
    */
    'audit' => [
        'enabled' => env('AUDIT_LOGGING_ENABLED', true),
        'log_channel' => 'security',
        'events' => [
            'login_attempts',
            'password_changes',
            'permission_changes',
            'data_exports',
            'bulk_operations',
        ],
    ],
];