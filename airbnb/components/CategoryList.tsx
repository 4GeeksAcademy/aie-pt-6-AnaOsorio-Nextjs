"use client";

import { useState } from "react";

type CategoryListProps = {
  onCategoryChange: (category: string) => void;
};

const categories = ["Todos", "Playa", "Mansiones", "Tendencias", "Cabañas", "Diseño"];

export const CategoryList = ({ onCategoryChange }: CategoryListProps) => {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const selectCategory = (category: string) => {
    setActiveCategory(category);
    onCategoryChange(category);
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-2" aria-label="Categorías">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          aria-pressed={activeCategory === category}
          onClick={() => selectCategory(category)}
          className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-medium transition ${activeCategory === category ? "bg-zinc-900 text-white" : "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500"}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
