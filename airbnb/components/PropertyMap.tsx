"use client";

import { useEffect, useRef, useState } from "react";
import type { Property } from "@/lib/properties";

type LeafletMap = {
  remove: () => void;
  fitBounds: (bounds: unknown, options?: Record<string, unknown>) => void;
  invalidateSize: (animate?: boolean) => void;
};

type LeafletMarker = {
  addTo: (map: LeafletMap) => LeafletMarker;
  bindPopup: (content: string) => LeafletMarker;
};

type LeafletWindow = Window & {
  L?: {
    map: (element: HTMLElement) => LeafletMap;
    tileLayer: (url: string, options: Record<string, unknown>) => { addTo: (map: LeafletMap) => void };
    marker: (coordinates: [number, number]) => LeafletMarker;
    latLngBounds: (coordinates: [number, number][]) => unknown;
  };
};

type PropertyMapProps = {
  properties: Property[];
};

export const PropertyMap = ({ properties }: PropertyMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<LeafletMap | null>(null);
  const [message, setMessage] = useState("Cargando mapa...");

  useEffect(() => {
    const initialize = () => {
      const leaflet = (window as LeafletWindow).L;
      if (!leaflet || !mapRef.current) {
        window.setTimeout(() => setMessage("No se pudo cargar Leaflet."), 0);
        return;
      }

      mapInstance.current?.remove();
      const map = leaflet.map(mapRef.current);
      mapInstance.current = map;
      leaflet.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const coordinates = properties.map((property): [number, number] => [property.latitude, property.longitude]);
      coordinates.forEach((position, index) => {
        const property = properties[index];
        leaflet.marker(position)
          .bindPopup(`<strong>${property.title}</strong><br>${property.location}<br>€${property.price} / noche`)
          .addTo(map);
      });

      if (coordinates.length) {
        map.fitBounds(leaflet.latLngBounds(coordinates), { padding: [24, 24], maxZoom: 11 });
      }
      window.requestAnimationFrame(() => {
        map.invalidateSize(false);
        if (coordinates.length) {
          map.fitBounds(leaflet.latLngBounds(coordinates), { padding: [24, 24], maxZoom: 11 });
        }
        setMessage("");
      });
    };

    const existingScript = document.querySelector<HTMLScriptElement>("script[data-leaflet]");
    if ((window as LeafletWindow).L) {
      initialize();
    } else {
      const script = existingScript ?? document.createElement("script");
      if (!existingScript) {
        script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
        script.async = true;
        script.dataset.leaflet = "true";
        script.onload = initialize;
        script.onerror = () => setMessage("No se pudo cargar Leaflet.");
        document.head.appendChild(script);
      } else {
        existingScript.onload = initialize;
        existingScript.onerror = () => setMessage("No se pudo cargar Leaflet.");
      }
    }

    return () => {
      mapInstance.current?.remove();
      mapInstance.current = null;
    };
  }, [properties]);

  return (
    <section aria-label="Mapa de alojamientos" className="relative h-[420px] overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:min-h-[520px]">
      <div ref={mapRef} className="h-full w-full" />
      {message && <div className="absolute inset-0 z-[500] grid place-items-center px-6 text-center text-sm font-semibold text-zinc-600">{message}</div>}
    </section>
  );
};
