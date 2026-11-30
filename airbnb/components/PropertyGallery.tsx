"use client";

import Image from "next/image";
import { useState } from "react";

type PropertyGalleryProps = {
  photos: string[];
  title: string;
};

export const PropertyGallery = ({ photos, title }: PropertyGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const showPrevious = () => {
    setCurrentIndex((currentIndex - 1 + photos.length) % photos.length);
  };

  const showNext = () => {
    setCurrentIndex((currentIndex + 1) % photos.length);
  };

  return (
    <section aria-label="Galería de fotografías">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-zinc-200 sm:aspect-[16/8]">
        <Image
          src={photos[currentIndex]}
          alt={`${title}, vista ${currentIndex + 1} de ${photos.length}`}
          fill
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
          priority
        />
        <button type="button" onClick={showPrevious} aria-label="Fotografía anterior" className="absolute left-3 top-1/2 min-h-11 rounded-md bg-white px-3 text-zinc-900 shadow-sm">Anterior</button>
        <button type="button" onClick={showNext} aria-label="Fotografía siguiente" className="absolute right-3 top-1/2 min-h-11 rounded-md bg-white px-3 text-zinc-900 shadow-sm">Siguiente</button>
      </div>
    </section>
  );
};
