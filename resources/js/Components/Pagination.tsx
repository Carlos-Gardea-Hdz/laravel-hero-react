import { Link } from "@inertiajs/react";

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface Props {
    links: PaginationLink[];
}

export default function Pagination({ links }: Props) {
    return (
        <div className="flex flex-wrap justify-center gap-1 mt-8">
            {links.map((link, key) =>
                link.url === null ? (
                    // Caso 1: Botón deshabilitado (ej: "Anterior" cuando estás en la página 1)
                    <div
                        key={key}
                        className="px-4 py-2 text-sm text-gray-500 bg-gray-800 border border-gray-700 rounded opacity-50 cursor-not-allowed"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    // Caso 2: Botón normal o activo
                    <Link
                        key={key}
                        href={link.url}
                        className={`px-4 py-2 text-sm border rounded hover:bg-gray-700 transition ${
                            link.active
                                ? "bg-indigo-600 text-white border-indigo-600" // Estilo Activo
                                : "bg-gray-800 text-gray-300 border-gray-700" // Estilo Normal
                        }`}
                        // dangerouslySetInnerHTML es necesario porque Laravel manda símbolos HTML como &laquo;
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                )
            )}
        </div>
    );
}
