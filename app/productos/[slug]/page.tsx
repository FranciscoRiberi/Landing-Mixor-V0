import { HolidayPage } from "@/components/navidad-2026/holiday-page";
import { holidayProduct } from "@/lib/navidad-2026/markup.mjs";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  products,
  categories,
  getProductAlt,
  getProductBySlug,
  getAccent,
  toSlug,
  getUseCases,
  getCareGuide,
  getCompatibility,
  getIncludes,
} from "@/lib/products";
import { ProductSpecsShowcase } from "@/components/ui/product-specs-showcase";

type RawFeature = { icon: { displayName?: string }; title: string; description: string };

function hasFeatures(p: unknown): p is { features: RawFeature[] } {
  return (
    !!p &&
    typeof p === "object" &&
    Array.isArray((p as { features?: unknown }).features)
  );
}

export function generateStaticParams() {
  return products
    .filter((p) => hasFeatures(p))
    .map((p) => ({ slug: toSlug(p.name) }));
}

const productSeo: Record<string, { title: string; description: string }> = {
  "parlante-impacto": {
    title: "Parlante Impacto 10W Bluetooth 5.3 con LED | Mayorista | Mixor",
    description: "Parlante Bluetooth mayorista de 3'' y 10W, batería 1200mAh, luces LED y tela de silicona. Radio FM, USB y tarjeta TF, en 4 colores. Importado directo, kit x 50, envíos a todo el país.",
  },
  "cable-origen": {
    title: "Cable Origen Micro USB (V8) 5.4A Mallado | Mayorista | Mixor",
    description: "Cable USB a Micro USB (V8) mayorista. Malla de nylon trenzado, 1 metro, carga rápida 5.4A. Importado directo, kit cerrado, envíos a todo el país.",
  },
  "cargador-sinergia": {
    title: "Cargador de Auto Sinergia 50W PD USB-C | Mayorista | Mixor",
    description: "Cargador para auto mayorista 50W con carga rápida PD. Doble puerto USB-A + USB-C, portátil. Importado directo, kit cerrado, envíos a todo el país.",
  },
  "cable-nucleo": {
    title: "Cable Núcleo Mixor | USB-A y Tipo C, 1M, Carga Rápida",
    description: "Cable mayorista de carga rápida y datos con malla reforzada, núcleo de cobre y puntas antidesgaste. 1 metro, USB-A a Tipo C o Tipo C a Tipo C, en rojo y negro. Importado directo, envíos a todo el país.",
  },
  "cable-pleno": {
    title: "Cable Pleno 240W USB-C con Holder | Mayorista | Mixor",
    description: "Cable de carga USB-C 240W mayorista con holder integrado para el celular. Malla textil, conector en ángulo, 1,2 m. Importado directo, kit cerrado, envíos a todo el país.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const categoryName =
    categories.find((c) => c.id === product.category)?.name ?? product.category;
  const custom = productSeo[slug];
  const upcoming = product.price === "Próximamente";
  return {
    title: upcoming ? `${product.name} · Muy pronto` : custom?.title ?? `${product.name} — Especificaciones técnicas`,
    description: upcoming ? product.description : custom?.description ?? `Especificaciones técnicas completas del ${product.name} (${categoryName}) de Mixor. ${product.description}`,
    alternates: { canonical: `https://mixor.com.ar/productos/${slug}` },
    openGraph: {
      title: upcoming ? `${product.name} · Muy pronto en Mixor` : `${product.name} — Mixor`,
      description: product.description,
      ...(upcoming && { images: [product.image] }),
      url: `https://mixor.com.ar/productos/${slug}`,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const holiday = holidayProduct(slug);
  if (holiday) return <HolidayPage html={holiday} />;
  const product = getProductBySlug(slug);
  if (!product || !hasFeatures(product)) notFound();

  const accent = getAccent(product.category);
  const categoryName =
    categories.find((c) => c.id === product.category)?.name ?? product.category;
  const image =
    (product as { modalImage?: string }).modalImage ?? product.image;

  const whyChoose = [
    ...product.features.slice(0, 3).map((f) => f.title),
    `Kit x ${(product as { kit?: string }).kit?.match(/\d+/)?.[0] || "1"} unidades`,
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "Mixor" },
    mpn: product.code,
    image: `https://mixor.com.ar${image}`,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "ARS",
      seller: { "@type": "Organization", name: "Mixor" },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductSpecsShowcase
        data={{
          name: product.name,
          categoryLabel: categoryName,
          description: product.description,
          image,
          imageAlt: getProductAlt(product.name),
          code: product.code,
          kit: (product as { kit?: string }).kit,
          accentRgb: accent.rgb,
          accentGradient: accent.gradient,
          features: product.features.map((f) => ({
            iconName: f.icon?.displayName ?? "Sparkles",
            title: f.title,
            description: f.description,
          })),
          useCases: getUseCases(product.category, product.name),
          includes: getIncludes(product.name, product.category),
          care: getCareGuide(product.category, product.name),
          compatibility: getCompatibility(product.category, product.name),
          variants: (product as { variants?: string[] }).variants,
          // Los tres smartwatches comparten la misma guia de vinculacion (cada
          // uno con su app), que es la consulta mas repetida sobre ellos.
          guideHref:
            product.category === "smartwatch"
              ? "/guias/conectar-smartwatch"
              : undefined,
          whyChoose,
          slug,
        }}
      />
    </>
  );
}
