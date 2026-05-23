<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransactionController;
use App\Http\Controllers\AccountController;
use App\Http\Controllers\BudgetController;
use App\Http\Controllers\DashboardController; // New Controller
use App\Http\Controllers\OnboardingController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Public Route
Route::get('/', function () {
    return auth()->check() ? redirect()->route('dashboard') : redirect()->route('login');
});

// Authenticated Routes
Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('/welcome', function () {
        // If they already have accounts, don't let them see this page, send them home
        if (auth()->user()->accounts()->count() > 0) {
            return redirect()->route('dashboard');
        }
        return Inertia::render('Welcome');
    })->name('onboarding.welcome');
    Route::post('/onboarding', [OnboardingController::class, 'store'])->name('onboarding.store');
    // Dashboard - The main landing page
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/accounts', [AccountController::class, 'index'])->name('accounts.index');
    Route::post('/accounts', [AccountController::class, 'store'])->name('accounts.store');
    Route::delete('/accounts/{account}', [AccountController::class, 'destroy'])->name('accounts.destroy');

    //
    Route::get('/budget', [BudgetController::class, 'index'])->name('budgets.index');
    Route::post('/budget', [BudgetController::class, 'store'])->name('budgets.store');
    // Transactions
    Route::get('/transactions', [TransactionController::class, 'index'])->name('transactions.index');
    Route::post('/transactions', [TransactionController::class, 'store'])->name('transactions.store');
    Route::delete('/transactions/{transaction}', [TransactionController::class, 'destroy'])->name('transactions.destroy');

    // Accounts
    //Route::get('/accounts', [AccountController::class, 'index'])->name('accounts.index');

    // Budgets
   // Route::get('/budget', [BudgetController::class, 'index'])->name('budgets.index');

    // Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';
