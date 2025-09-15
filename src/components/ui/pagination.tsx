"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export default function Pagination({
    page,
    pageCount,
}: {
    page: number;
    pageCount: number;
}) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const createHref = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        if (page <= 1) params.delete("page");
        else params.set("page", String(page));
        return `${pathname}?${params.toString()}`;
    };

    const prev = Math.max(1, page - 1);
    const next = Math.min(pageCount, page + 1);

    const start = Math.max(1, page - 2);
    const end = Math.min(pageCount, start + 4);
    const pages = Array.from({ length: end - start + 1 }, (_, i) => start + i);

    return (
        <>
            <nav className="mt-8 text-white flex items-center justify-center gap-2" aria-label="Paginación">
                <Link
                    aria-label="Anterior"
                    className={`px-3 py-2 border rounded hidden sm:block ${page === 1 ? "pointer-events-none opacity-50" : ""}`}
                    href={createHref(prev)}
                >
                    ← Anterior
                </Link>

                {start > 1 && (
                    <>
                        <Link className="px-3 py-2 border rounded border-black" href={createHref(1)}>
                            1
                        </Link>
                        {start > 2 && <span className="px-2">…</span>}
                    </>
                )}

                {pages.map((p) => {
                    console.log(p === page)

                    return (
                        <Link
                            key={p}
                            href={createHref(p)}
                            aria-current={p === page ? "page" : undefined}
                            className={`px-3 py-2 border rounded ${p === page ? "bg-black text-white" : "border-black"
                                }`}
                        >
                            {p}
                        </Link>
                    )
                })}

                {end < pageCount && (
                    <>
                        {end < pageCount - 1 && <span className="px-2">…</span>}
                        <Link className="px-3 py-2 border rounded border-black" href={createHref(pageCount)}>
                            {pageCount}
                        </Link>
                    </>
                )}

                <Link
                    aria-label="Siguiente"
                    className={`px-3 py-2 border hidden sm:block rounded ${page === pageCount ? "pointer-events-none opacity-50" : ""}`}
                    href={createHref(next)}
                >
                    Siguiente →
                </Link>
            </nav>

            <nav className="flex items-center justify-center gap-2 text-white mt-4">
                <Link
                    aria-label="Anterior"
                    className={`px-3 py-2 border rounded block sm:hidden ${page === 1 ? "pointer-events-none opacity-50" : ""}`}
                    href={createHref(prev)}
                >
                    ← Anterior
                </Link>
                <Link
                    aria-label="Siguiente"
                    className={`px-3 py-2 border block sm:hidden rounded ${page === pageCount ? "pointer-events-none opacity-50" : ""}`}
                    href={createHref(next)}
                >
                    Siguiente →
                </Link>
            </nav>
        </>
    );
}
