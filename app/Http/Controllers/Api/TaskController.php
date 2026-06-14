<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index() { return Task::orderByDesc('id')->get(); }
    public function show($id) { return Task::findOrFail($id); }
    public function store(Request $r) { return Task::create($r->all()); }
    public function update(Request $r, $id) { $m = Task::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Task::findOrFail($id)->delete(); return response()->noContent(); }
}
