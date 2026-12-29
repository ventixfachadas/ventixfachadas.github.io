"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "ventix-cookie-consent";
const COOKIE_IMAGE = "/Coockie/coockie-Photoroom.webp";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(STORAGE_KEY)) {
      setVisible(true);
    }
  }, []);

  const close = (value: "accepted" | "rejected") => {
    localStorage.setItem(STORAGE_KEY, value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed z-30 left-4 right-4 sm:left-6 sm:right-auto bottom-[7.25rem] lg:bottom-6 sm:w-[min(100%,400px)]"
    >
      <div className="bg-white rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-border overflow-hidden">
        <div className="p-4 sm:p-5">
          <div className="flex gap-3 sm:gap-4">
            <div className="relative w-[64px] h-[64px] sm:w-[72px] sm:h-[72px] flex-shrink-0">
              <Image
                src={COOKIE_IMAGE}
                alt=""
                width={144}
                height={144}
                className="w-full h-full object-contain drop-shadow-sm"
              />
            </div>
            <div className="min-w-0 pt-0.5">
              <p className="font-headline text-[1.05rem] sm:text-lg uppercase leading-tight mb-1.5">
                Utilizamos cookies
              </p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                No usamos cookies de seguimiento ni publicidad. Solo guardamos su decisión sobre este aviso.{" "}
                <Link href="/cookies" className="text-accent hover:underline whitespace-nowrap">
                  Más información
                </Link>
              </p>
            </div>
          </div>

          <div className="flex gap-2.5 mt-4">
            <button
              type="button"
              onClick={() => close("rejected")}
              className="flex-1 btn-secondary-sm"
            >
              Rechazar
            </button>
            <button
              type="button"
              onClick={() => close("accepted")}
              className="flex-1 btn-primary-sm rounded-[10px]"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
