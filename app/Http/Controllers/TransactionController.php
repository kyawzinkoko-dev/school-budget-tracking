<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\Account;
use App\Models\Category;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        // Senior Tip: Default to current month if no date is provided
        $month = $request->input('month', Carbon::now()->format('Y-m'));
        $date = Carbon::parse($month);

        $transactions = Transaction::with(['category', 'account'])
            ->whereMonth('date', $date->month)
            ->whereYear('date', $date->year)
            ->orderBy('date', 'desc')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Transactions/Index', [
            'transactions' => $transactions,
            'accounts' => Account::all(),
            'categories' => Category::all(),
            'currentMonth' => $month,
            'stats' => [
                'income' => $transactions->where('type', 'income')->sum('amount'),
                'expense' => $transactions->where('type', 'expense')->sum('amount'),
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'amount'      => 'required|numeric|min:0.01',
            'type'        => 'required|in:income,expense,transfer',
            'category_id' => 'required|exists:categories,id',
            'account_id'  => 'required|exists:accounts,id',
            'date'        => 'required|date',
            'description' => 'nullable|string|max:255',
        ]);

        // Wrap in a Database Transaction for safety
        DB::transaction(function () use ($validated) {
            $transaction = auth()->user()->transactions()->create($validated);

            // Update Account Balance
            $account = Account::lockForUpdate()->find($validated['account_id']);

            if ($validated['type'] === 'income') {
                $account->increment('balance', $validated['amount']);
            } else {
                $account->decrement('balance', $validated['amount']);
            }
        });

        return redirect()->back()->with('success', 'Transaction saved.');
    }

    public function destroy(Transaction $transaction)
    {
        // Senior Tip: Reverse the balance before deleting
        DB::transaction(function () use ($transaction) {
            $account = Account::find($transaction->account_id);

            if ($transaction->type === 'income') {
                $account->decrement('balance', $transaction->amount);
            } else {
                $account->increment('balance', $transaction->amount);
            }

            $transaction->delete();
        });

        return redirect()->back();
    }
}