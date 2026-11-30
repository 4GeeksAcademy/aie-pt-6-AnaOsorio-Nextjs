import Link from "next/link";

export const Breadcrumb = () => {
  return (
    <nav aria-label="Migas de pan" className="mb-6">
      <Link href="/catalog" className="inline-flex min-h-11 items-center text-sm font-semibold text-zinc-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
        ← Volver al catálogo
      </Link>
    </nav>
  );
};
