"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/data/products";
import { getCategoryBySlug } from "@/data/categories";
import { ProductGallery } from "@/components/ProductGallery";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ProductTabs } from "@/components/ProductTabs";
import { RelatedCarousel } from "@/components/RelatedCarousel";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useTenant } from "@/components/TenantProvider";

export default function ProductPage({
  params,
}: {
  params: Promise<{ tenant: string; slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const { t } = useTenant();
  if (!product) notFound();

  const category = getCategoryBySlug(product.category);
  const related = getRelatedProducts(product);

  return (
    <>
      <section className="bg-mint-soft/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-12">
          <Breadcrumb
            items={[
              { label: "Startseite", href: t("/") },
              { label: category?.title ?? "Kategorie", href: t(`/kategorie/${product.category}`) },
              { label: product.name.toUpperCase() },
            ]}
          />

          <div className="mt-6 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14">
            <ProductGallery product={product} />
            <ProductBuyBox product={product} />
          </div>
        </div>
      </section>

      <ProductTabs product={product} />

      <RelatedCarousel
        title={
          product.category === "katzen"
            ? "Cat — Multipack"
            : product.category === "hunde"
            ? "Auch interessant für Hunde"
            : "Weitere passende Snacks"
        }
        products={related}
      />
    </>
  );
}
