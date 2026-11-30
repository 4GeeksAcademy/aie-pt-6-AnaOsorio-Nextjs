type AmenityGridProps = {
  amenities: string[];
};

export const AmenityGrid = ({ amenities }: AmenityGridProps) => {
  return (
    <section>
      <h2 className="mb-4 text-xl font-bold text-zinc-950">Servicios</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {amenities.map((amenity) => (
          <div key={amenity} className="flex min-h-11 items-center gap-3 rounded-md border border-zinc-200 px-3 text-sm text-zinc-800">
            <span aria-hidden="true">●</span>
            <span>{amenity}</span>
          </div>
        ))}
      </div>
    </section>
  );
};
