import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { SiteFooter } from "@/components/site-footer";
import { VentixLogo } from "@/components/ventix-logo";

type LegalPageProps = {
  title: string;
  updatedAt: string;
  children: React.ReactNode;
};

export function LegalPage({ title, updatedAt, children }: LegalPageProps) {
  return (
    <>
      <div className="sticky top-0 z-50 px-4 pt-3 pb-2">
        <div className="max-w-[1200px] mx-auto">
          <div className="relative bg-white rounded-2xl lg:rounded-full shadow-[0_2px_20px_rgba(0,0,0,0.08)] border border-border px-3 sm:px-5 h-[56px] flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2 text-muted hover:text-accent transition-colors flex-shrink-0 z-10"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline text-base">Inicio</span>
            </Link>

            <Link
              href="/"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center"
            >
              <VentixLogo className="h-8 sm:h-9 w-auto max-w-[min(148px,42vw)]" priority />
            </Link>
          </div>
        </div>
      </div>

      <main className="flex-1 py-10 lg:py-16">
        <div className="max-w-[760px] mx-auto px-4 sm:px-6">
          <h1 className="section-title mb-3">{title}</h1>
          <p className="text-base text-muted mb-10">Última actualización: {updatedAt}</p>
          <div className="legal-content space-y-6">{children}</div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
