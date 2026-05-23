<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
            Schema::create('transactions', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained()->onDelete('cascade');
                $table->foreignId('account_id')->constrained()->onDelete('cascade');

                // If a category is deleted, we keep the transaction as "Uncategorized"
                $table->foreignId('category_id')->nullable()->constrained()->onDelete('set null');

                $table->decimal('amount', 15, 2);
                $table->enum('type', ['income', 'expense', 'transfer']);

                $table->date('date'); // User-defined date
                $table->string('description')->nullable();
                $table->string('payee')->nullable(); // Who did they pay or get money from?

                // Required for transfers (e.g., move money from Bank to Cash)
                $table->foreignId('target_account_id')->nullable()->constrained('accounts')->onDelete('cascade');

                $table->timestamps();
                $table->softDeletes();

                // Index for fast reporting
                $table->index(['user_id', 'date']);
            });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
