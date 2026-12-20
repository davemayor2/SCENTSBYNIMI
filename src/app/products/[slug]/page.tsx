import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";
import { ProductDetailsClient } from "@/components/product/ProductDetailsClient";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/allProducts";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | SCENTS BY NIMI",
    };
  }

  return {
    title: `${product.name} | SCENTS BY NIMI — ${product.categoryLabel}`,
    description: `${product.tagline} ${product.description}`,
  };
}

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-dark-brown">
      <Navbar activeHref={product.categoryHref} />
      <main id="main-content" className="flex-1">
        <ProductDetailsClient
          product={product}
          relatedProducts={relatedProducts}
        />
      </main>
      <Footer />
    </div>
  );
}
