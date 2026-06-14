<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Evidence extends Model
{
    protected $table = 'evidence';
    protected $fillable = ['case_id','title','type','image','description','collected_at'];
    protected $casts = ['collected_at' => 'date'];
}
