<?php

use App\Http\Controllers\Api\v1\HealthController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::prefix('v1')->group(function () {
    Route::get('/health', HealthController::class);
    
    // TODO: Add authenticated routes
    // Route::middleware('auth:sanctum')->group(function () {
    //     // Protected routes
    // });
});

