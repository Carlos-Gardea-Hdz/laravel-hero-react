import { useState } from "react";
import { Head } from "@inertiajs/react";

// 1. Definimos la "forma" de los datos que vienen de Laravel (TypeScript)
interface Props {
    saludo: string;
    usuario: string;
}

// 2. El Componente recibe las 'props'
export default function HolaMundo({ saludo, usuario }: Props) {
    // ESTADO: Una variable que React vigila.
    // count: el valor actual (empieza en 0).
    // setCount: la función para cambiar ese valor.
    const [count, setCount] = useState(0);

    return (
        <>
            <Head title="Hola React" />

            <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white p-4">
                <h1 className="text-6xl font-bold text-indigo-500 mb-4">
                    ⚛️ + 🐘
                </h1>

                <h2 className="text-3xl font-semibold mb-6">{saludo}</h2>

                <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
                    <p className="text-gray-300 text-lg">
                        Bienvenido al futuro,{" "}
                        <span className="text-indigo-400 font-bold">
                            {usuario}
                        </span>
                        .
                    </p>
                    <p className="mt-4 text-sm text-gray-500">
                        Esta página se renderizó sin recargar el navegador.
                    </p>
                </div>
                <div className="mt-8 flex flex-col items-center gap-4">
                    <p className="text-xl text-white">
                        Has hecho clic{" "}
                        <span className="text-yellow-400 font-mono text-2xl">
                            {count}
                        </span>{" "}
                        veces.
                    </p>

                    <button
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded transition text-white font-bold"
                        onClick={() => setCount(count + 1)} // <--- ¡La magia!
                    >
                        ¡Súbeme!
                    </button>
                </div>
            </div>
        </>
    );
}
