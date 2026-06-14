<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TimelineEvent extends Model
{
    protected $fillable = ['case_id','date','time','title','source','type'];
    protected $casts = ['date' => 'date'];
}
