import type { Property } from "@/lib/properties";

export const PropertyInfo = ({ property }: { property: Property }) => {
  return (
    <header>
      <h1 className="text-2xl font-bold text-zinc-950 sm:text-3xl">{property.title}</h1>
      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-700">
        <span aria-label={`${property.rating} de 5 estrellas`}>★ {property.rating}</span>
        <span>{property.reviews} reseñas</span>
        <span>{property.location}</span>
      </div>
    </header>
  );
};
