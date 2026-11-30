"use client";

import { useEffect, useState } from "react";
import { properties, type Property } from "@/lib/properties";
import { AmenityGrid } from "./AmenityGrid";
import { BookingCard } from "./BookingCard";
import { Breadcrumb } from "./Breadcrumb";
import { ErrorState } from "./ErrorState";
import { HostCard } from "./HostCard";
import { LoadingState } from "./LoadingState";
import { PropertyGallery } from "./PropertyGallery";
import { PropertyInfo } from "./PropertyInfo";

type RoomDetailProps = {
  id: string;
};

export const RoomDetail = ({ id }: RoomDetailProps) => {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setProperty(properties.find((item) => item.id === id) ?? null);
      setLoading(false);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [id]);

  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <Breadcrumb />
        {loading ? <LoadingState /> : !property ? <ErrorState title="La habitación no existe" /> : (
          <>
            <PropertyGallery photos={property.photos} title={property.title} />
            <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
              <div className="space-y-6">
                <PropertyInfo property={property} />
                <HostCard property={property} />
                <AmenityGrid amenities={property.amenities} />
              </div>
              <BookingCard price={property.price} minGuests={property.minGuests} maxGuests={property.maxGuests} />
            </div>
          </>
        )}
      </div>
    </main>
  );
};
