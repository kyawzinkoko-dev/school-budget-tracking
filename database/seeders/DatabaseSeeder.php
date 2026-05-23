<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    // database/seeders/CategorySeeder.php
    public function run(): void
    {
        $categories = [
            ['name' => 'Food & Drink', 'type' => 'expense', 'icon' => 'utensils'],
            ['name' => 'Shopping', 'type' => 'expense', 'icon' => 'shopping-bag'],
            ['name' => 'Transportation', 'type' => 'expense', 'icon' => 'car'],
            ['name' => 'Rent/Bills', 'type' => 'expense', 'icon' => 'home'],
            ['name' => 'Salary', 'type' => 'income', 'icon' => 'money-bill-wave'],
            ['name' => 'Freelance', 'type' => 'income', 'icon' => 'laptop-code'],
            ['name' => 'Investment', 'type' => 'income', 'icon' => 'chart-line'],
        ];

        foreach ($categories as $cat) {
            \App\Models\Category::create($cat);
        }
        User::create([
            'name' => 'testuser',
            'email' => 'test@gmail.com',
            'password' => bcrypt('password')
        ]);
    }
}
