<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function index() { return Contact::orderBy('name')->get(); }
    public function show($id) { return Contact::findOrFail($id); }
    public function store(Request $r) { return Contact::create($r->all()); }
    public function update(Request $r, $id) { $m = Contact::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Contact::findOrFail($id)->delete(); return response()->noContent(); }
}
