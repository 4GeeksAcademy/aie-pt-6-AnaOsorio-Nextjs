"use client";

import Link from "next/link";
import { SearchBar } from "./SearchBar";

type NavbarProps = {
  onSearch: (value: string) => void;
};

export const Navbar = ({ onSearch }: NavbarProps) => {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center gap-3">
        <Link href="/" className="shrink-0 text-lg font-bold text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2">
          Estancia
        </Link>
        <SearchBar onSearch={onSearch} />
        <Link href="/catalog" aria-label="Abrir catálogo" className="grid size-11 shrink-0 place-items-center rounded-full border border-zinc-300 text-zinc-700">
          ☰
        </Link>
      </div>
    </header>
  );
};
