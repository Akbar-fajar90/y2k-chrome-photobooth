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
        Schema::create('temporary_strips', function (Blueprint $table) {
            $table->string('id', 36)->primary();
            $table->string('file_name', 150);
            $table->string('file_path', 255);
            $table->unsignedTinyInteger('frame_count');
            $table->string('frame_style', 50);
            $table->string('accent_color', 30);
            $table->timestamp('expires_at');
            $table->timestamps();
        });
        Schema::table('temporary_strips', function (Blueprint $table) {
            $table->index('expires_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('temporary_strips');
    }
};
