<?php

namespace App\Http\Middleware;

use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();
       
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user(),
            ],
            'accounts' => $request->user()
                ? $request->user()->accounts()->select('id', 'name', 'type', 'balance')->get()
                : [],
            'categories' => $request->user()
                ? \App\Models\Category::where(function ($q) use ($request) {
                    $q->whereNull('user_id')->orWhere('user_id', $request->user()->id);
                })->get()
                : [],
        ];
    }
}
