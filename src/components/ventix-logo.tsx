import { LOGO } from "@/lib/site";

type VentixLogoProps = {
  className?: string;
  priority?: boolean;
};

export function VentixLogo({
  className = "h-9 w-auto",
  priority = false,
}: VentixLogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={LOGO.src}
      alt="VentiX"
      width={LOGO.width}
      height={LOGO.height}
      fetchPriority={priority ? "high" : undefined}
      className={className}
      style={{ width: "153px", maxWidth: "44vw", height: "40px", objectFit: "contain", display: "block" }}
    />
  );
}
