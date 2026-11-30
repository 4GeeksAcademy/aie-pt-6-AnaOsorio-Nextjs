import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/properties";

type PropertyCardProps = {
  property: Property;
};

export const PropertyCard = ({ property }: PropertyCardProps) => {
  return (
    <Link
      href={`/rooms/${property.id}`}
      className="group block overflow-hidden rounded-lg border border-zinc-200 bg-white transition hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-200">
        <Image
          src={property.photos[0]}
          alt={`Vista principal de ${property.title}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </div>
      <div className="space-y-1 p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-semibold text-zinc-900">{property.title}</h2>
          <span className="shrink-0 text-sm text-zinc-800" aria-label={`${property.rating} de 5 estrellas`}>
            ★ {property.rating}
          </span>
        </div>
        <p className="text-sm text-zinc-600">{property.location}</p>
        <p className="pt-1 text-sm text-zinc-900">
          <span className="font-semibold">€{property.price}</span> / noche
        </p>
      </div>
    </Link>
  );
};
