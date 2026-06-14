<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Evidence;
use Illuminate\Http\Request;

class EvidenceController extends Controller
{
    public function index() { return Evidence::orderByDesc('id')->get(); }
    public function show($id) { return Evidence::findOrFail($id); }
    public function store(Request $r) { return Evidence::create($r->all()); }
    public function update(Request $r, $id) { $m = Evidence::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Evidence::findOrFail($id)->delete(); return response()->noContent(); }
}
