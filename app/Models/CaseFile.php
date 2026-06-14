<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class CaseFile extends Model
{
    protected $table = 'cases';

    protected $fillable = [
        'code', 'title', 'description', 'status', 'priority', 'progress',
        'difficulty', 'image', 'location', 'victim', 'start_date', 'crime_type',
    ];

    protected $casts = [
        'start_date' => 'date',
    ];

    public function suspects(): HasMany { return $this->hasMany(Suspect::class, 'case_id'); }
    public function evidence(): HasMany { return $this->hasMany(Evidence::class, 'case_id'); }
    public function notes(): HasMany { return $this->hasMany(Note::class, 'case_id'); }
    public function timelineEvents(): HasMany { return $this->hasMany(TimelineEvent::class, 'case_id'); }
    public function tasks(): HasMany { return $this->hasMany(Task::class, 'case_id'); }
}
