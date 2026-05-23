<?php

namespace App\Http\Controllers;

use App\Models\Account;
use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $now = Carbon::now();

        // 1. Total Net Worth (Sum of all account balances)
        $totalBalance = Account::where('user_id', $user->id)->sum('balance');

        // 2. Monthly Stats
        $monthlyTransactions = Transaction::where('user_id', $user->id)
            ->whereMonth('date', $now->month)
            ->whereYear('date', $now->year)
            ->get();

        $income = $monthlyTransactions->where('type', 'income')->sum('amount');
        $expense = $monthlyTransactions->where('type', 'expense')->sum('amount');

        // 3. Recent Activity (Last 5)
        $recentTransactions = Transaction::with(['category', 'account'])
            ->where('user_id', $user->id)
            ->latest('date')
            ->latest('created_at')
            ->take(5)
            ->get();

        return Inertia::render('Dashboard', [
            'accounts'=>Account::all(),
            'categories'=>Category::all(),
            'stats' => [
                'totalBalance' => (float)$totalBalance,
                'monthlyIncome' => (float)$income,
                'monthlyExpense' => (float)$expense,
            ],
            'recentTransactions' => $recentTransactions,
        ]);
    }
}
