<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CustomerApiController;

Route::get('/customers', [CustomerApiController::class, 'index']);
