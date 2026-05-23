<?php

namespace App\Http\Controllers;

use App\Models\Budget;
use App\Models\Category;
use App\Models\Transaction;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Carbon\Carbon;

class BudgetController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        // 1. Get all Expense Categories (System defaults + User created)
        $categories = Category::where('type', 'expense')
            ->where(function ($q) use ($user) {
                $q->whereNull('user_id')->orWhere('user_id', $user->id);
            })->get();

        // 2. Get the User's current Budget limits
        $budgets = Budget::where('user_id', $user->id)->get();

        // 3. Calculate total spending for the CURRENT MONTH per category
        $spending = Transaction::where('user_id', $user->id)
            ->where('type', 'expense')
            ->whereMonth('date', Carbon::now()->month)
            ->whereYear('date', Carbon::now()->year)
            ->selectRaw('category_id, sum(amount) as total')
            ->groupBy('category_id')
            ->pluck('total', 'category_id');

        // 4. Combine data for the frontend
        $budgetData = $categories->map(function ($cat) use ($budgets, $spending) {
            $budget = $budgets->firstWhere('category_id', $cat->id);

            return [
                'category_id' => $cat->id,
                'category_name' => $cat->name,
                'limit' => $budget ? (float)$budget->amount : 0,
                'spent' => (float)($spending[$cat->id] ?? 0),
            ];
        });

        return Inertia::render('Budgets/Index', [
            'budgets' => $budgetData
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'amount' => 'required|numeric|min:0',
        ]);

        $currentMonth = \Carbon\Carbon::now()->format('Y-m');
        Budget::updateOrCreate(
            ['user_id' => auth()->id(),
             'category_id' => $validated['category_id'],
                'month' => $currentMonth,
             ],
            ['amount' => $validated['amount']],

        );

        return redirect()->back()->with('success', 'Budget Updated');
    }
}