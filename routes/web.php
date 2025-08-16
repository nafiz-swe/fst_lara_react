<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Auth\CustomerRegisterController;


Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});


Route::get('/customers/register', [CustomerRegisterController::class, 'create'])
    ->name('customers.register.show');

Route::post('/customers/register', [CustomerRegisterController::class, 'store'])
    ->name('customers.register.store');

Route::get('/customers/list', function () {
    return Inertia::render('Customers/List');
})->name('customers.list');

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
