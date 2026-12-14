import { Inter } from "next/font/google";
import { Lockup } from "@/components/eventos/ximaro";
import "@/app/ximaro/[clave]/ximaro.css";
import "@/app/elegi/encuesta.css";

const sans = Inter({ subsets: ["latin"], variable: "--xm-sans" });

const MASCARA = "radial-gradient(70% 80% at 50% 45%, #000 40%, transparent 100%)";

/** Pantalla única con la que quedan cerradas las páginas del evento: promos, encuesta y pantalla del salón. */
export function Gracias({ mensaje }: { mensaje: string }) {
  return (
    <main className={`xm ${sans.variable} xm-rojo relative flex min-h-svh flex-col overflow-hidden`}>
      <div aria-hidden className="xm-haz absolute inset-0" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#46060a]/50 to-transparent"
      />
      {/* La Casa Histórica, apenas insinuada detrás */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/eventos/casa-linea.svg"
        alt=""
        width={720}
        height={492}
        className="pointer-events-none absolute bottom-[92px] left-1/2 h-auto w-[min(112vw,76svh)] max-w-none -translate-x-1/2 opacity-[.15]"
        style={{ WebkitMaskImage: MASCARA, maskImage: MASCARA }}
      />

      <div className="xm-rise relative z-10 flex flex-1 flex-col items-center px-6 pb-16 pt-10 text-center">
        <Lockup tone="white" className="text-[26px] sm:text-[32px]" />
        <div className="flex flex-1 flex-col items-center justify-center pb-[10svh] pt-8">
          <p className="xm-caps text-[10px] text-white/85 sm:text-[11px]">Tucumán · Jardín de la República</p>
          <h1 className="mt-6 flex flex-col items-center">
            <span className="xm-display xm-chrome-shadow text-[clamp(60px,min(18vw,21svh),168px)]">
              <span className="xm-chrome">Gracias</span>
            </span>
            <span className="xm-tracked mt-4 text-[clamp(17px,4.8vw,34px)]">por participar</span>
          </h1>
          <span aria-hidden className="mt-9 h-px w-24 bg-white/40" />
          <p className="mt-8 max-w-[26rem] text-balance text-[16px] leading-relaxed text-white/90 sm:text-[18px]">{mensaje}</p>
        </div>
      </div>

      <div aria-hidden className="xm-randa relative z-10 mb-3 opacity-40" />
      <footer className="relative z-10 flex min-h-[72px] items-center justify-between gap-4 bg-[var(--xm-band)] px-6 text-[14px] font-bold text-[var(--xm-ink)] sm:px-10 sm:text-[16px]">
        <a href="https://mixor.com.ar">mixor.com.ar</a>
        <a href="https://www.instagram.com/mixoroficial/" target="_blank" rel="noopener noreferrer">
          @mixoroficial
        </a>
      </footer>
    </main>
  );
}
