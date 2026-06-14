<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\TimelineEvent;
use Illuminate\Http\Request;

class TimelineEventController extends Controller
{
    public function index() { return TimelineEvent::orderBy('date')->orderBy('time')->get(); }
    public function show($id) { return TimelineEvent::findOrFail($id); }
    public function store(Request $r) { return TimelineEvent::create($r->all()); }
    public function update(Request $r, $id) { $m = TimelineEvent::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { TimelineEvent::findOrFail($id)->delete(); return response()->noContent(); }
}
