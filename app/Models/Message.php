<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = ['from','role','body','ago','unread'];
    protected $casts = ['unread' => 'boolean'];
}
