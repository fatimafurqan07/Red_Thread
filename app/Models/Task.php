<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $fillable = ['case_id','title','done'];
    protected $casts = ['done' => 'boolean'];
}
