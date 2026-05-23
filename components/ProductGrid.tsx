"use client";

import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

/**
 * Listenansicht ohne Ränder — abwechselnde Zeilen farbig unterlegt.
 * (Übernahme aus Überarbeitungsrichtungen.)
 */
export const ProductGrid = ({
  products,
  columns = 4,
}: {
  products: Product[];
  columns?: 3 | 4;
}) => {
  // Group rows by `columns` for alternating row tinting
  const rows: Product[][] = [];
  for (let i = 0; i < products.length; i += columns) {
    rows.push(products.slice(i, i + columns));
  }

  const colClass =
    columns === 4
      ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      : "grid-cols-2 md:grid-cols-3";

  return (
    <div className="flex flex-col">
      {rows.map((row, idx) => (
        <div
          key={idx}
          className={`grid ${colClass} gap-x-5 gap-y-8 px-4 sm:px-6 py-8 ${
            idx % 2 === 1 ? "bg-mint-soft" : ""
          }`}
        >
          {row.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ))}
    </div>
  );
};
