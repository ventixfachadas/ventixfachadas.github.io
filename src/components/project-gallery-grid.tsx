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
        {photos.map((photo, index) => (
          <figure key={photo.src} className="min-w-0">
          <button
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative block w-full overflow-hidden bg-white border border-border text-left cursor-pointer ${
              isCompact
                ? "aspect-[5/4] rounded-[14px]"
                : "aspect-[4/3] rounded-[20px]"
            }`}
            aria-label={`Ampliar fotografía: ${photo.title}`}
          >
            <Image
              src={photo.src}
              alt={`${photo.title}. ${photo.desc}`}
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
          <figcaption className={isCompact ? "mt-2" : "mt-3"}>
            <strong className={`block font-headline uppercase leading-tight text-white ${isCompact ? "text-base" : "text-xl"}`}>
              {photo.title}
            </strong>
            <span className={`mt-1 block text-muted leading-relaxed ${isCompact ? "text-sm line-clamp-3" : "text-base"}`}>
              {photo.desc}
            </span>
          </figcaption>
          </figure>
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
            className="relative w-full max-w-5xl h-[58vh] sm:h-[68vh] -mt-16"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={photos[activeIndex].src}
              alt={`${photos[activeIndex].title}. ${photos[activeIndex].desc}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="absolute bottom-4 left-1/2 w-[min(92vw,760px)] -translate-x-1/2 text-center">
            <p className="font-headline text-lg uppercase leading-tight text-white">
              {photos[activeIndex].title}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-white/75">
              {photos[activeIndex].desc}
            </p>
            <p className="mt-2 text-sm text-white/60">
              {startIndex + activeIndex + 1} / {startIndex + photos.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
