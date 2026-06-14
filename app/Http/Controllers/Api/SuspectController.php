<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Suspect;
use Illuminate\Http\Request;

class SuspectController extends Controller
{
    public function index() { return Suspect::orderByDesc('id')->get(); }
    public function show($id) { return Suspect::findOrFail($id); }
    public function store(Request $r) { return Suspect::create($r->all()); }
    public function update(Request $r, $id) { $m = Suspect::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Suspect::findOrFail($id)->delete(); return response()->noContent(); }
}
