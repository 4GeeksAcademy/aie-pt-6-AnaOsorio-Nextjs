"use client";

import { useState } from "react";

type SearchBarProps = {
  onSearch: (value: string) => void;
};

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [value, setValue] = useState("");

  const handleChange = (nextValue: string) => {
    setValue(nextValue);
    onSearch(nextValue);
  };

  return (
    <label className="flex min-h-11 flex-1 items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 shadow-sm">
      <span aria-hidden="true" className="text-zinc-600">⌕</span>
      <span className="sr-only">Buscar destino o alojamiento</span>
      <input
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        placeholder="¿A dónde quieres ir?"
        className="min-w-0 flex-1 bg-transparent text-sm text-zinc-900 outline-none"
      />
    </label>
  );
};
