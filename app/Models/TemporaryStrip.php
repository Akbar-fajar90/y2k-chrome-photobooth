<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class TemporaryStrip extends Model
{
    protected $fillable = [
        'file_name',
        'file_path',
        'frame_count',
        'frame_style',
        'accent_color',
        'expires_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
        'frame_count' => 'integer',
    ];

    protected function fileName(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => $value,
            set: fn ($value) => strtoupper(str_replace(' ', '-', $value)),
        );
    }

    protected function frameCount(): Attribute
    {
        return Attribute::make(
            get: fn ($value) => (int) $value,
            set: fn ($value) => (int) $value,
        );
    }
}
