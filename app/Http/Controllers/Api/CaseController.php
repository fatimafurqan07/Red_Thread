<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CaseFile;
use Illuminate\Http\Request;

class CaseController extends Controller
{
    public function index() {
        return CaseFile::orderByDesc('id')->get();
    }

    public function show($id) {
        return CaseFile::with(['suspects','evidence','notes','timelineEvents','tasks'])->findOrFail($id);
    }

    public function store(Request $r) {
        $data = $r->validate([
            'code' => 'required|string|unique:cases,code',
            'title' => 'required|string',
            'description' => 'nullable|string',
            'status' => 'in:Active,Solved,On Hold,New,Cold',
            'priority' => 'in:Low,Medium,High,Critical',
            'progress' => 'integer|min:0|max:100',
            'difficulty' => 'integer|min:1|max:5',
            'image' => 'nullable|string',
            'location' => 'nullable|string',
            'victim' => 'nullable|string',
            'start_date' => 'nullable|date',
            'crime_type' => 'nullable|string',
        ]);
        return CaseFile::create($data);
    }

    public function update(Request $r, $id) {
        $case = CaseFile::findOrFail($id);
        $case->update($r->all());
        return $case;
    }

    public function destroy($id) {
        CaseFile::findOrFail($id)->delete();
        return response()->noContent();
    }

    public function evidence($id) { return CaseFile::findOrFail($id)->evidence; }
    public function suspects($id) { return CaseFile::findOrFail($id)->suspects; }
    public function notes($id) { return CaseFile::findOrFail($id)->notes; }
    public function timeline($id) { return CaseFile::findOrFail($id)->timelineEvents; }
    public function tasks($id) { return CaseFile::findOrFail($id)->tasks; }
}
