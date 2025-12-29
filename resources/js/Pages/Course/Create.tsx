import { Head, useForm, Link } from "@inertiajs/react";
import { FormEventHandler } from "react";

export default function Create() {
    // 1. HOOK USEFORM (La joya de la corona)
    // Definimos los campos iniciales
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        slug: "",
        description: "",
    });

    // 2. MANEJO DEL ENVÍO
    const submit: FormEventHandler = (e) => {
        e.preventDefault(); // Evita que el navegador recargue
        post(route("react.courses.store")); // Envía los datos a Laravel
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8 flex justify-center items-center">
            <Head title="Crear Curso React" />

            <div className="w-full max-w-md bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
                <h1 className="text-2xl font-bold mb-6 text-indigo-400">
                    Crear Nuevo Curso (React)
                </h1>

                <form onSubmit={submit} className="space-y-6">
                    {/* NOMBRE */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Nombre
                        </label>
                        <input
                            type="text"
                            className="w-full bg-gray-700 border-gray-600 rounded text-white focus:ring-indigo-500"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                        />
                        {errors.name && (
                            <div className="text-red-400 text-sm mt-1">
                                {errors.name}
                            </div>
                        )}
                    </div>

                    {/* SLUG */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Slug
                        </label>
                        <input
                            type="text"
                            className="w-full bg-gray-700 border-gray-600 rounded text-white focus:ring-indigo-500"
                            value={data.slug}
                            onChange={(e) => setData("slug", e.target.value)}
                        />
                        {errors.slug && (
                            <div className="text-red-400 text-sm mt-1">
                                {errors.slug}
                            </div>
                        )}
                    </div>

                    {/* DESCRIPCIÓN */}
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">
                            Descripción
                        </label>
                        <textarea
                            rows={4}
                            className="w-full bg-gray-700 border-gray-600 rounded text-white focus:ring-indigo-500"
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                        />
                        {errors.description && (
                            <div className="text-red-400 text-sm mt-1">
                                {errors.description}
                            </div>
                        )}
                    </div>

                    {/* BOTONES */}
                    <div className="flex items-center justify-between mt-4">
                        <Link
                            href={route("react.courses.index")}
                            className="text-gray-400 hover:text-white text-sm"
                        >
                            Cancelar
                        </Link>

                        <button
                            type="submit"
                            disabled={processing} // Deshabilita si está enviando
                            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded transition disabled:opacity-50"
                        >
                            {processing ? "Guardando..." : "Crear Curso"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
