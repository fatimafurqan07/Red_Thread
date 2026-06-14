<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('cases', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('status', ['Active', 'Solved', 'On Hold', 'New', 'Cold'])->default('New');
            $table->enum('priority', ['Low', 'Medium', 'High', 'Critical'])->default('Medium');
            $table->unsignedTinyInteger('progress')->default(0);
            $table->unsignedTinyInteger('difficulty')->default(1);
            $table->string('image')->nullable();
            $table->string('location')->nullable();
            $table->string('victim')->nullable();
            $table->date('start_date')->nullable();
            $table->string('crime_type')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('cases');
    }
};
