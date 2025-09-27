<?php

namespace App\Traits;

use Illuminate\Http\JsonResponse;

/**
 * Trait ApiResponse
 *
 * Provides a standardized structure for JSON API responses.
 * Ensures consistency across controllers and services by 
 * wrapping success and failure responses in a common format.
 *
 * Example usage:
 * ```php
 * return $this->success(['id' => 1], 'Record created successfully');
 * return $this->fail('Invalid credentials', 401);
 * ```
 *
 * @package App\Traits
 */
trait ApiResponse
{
    /**
     * Return a successful JSON response.
     *
     * @param mixed       $data    The data payload to be returned in the response.
     * @param string      $message A human-readable success message. Default: "OK".
     * @param int         $code    HTTP status code. Default: 200.
     *
     * @return JsonResponse
     */
    protected function success($data, string $message = "OK", int $code = 200): JsonResponse
    {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data'    => $data,
        ], $code);
    }

    /**
     * Return a failure JSON response.
     *
     * @param string $message A human-readable error message. Default: "Error".
     * @param int    $code    HTTP status code. Default: 400.
     *
     * @return JsonResponse
     */
    protected function fail(string $message = "Error", int $code = 400): JsonResponse
    {
        return response()->json([
            'success' => false,
            'message' => $message,
        ], $code);
    }
}
