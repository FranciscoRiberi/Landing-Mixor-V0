import type { Metadata } from "next";
import { SummerPage } from "@/components/verano-2027/summer-page";
import { summerCatalog } from "@/lib/verano-2027/markup.mjs";

export const metadata: Metadata = {
  title: "Catálogo de Productos Mayoristas",
  description:
    "Catálogo completo de accesorios tecnológicos mayoristas Mixor: parlantes Bluetooth, auriculares, smartwatches, cargadores y cables. Filtrá por categoría y consultá las especificaciones de cada producto.",
  alternates: { canonical: "https://mixor.com.ar/productos" },
  openGraph: {
    title: "Catálogo de Productos Mayoristas | Mixor",
    description:
      "Explorá todo el catálogo mayorista de Mixor con filtros y especificaciones técnicas de cada producto.",
    url: "https://mixor.com.ar/productos",
  },
};

export default function ProductosPage() {
  return <SummerPage html={summerCatalog()} />;
}
