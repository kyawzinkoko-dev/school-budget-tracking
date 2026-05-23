<?php

namespace App\Http\Controllers;

use App\Models\Account;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AccountController extends Controller
{
    public function index()
    {
        return Inertia::render('Accounts/Index', [
            'accounts' => auth()->user()->accounts()->latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:bank,cash,ewallet,savings',
            'balance' => 'required|numeric',
        ]);

        auth()->user()->accounts()->create([
            'name' => $validated['name'],
            'type' => $validated['type'],
            'balance' => $validated['balance'],
            'initial_balance' => $validated['balance'], // Track starting point
        ]);

        return redirect()->back()->with('success', 'New wallet added!');
    }

    public function destroy(Account $account)
    {
        // Senior Tip: Don't let users delete their only account
        if (auth()->user()->accounts()->count() <= 1) {
            return redirect()->back()->withErrors(['message' => 'You must keep at least one account.']);
        }

        $account->delete();
        return redirect()->back();
    }
}