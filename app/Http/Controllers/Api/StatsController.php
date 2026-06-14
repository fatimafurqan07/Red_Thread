<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CaseFile;
use App\Models\Evidence;
use App\Models\Suspect;
use App\Models\Task;

class StatsController extends Controller
{
    public function index() {
        return [
            'activeCases'   => CaseFile::where('status','Active')->count(),
            'evidenceItems' => Evidence::count(),
            'suspects'      => Suspect::count(),
            'casesSolved'   => CaseFile::where('status','Solved')->count(),
            'tasksPending'  => Task::where('done', false)->count(),
            'breakdown'     => [
                ['name' => 'Active',  'value' => CaseFile::where('status','Active')->count()],
                ['name' => 'New',     'value' => CaseFile::where('status','New')->count()],
                ['name' => 'On Hold', 'value' => CaseFile::where('status','On Hold')->count()],
                ['name' => 'Solved',  'value' => CaseFile::where('status','Solved')->count()],
                ['name' => 'Cold',    'value' => CaseFile::where('status','Cold')->count()],
            ],
        ];
    }
}
