import type { Property } from "@/lib/properties";
import { PropertyCard } from "./PropertyCard";

type PropertyGridProps = {
  properties: Property[];
};

export const PropertyGrid = ({ properties }: PropertyGridProps) => {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};
