import type { Metadata } from "next";
import { SummerPage } from "@/components/verano-2027/summer-page";
import { summerHome } from "@/lib/verano-2027/markup.mjs";

export const metadata: Metadata = {
  title: { absolute: "Verano 2027 con Mixor · Accesorios tecnológicos mayoristas" },
  description: "Parlantes, auriculares, smartwatches y accesorios tecnológicos al por mayor para preparar tu negocio para el verano 2027.",
  alternates: { canonical: "https://mixor.com.ar/" },
  openGraph: {
    title: "Verano 2027 con Mixor · Accesorios tecnológicos mayoristas",
    description: "Preparate para la temporada con el parlante Épico y todo el catálogo mayorista de Mixor.",
    url: "https://mixor.com.ar/",
    images: [{
      url: "/verano-2027/mixor-epico-playa-escritorio.webp",
      width: 1902,
      height: 827,
      alt: "Parlante Mixor Épico en la playa",
    }],
  },
};

export default function Home() {
  return <SummerPage html={summerHome()} />;
}
