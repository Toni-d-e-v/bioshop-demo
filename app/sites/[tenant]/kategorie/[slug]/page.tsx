"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { getCategoryBySlug, getCategoryTone } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { CategoryView } from "@/components/CategoryView";
import { Breadcrumb } from "@/components/Breadcrumb";
import { BadgeStrip } from "@/components/BadgeStrip";
import { useTenant } from "@/components/TenantProvider";

export default function CategoryPage({
  params,
}: {
  params: Promise<{ tenant: string; slug: string }>;
}) {
  const { slug } = use(params);
  const category = getCategoryBySlug(slug);
  const { t, theme } = useTenant();
  if (!category) notFound();

  const list = getProductsByCategory(category.slug);
  const tone = getCategoryTone(category.slug, theme);

  return (
    <>
      <section
        className="relative"
        style={{
          background: `linear-gradient(180deg, ${tone}10, transparent)`,
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 pb-10">
          <Breadcrumb
            items={[
              { label: "Startseite", href: t("/") },
              { label: "Heimtier", href: t("/") },
              { label: category.title },
            ]}
          />
          <div className="mt-6 max-w-2xl">
            <span
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: tone }}
            >
              {category.short}
            </span>
            <h1 className="font-display text-4xl md:text-5xl tracking-tight mt-2 mb-3">
              {category.title}
            </h1>
            <p className="text-muted leading-relaxed">{category.description}</p>
          </div>
        </div>
      </section>

      <CategoryView products={list} tone={tone} />

      <div className="mt-16">
        <BadgeStrip />
      </div>
    </>
  );
}
