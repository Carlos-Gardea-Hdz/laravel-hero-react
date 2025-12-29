<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;
use Inertia\Inertia; // <--- El puente mágico


class ReactCourseController extends Controller
{
    public function index()
    {
        // 1. Pedimos los cursos con el usuario dueño (Eager Loading)
        $courses = Course::with('user')->orderBy('id', 'desc')->paginate(12);

        // 2. En lugar de 'view()', usamos 'Inertia::render()'
        // Mandamos los datos como props
        return Inertia::render('Course/Index', [
            'courses' => $courses
        ]);
    }

    public function create()
    {
        return Inertia::render('Course/Create');
    }

    public function store(Request $request)
    {
        // 1. Validamos (Igual que siempre)
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'slug' => 'required|unique:courses,slug',
            'description' => 'required|string',
        ]);

        // 2. Guardamos (La magia de Eloquent)
        // Usamos $request->user() para vincularlo al usuario actual
        $request->user()->courses()->create($validated);

        // 3. Redirigimos
        return redirect()->route('react.courses.index');
    }
}
