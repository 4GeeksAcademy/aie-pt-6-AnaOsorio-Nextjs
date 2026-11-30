"use client";

import Link from "next/link";
import { useState } from "react";
import { properties } from "@/lib/properties";
import { CatalogHeader } from "@/components/CatalogHeader";
import { PropertyMap } from "@/components/PropertyMap";
import { PropertyGrid } from "@/components/PropertyGrid";

export default function CatalogPage() {
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const sortedProperties = [...properties].sort((first, second) =>
    sortOrder === "asc" ? first.price - second.price : second.price - first.price,
  );

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Link href="/" className="mb-4 inline-flex min-h-11 items-center text-sm font-semibold text-zinc-700 underline-offset-4 hover:underline">
          ← Inicio
        </Link>
        <CatalogHeader resultCount={sortedProperties.length} sortOrder={sortOrder} onSortChange={setSortOrder} />
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,.8fr)]">
          <PropertyGrid properties={sortedProperties} />
          <PropertyMap properties={sortedProperties} />
        </div>
      </div>
    </main>
  );
}
