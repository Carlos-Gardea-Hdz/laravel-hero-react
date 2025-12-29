<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    /** @use HasFactory<\Database\Factories\CourseFactory> */
    use HasFactory;

    // 👇 AGREGA ESTO
    protected $fillable = [
        'name',
        'slug',
        'description',
        'user_id',
        'image_url',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
