<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index() { return Message::orderByDesc('id')->get(); }
    public function show($id) { return Message::findOrFail($id); }
    public function store(Request $r) { return Message::create($r->all()); }
    public function update(Request $r, $id) { $m = Message::findOrFail($id); $m->update($r->all()); return $m; }
    public function destroy($id) { Message::findOrFail($id)->delete(); return response()->noContent(); }
}
