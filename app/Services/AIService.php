<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Http\Client\Response;
use Exception;

/**
 * Class AIService
 *
 * Service class for interacting with Google's Gemini API.
 * Handles sending prompts to the API and retrieving AI-generated responses.
 *
 * Example usage:
 * ```php
 * $aiService = app(AIService::class);
 * $result = $aiService->generate("Write me a poem about the sea.");
 * ```
 *
 * @package App\Services
 */
class AIService
{
    /**
     * The base URL for the Gemini API.
     *
     * @var string
     */
    protected string $baseUrl;

    /**
     * The model name used for content generation.
     *
     * @var string
     */
    protected string $model;

    /**
     * AIService constructor.
     *
     * Initializes API configuration values from environment variables.
     *
     * @return void
     */
    public function __construct()
    {
        $this->baseUrl = env('GEMINI_URL');
        $this->model   = env('GEMINI_MODEL');
    }

    /**
     * Send a prompt to Gemini API and retrieve the generated text.
     *
     * @param string $prompt The user input or instruction to be processed by the AI model.
     *
     * @throws Exception If the API call fails or returns an error.
     *
     * @return string The generated text response from Gemini, or an empty string if unavailable.
     */
    public function generate(string $prompt): string
    {
        /** @var Response $response */
        $response = Http::withHeaders([
            'Content-Type'  => 'application/json',
            'X-goog-api-key' => env('GEMINI_API_KEY'),
        ])->post("{$this->baseUrl}/{$this->model}:generateContent", [
            'contents' => [['parts' => [['text' => $prompt]]]]
        ]);

        if ($response->failed()) {
            throw new Exception("Gemini API Error: " . $response->body());
        }

        return $response->json('candidates.0.content.parts.0.text') ?? '';
    }
}
