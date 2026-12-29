"use client";

import { CaretLeft, CaretRight, X } from "@phosphor-icons/react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { PROJECT_PHOTOS } from "@/data/project-photos";

type ProjectGalleryGridProps = {
  limit?: number;
  startIndex?: number;
  variant?: "default" | "compact";
};

export function ProjectGalleryGrid({
  limit,
  startIndex = 0,
  variant = "default",
}: ProjectGalleryGridProps) {
  const photos = limit
    ? PROJECT_PHOTOS.slice(startIndex, startIndex + limit)
    : PROJECT_PHOTOS.slice(startIndex);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isCompact = variant === "compact";

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : current === 0 ? photos.length - 1 : current - 1
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : current === photos.length - 1 ? 0 : current + 1
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showNext, showPrev]);

  return (
    <>
      <div
        className={
          isCompact
            ? "grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4"
            : "grid grid-cols-1 sm:grid-cols-2 gap-4"
        }
      >
        {photos.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden bg-white border border-border text-left cursor-pointer ${
              isCompact
                ? "aspect-[5/4] rounded-[14px]"
                : "aspect-[4/3] rounded-[20px]"
            }`}
            aria-label={`Ampliar fotografía ${startIndex + index + 1} de obra de fachada ventilada`}
          >
            <Image
              src={src}
              alt={`Obra de fachada ventilada ejecutada por VentiX, fotografía ${startIndex + index + 1}`}
              fill
              sizes={
                isCompact
                  ? "(max-width: 640px) 50vw, 33vw"
                  : "(max-width: 640px) 100vw, 50vw"
              }
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de la fotografía de obra"
          onClick={close}
        >
          <button
            type="button"
            autoFocus
            onClick={close}
            className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" weight="bold" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Fotografía anterior"
              >
                <CaretLeft className="w-6 h-6" weight="bold" />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Fotografía siguiente"
              >
                <CaretRight className="w-6 h-6" weight="bold" />
              </button>
            </>
          )}

          <div
            className="relative w-full max-w-5xl h-[70vh] sm:h-[80vh]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={photos[activeIndex]}
              alt={`Obra de fachada ventilada ejecutada por VentiX, fotografía ${startIndex + activeIndex + 1} ampliada`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
            {startIndex + activeIndex + 1} / {startIndex + photos.length}
          </p>
        </div>
      )}
    </>
  );
}
