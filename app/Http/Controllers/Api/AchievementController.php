<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use Illuminate\Http\Request;

class AchievementController extends Controller
{
    public function index() { return Achievement::all(); }
    public function show($id) { return Achievement::findOrFail($id); }
    public function store(Request $r) { return Achievement::create($r->all()); }
    public function update(Request $r, $id) { $m = Achievement::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Achievement::findOrFail($id)->delete(); return response()->noContent(); }
}
