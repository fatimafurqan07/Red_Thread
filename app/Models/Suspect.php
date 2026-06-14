<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Suspect extends Model
{
    protected $fillable = ['case_id','name','age','occupation','relationship','status','suspicion','image','traits','alibi','motive'];
    protected $casts = ['traits' => 'array'];
}
