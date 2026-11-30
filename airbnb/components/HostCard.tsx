import type { Property } from "@/lib/properties";

export const HostCard = ({ property }: { property: Property }) => {
  return (
    <section className="flex items-center gap-4 border-y border-zinc-200 py-5" aria-label="Información del anfitrión">
      <div className="grid size-14 shrink-0 place-items-center rounded-full bg-zinc-300 text-sm font-semibold text-zinc-700" role="img" aria-label="Avatar de anfitrión">A</div>
      <div>
        <p className="font-semibold text-zinc-900">Anfitrión: {property.hostName}</p>
        <p className="text-sm text-zinc-600">{property.hostYears} años como anfitrión</p>
      </div>
    </section>
  );
};
