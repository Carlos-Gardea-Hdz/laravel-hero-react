<?php

use App\Models\User;
use App\Models\Course;

test('la página de cursos carga correctamente', function () {
    // 1. Crear usuario y datos falsos
    $user = User::factory()->create();
    Course::factory(3)->create(['user_id' => $user->id]);

    // 2. El robot entra a la página
    $response = $this->actingAs($user)->get('/react-courses');

    // 3. Verificamos que todo esté OK (Status 200)
    $response->assertStatus(200);
});

test('se puede crear un curso nuevo via formulario', function () {
    $user = User::factory()->create();

    // El robot envía el formulario
    $response = $this->actingAs($user)
        ->post('/react-courses', [
            'name' => 'Curso Automatizado',
            'slug' => 'curso-auto',
            'description' => 'Este curso fue creado por un robot 🤖',
        ]);

    // Verificamos redirección y base de datos
    $response->assertRedirect(route('react.courses.index'));

    $this->assertDatabaseHas('courses', [
        'name' => 'Curso Automatizado',
    ]);
});
