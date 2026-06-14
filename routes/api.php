<?php

use App\Http\Controllers\Api\AchievementController;
use App\Http\Controllers\Api\CaseController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\EvidenceController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\NoteController;
use App\Http\Controllers\Api\StatsController;
use App\Http\Controllers\Api\SuspectController;
use App\Http\Controllers\Api\TaskController;
use App\Http\Controllers\Api\TimelineEventController;
use Illuminate\Support\Facades\Route;

Route::get('/stats', [StatsController::class, 'index']);

Route::apiResource('cases', CaseController::class);
Route::get('cases/{id}/evidence', [CaseController::class, 'evidence']);
Route::get('cases/{id}/suspects', [CaseController::class, 'suspects']);
Route::get('cases/{id}/notes',    [CaseController::class, 'notes']);
Route::get('cases/{id}/timeline', [CaseController::class, 'timeline']);
Route::get('cases/{id}/tasks',    [CaseController::class, 'tasks']);

Route::apiResource('evidence',     EvidenceController::class);
Route::apiResource('suspects',     SuspectController::class);
Route::apiResource('notes',        NoteController::class);
Route::apiResource('timeline',     TimelineEventController::class);
Route::apiResource('tasks',        TaskController::class);
Route::apiResource('messages',     MessageController::class);
Route::apiResource('achievements', AchievementController::class);
Route::apiResource('contacts',     ContactController::class);
