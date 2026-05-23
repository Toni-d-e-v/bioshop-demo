"use client";

import { Hero } from "@/components/Hero";
import { ThemeBlock } from "@/components/ThemeBlock";
import { BadgeStrip } from "@/components/BadgeStrip";
import { CategoryStrip } from "@/components/CategoryStrip";
import { FeaturedSection } from "@/components/FeaturedSection";
import { useTenant } from "@/components/TenantProvider";
import { getFeaturedProducts, getProductsByCategory } from "@/data/products";

export default function HomePage() {
  const { content } = useTenant();
  const featured = getFeaturedProducts(4);
  const katzen = getProductsByCategory("katzen").slice(0, 4);

  return (
    <>
      <Hero />
      <BadgeStrip />
      <CategoryStrip />

      <ThemeBlock {...content.themeBlocks[0]} imageSide="right" />

      <FeaturedSection
        eyebrow="Für Sie ausgewählt"
        title="Lieblinge der Woche"
        products={featured}
        tone="primary"
      />

      <ThemeBlock {...content.themeBlocks[1]} imageSide="left" />

      <FeaturedSection
        eyebrow="Cat — Multipack"
        title="Beliebt in der Katzen-Auswahl"
        products={katzen}
        tone="cream"
      />

      <ThemeBlock {...content.themeBlocks[2]} imageSide="right" />
    </>
  );
}
