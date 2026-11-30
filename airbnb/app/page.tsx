"use client";

import { useEffect, useState } from "react";
import { properties, type Property } from "@/lib/properties";
import { CategoryList } from "@/components/CategoryList";
import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { Navbar } from "@/components/Navbar";
import { PropertyGrid } from "@/components/PropertyGrid";

export default function Home() {
  const [loadedProperties, setLoadedProperties] = useState<Property[]>([]);
  const [visibleProperties, setVisibleProperties] = useState<Property[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setLoadedProperties(properties);
      setVisibleProperties(properties);
      setLoading(false);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, []);

  const applyFilters = (query: string, category: string) => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = loadedProperties.filter((property) => {
      const matchesSearch = `${property.title} ${property.location}`.toLowerCase().includes(normalizedQuery);
      const matchesCategory = category === "Todos" || property.category === category;
      return matchesSearch && matchesCategory;
    });
    setVisibleProperties(filtered);
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    applyFilters(value, activeCategory);
  };

  const handleCategory = (category: string) => {
    setActiveCategory(category);
    applyFilters(searchQuery, category);
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <Navbar onSearch={handleSearch} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <CategoryList onCategoryChange={handleCategory} />
        {loading ? (
          <LoadingState />
        ) : visibleProperties.length > 0 ? (
          <PropertyGrid properties={visibleProperties} />
        ) : (
          <EmptyState title="No hay alojamientos para estos filtros" actionLabel="Mostrar todos" onAction={() => handleCategory("Todos")} />
        )}
      </main>
    </div>
  );
}
