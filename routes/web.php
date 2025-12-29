<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReactCourseController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    Route::get('/react-courses/create', [ReactCourseController::class, 'create'])->name('react.courses.create');
    Route::post('/react-courses', [ReactCourseController::class, 'store'])->name('react.courses.store');
});

Route::get('/hola-react', function () {
    // Busca el archivo en resources/js/Pages/HolaMundo.tsx
    return Inertia::render('HolaMundo', [
        'saludo' => '¡Hola desde Laravel hacia React!',
        'usuario' => 'Carlos Hero'
    ]);
});

Route::get('/react-courses', [ReactCourseController::class, 'index'])->name('react.courses.index');

require __DIR__ . '/auth.php';
