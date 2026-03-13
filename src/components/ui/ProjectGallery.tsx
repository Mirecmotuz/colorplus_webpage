"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProjectGalleryProps = {
  images: string[];
  projectTitle: string;
};

export function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const goToPrev = useCallback(() => {
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setActiveIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === "ArrowRight") goToNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxOpen, closeLightbox, goToPrev, goToNext]);

  return (
    <div className="space-y-4">
      <div className="w-full max-w-[95%] mx-auto">
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="relative block w-full aspect-video overflow-hidden rounded-lg border bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          aria-label="Zobraziť obrázok väčší"
        >
          <Image
            src={images[activeIndex]}
            alt={`${projectTitle} – fotografia ${activeIndex + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 90vw"
            unoptimized
          />
        </button>
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative h-24 w-24 shrink-0 overflow-hidden rounded-md border-2 bg-muted transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
              index === activeIndex
                ? "border-brand-primary ring-2 ring-brand-primary ring-offset-2"
                : "border-transparent hover:border-muted-foreground/30"
            )}
            aria-label={`Fotografia ${index + 1}`}
            aria-pressed={index === activeIndex}
          >
            <Image
              src={src}
              alt={`${projectTitle} – miniatúra ${index + 1}`}
              fill
              className="object-cover"
              sizes="96px"
              unoptimized
            />
          </button>
        ))}
      </div>

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Galéria – zobrazenie obrázka"
        >
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4 z-10 text-white hover:bg-white/20"
            onClick={closeLightbox}
            aria-label="Zavrieť"
          >
            <XIcon className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white hover:bg-white/20"
            onClick={goToPrev}
            aria-label="Predchádzajúci obrázok"
          >
            <ChevronLeftIcon className="h-10 w-10" />
          </Button>

          <button
            type="button"
            onClick={closeLightbox}
            className="absolute inset-0 z-0"
            aria-hidden="true"
            tabIndex={-1}
          />

          <div className="relative z-10 mx-auto flex max-h-[90vh] max-w-4xl items-center justify-center">
            <Image
              src={images[activeIndex]}
              alt={`${projectTitle} – fotografia ${activeIndex + 1}`}
              width={1200}
              height={800}
              className="max-h-[85vh] w-auto object-contain"
              unoptimized
            />
            <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-white/80">
              {activeIndex + 1} / {images.length}
            </p>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-white hover:bg-white/20"
            onClick={goToNext}
            aria-label="Ďalší obrázok"
          >
            <ChevronRightIcon className="h-10 w-10" />
          </Button>
        </div>
      )}
    </div>
  );
}
