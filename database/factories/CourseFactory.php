<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Course>
 */
class CourseFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),

            // Genera una oración aleatoria para el nombre
            'name' => $this->faker->sentence(),

            // Genera un slug basado en una palabra aleatoria
            'slug' => $this->faker->slug(),

            // Genera un párrafo de texto
            'description' => $this->faker->paragraph(),

            // Una URL de imagen falsa
            'image_url' => $this->faker->imageUrl(640, 480, 'education', true),
        ];
    }
}
