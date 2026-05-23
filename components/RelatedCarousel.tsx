"use client";

import { useRef } from "react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { IconChevronLeft, IconChevronRight } from "./icons";

export const RelatedCarousel = ({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  if (products.length === 0) return null;

  return (
    <section className="bg-mint-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl md:text-3xl text-primary tracking-tight">
            {title}
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Zurück"
              className="grid place-items-center w-10 h-10 rounded-full bg-primary text-white hover:bg-primary-dark transition"
            >
              <IconChevronLeft />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Weiter"
              className="grid place-items-center w-10 h-10 rounded-full bg-primary text-white hover:bg-primary-dark transition"
            >
              <IconChevronRight />
            </button>
          </div>
        </div>

        <div
          ref={ref}
          className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 -mx-4 px-4"
        >
          {products.map((p) => (
            <div
              key={p.slug}
              className="snap-start shrink-0 w-[70%] sm:w-[42%] md:w-[28%] lg:w-[22%]"
            >
              <ProductCard product={p} compact />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
