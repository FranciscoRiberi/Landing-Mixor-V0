import type { Metadata } from "next";
import { HolidayPage } from "@/components/navidad-2026/holiday-page";
import { holidayHome } from "@/lib/navidad-2026/markup.mjs";

export const metadata: Metadata = {
  title: { absolute: "Navidad con Mixor · Tecnología para compartir" },
  description: "Esta Navidad, descubrí los parlantes, auriculares y accesorios tecnológicos de Mixor para tu negocio.",
  alternates: { canonical: "https://mixor.com.ar/" },
  openGraph: {
    title: "Navidad con Mixor · Tecnología para compartir",
    description: "Descubrí la colección de tecnología mayorista para estas fiestas.",
    url: "https://mixor.com.ar/",
    images: [{
      url: "/navidad-2026/mixor-navidad-epico-escritorio-v1.webp",
      width: 1902,
      height: 827,
      alt: "Navidad con Mixor · Parlante Épico",
    }],
  },
};

export default function Home() {
  return <HolidayPage html={holidayHome()} />;
}
