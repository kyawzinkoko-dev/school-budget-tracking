<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class OnboardingController extends Controller
{
    // app/Http/Controllers/OnboardingController.php
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255', // e.g., "Main Bank" or "Cash"
            'type' => 'required|in:bank,cash,savings',
            'balance' => 'required|numeric',
        ]);

        $account = auth()->user()->accounts()->create([
            'name' => $validated['name'],
            'type' => $validated['type'],
            'initial_balance' => $validated['balance'],
            'balance' => $validated['balance'], // Start with the initial amount
            'currency' => 'MMK',
        ]);

        return redirect()->route('dashboard');
    }
}
