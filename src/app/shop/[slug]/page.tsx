import { PlaceholderPage } from "@/components/ui/PlaceholderPage";
import { latestProductsData } from "@/data/homeData";

interface ProductSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return latestProductsData.products.map((p) => ({ slug: p.slug }));
}

export default async function ProductSlugPage({ params }: ProductSlugPageProps) {
  const { slug } = await params;
  const product = latestProductsData.products.find((p) => p.slug === slug);

  return (
    <PlaceholderPage
      kicker={product ? `${product.tag ?? "Featured Scent"} • ${product.priceNaira}` : "Product Preview"}
      title={product ? product.name : "Signature Fragrance"}
      description={
        product
          ? `${product.notes}. Full product details, sizing, and instant checkout are coming soon—tap below to reserve yours directly via WhatsApp.`
          : "Full product pages are coming soon. Message us on WhatsApp to reserve this scent today."
      }
    />
  );
}
