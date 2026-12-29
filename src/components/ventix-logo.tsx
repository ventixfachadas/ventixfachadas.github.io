import type { CSSProperties } from "react";
import { LOGO } from "@/lib/site";

type VentixLogoProps = {
  className?: string;
  priority?: boolean;
  src?: string;
  style?: CSSProperties;
};

export function VentixLogo({
  className = "h-9 w-auto",
  priority = false,
  src = LOGO.src,
  style,
}: VentixLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt="VentiX"
      width={LOGO.width}
      height={LOGO.height}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={{ objectFit: "contain", display: "block", ...style }}
    />
  );
}
