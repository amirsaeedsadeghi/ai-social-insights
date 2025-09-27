<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Http\Requests\EstimateCaptionRequest;
use App\Http\Requests\GenerateCaptionRequest;
use App\Http\Requests\NextPostRequest;
use App\Services\AIService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;

/**
 * Class AIController
 *
 * Handles AI-powered features for real estate content marketing.
 * Provides endpoints for generating captions, estimating ROI,
 * and suggesting next post ideas using the Gemini API.
 *
 * Example usage (routes/api.php):
 * ```php
 * Route::post('/ai/caption', [AIController::class, 'generateCaption']);
 * Route::post('/ai/roi', [AIController::class, 'estimateROI']);
 * Route::post('/ai/next', [AIController::class, 'nextPost']);
 * ```
 *
 * @package App\Http\Controllers\Api\V1
 */
class AIController extends Controller
{
    use ApiResponse;

    /**
     * Create a new AIController instance.
     *
     * @param AIService $ai The service used for communicating with the Gemini API.
     */
    public function __construct(protected AIService $ai) {}

    /**
     * Generate 3 captions for a real estate listing.
     *
     * @param GenerateCaptionRequest $request Validated request containing language, platform, and description.
     *
     * @return JsonResponse JSON response with an array of up to 3 caption variants.
     */
    public function generateCaption(GenerateCaptionRequest $request): JsonResponse
    {
        $prompt = "Write exactly 3 {$request->lang} {$request->platform} captions with hashtags for this real estate listing:\n\n\"{$request->description}\"\n\nRules:\n- Return only 3 captions.\n- Each caption must be on a separate line.\n- Do not add explanations or numbering.";

        try {
            $result = $this->ai->generate($prompt);
            $captions = preg_split("/\r\n|\n|\r/", trim($result));
            return $this->success(['variants' => array_slice($captions, 0, 3)], "Captions generated");
        } catch (\Exception $e) {
            return $this->fail($e->getMessage(), 500);
        }
    }

    /**
     * Estimate ROI metrics for a given caption.
     *
     * @param EstimateCaptionRequest $request Validated request containing caption and platform.
     *
     * @return JsonResponse JSON response with ROI score, reach, CTR, and lead potential.
     */
    public function estimateROI(EstimateCaptionRequest $request): JsonResponse
    {
        $prompt = "Analyze this {$request->platform} caption:\n\n".$request->caption."\n\n".
          "Predict the following 4 values:\n".
          "-ROI Score (only a number between 0 and 100)\n".
          "-Expected Reach (only a number, no commas or text, e.g., 5689)\n".
          "-Expected CTR (only a percentage number with %, e.g., 3.4%)\n".
          "-Lead Potential (one of: Low, Medium, High)\n".
          "Return each value on a new line. Do not add explanations or labels.";

        try {
            $result = $this->ai->generate($prompt);
            $lines = preg_split("/\r\n|\n|\r/", trim($result));

            $data = [
                'score' => (int) preg_replace('/\D/', '', $lines[0] ?? 0),
                'reach' => (int) preg_replace('/\D/', '', $lines[1] ?? 0),
                'ctr'   => preg_replace('/[^0-9.]/', '', $lines[2] ?? '0') . "%",
                'lead'  => ucfirst(strtolower($lines[3] ?? 'Unknown')),
            ];

            return $this->success($data, "ROI estimated");
        } catch (\Exception $e) {
            return $this->fail($e->getMessage(), 500);
        }
    }

    /**
     * Suggest an idea for the next social media post.
     *
     * @param NextPostRequest $request Validated request containing platform and date.
     *
     * @return JsonResponse JSON response with a short post suggestion.
     */
    public function nextPost(NextPostRequest $request): JsonResponse
    {
        $prompt = "Suggest one idea for a {$request->platform} post for a real estate page. ".
        "Today's date: {$request->date}. ".
        "Just return the idea in one short sentence, no explanations.";

        try {
            $result = $this->ai->generate($prompt);
            $line = preg_split("/\r\n|\n|\r/", trim($result))[0];
            return $this->success(['suggestion' => $line], "Next post suggestion");
        } catch (\Exception $e) {
            return $this->fail($e->getMessage(), 500);
        }
    }
}
