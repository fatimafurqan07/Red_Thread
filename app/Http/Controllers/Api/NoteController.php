<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function index() { return Note::orderByDesc('id')->get(); }
    public function show($id) { return Note::findOrFail($id); }
    public function store(Request $r) { return Note::create($r->all()); }
    public function update(Request $r, $id) { $m = Note::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Note::findOrFail($id)->delete(); return response()->noContent(); }
}
