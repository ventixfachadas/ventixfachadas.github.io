"use client";

import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type BeforeAfterSliderProps = {
  before: string;
  after: string;
  title: string;
};

export function BeforeAfterSlider({ before, after, title }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [position, setPosition] = useState(50);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => setWidth(el.offsetWidth);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, next)));
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    updateFromClientX(event.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-border bg-surface-subtle select-none touch-none cursor-ew-resize"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="slider"
      tabIndex={0}
      aria-label={`Comparación antes y después: ${title}. Use las flechas para mover la línea.`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") setPosition((v) => Math.max(5, v - 5));
        if (event.key === "ArrowRight") setPosition((v) => Math.min(95, v + 5));
      }}
    >
      <Image
        src={after}
        alt={`Después — ${title}`}
        fill
        className="object-cover pointer-events-none"
        sizes="(max-width: 1024px) 100vw, 1200px"
        draggable={false}
      />

      <div
        className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
        style={{ width: `${position}%` }}
      >
        <div className="absolute inset-y-0 left-0 h-full" style={{ width: width || "100%" }}>
          <Image
            src={before}
            alt={`Antes — ${title}`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1200px"
            draggable={false}
          />
        </div>
      </div>

      <span className="absolute top-3 left-3 z-10 font-headline text-base uppercase tracking-wide bg-[#050d1f]/90 text-white px-4 py-2 pointer-events-none">
        Antes
      </span>
      <span className="absolute top-3 right-3 z-10 font-headline text-base uppercase tracking-wide bg-[#050d1f]/90 text-white px-4 py-2 pointer-events-none">
        Después
      </span>

      <div
        className="absolute top-0 bottom-0 z-20 -translate-x-1/2"
        style={{ left: `${position}%` }}
      >
        <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-[#c9a227] shadow-[0_0_8px_rgba(0,0,0,0.35)]" />
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-[#c9a227] shadow-md flex items-center justify-center gap-0 text-[#050d1f]">
          <CaretLeft className="w-6 h-6" weight="bold" />
          <CaretRight className="w-6 h-6 -ml-2" weight="bold" />
        </span>
      </div>
    </div>
  );
}
