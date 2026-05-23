"use client";

import { ProductCard } from "./ProductCard";
import type { Product } from "@/data/products";

export const FeaturedSection = ({
  title,
  eyebrow,
  products,
  tone = "primary",
}: {
  title: string;
  eyebrow?: string;
  products: Product[];
  tone?: "primary" | "cream";
}) => {
  const bg = tone === "primary" ? "bg-primary text-white" : "bg-cream-2 text-ink";
  const accent = tone === "primary" ? "text-accent" : "text-primary";
  return (
    <section className={`${bg}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
          <div>
            {eyebrow && (
              <span className={`text-xs uppercase tracking-[0.16em] font-semibold ${accent}`}>
                {eyebrow}
              </span>
            )}
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mt-1">{title}</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {products.map((p) => (
            <div
              key={p.slug}
              className={tone === "primary" ? "[&_a]:text-white [&_.text-muted]:text-white/70 [&_.text-primary]:text-white [&_.text-ink]:text-white" : ""}
            >
              <ProductCard product={p} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
