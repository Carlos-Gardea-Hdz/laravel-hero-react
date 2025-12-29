import { Head } from "@inertiajs/react";
import Pagination from "@/Components/Pagination";

// DEFINICIÓN DE TIPOS (El contrato de tus datos)
interface User {
    id: number;
    name: string;
}

interface Course {
    id: number;
    name: string;
    slug: string;
    description: string;
    image_url: string | null;
    user: User; // <--- Relación anidada
}

interface Props {
    courses: {
        data: Course[]; // Los cursos viven DENTRO de 'data'
        links: any[]; // Enlaces de paginación (Next, Prev)
    };
}

export default function Index({ courses }: Props) {
    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <Head title="Cursos React" />

            <h1 className="text-4xl font-bold mb-8 text-indigo-400 border-b border-gray-700 pb-4">
                Catálogo de Cursos (Versión React ⚛️)
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* MAP = El foreach de JavaScript
                    Por cada 'course', pintamos una tarjeta.
                */}
                {courses.data.map((course) => (
                    <div
                        key={course.id}
                        className="bg-gray-800 rounded-lg overflow-hidden shadow-lg border border-gray-700 hover:border-indigo-500 transition"
                    >
                        <img
                            src={
                                course.image_url ||
                                "https://via.placeholder.com/640x480/333333?text=Sin+Imagen"
                            }
                            alt={course.name}
                            className="w-full h-48 object-cover opacity-75 hover:opacity-100 transition"
                        />

                        <div className="p-5">
                            <h2 className="text-xl font-bold mb-2 truncate">
                                {course.name}
                            </h2>
                            <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                                {course.description}
                            </p>

                            <div className="flex items-center justify-between mt-4">
                                <span className="text-xs font-mono text-indigo-300 bg-indigo-900 px-2 py-1 rounded">
                                    @{course.user.name}
                                </span>
                                <button className="text-sm font-bold text-white bg-indigo-600 px-3 py-1 rounded hover:bg-indigo-500">
                                    Ver más
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <Pagination links={courses.links} />
        </div>
    );
}
