"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import { productImageSrc, productImageCount } from "@/lib/image";
import { IconChevronLeft, IconChevronRight } from "./icons";

export const ProductGallery = ({ product }: { product: Product }) => {
  const total = productImageCount(product);
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a - 1 + total) % total);
  const next = () => setActive((a) => (a + 1) % total);

  return (
    <div className="grid grid-cols-[64px_1fr] gap-3 md:gap-5">
      {/* Mini-Vorschau */}
      <div className="flex flex-col gap-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Bild ${i + 1}`}
            aria-current={i === active}
            className={`relative w-16 aspect-square rounded-xl overflow-hidden transition ${
              i === active
                ? "ring-2 ring-primary ring-offset-2 ring-offset-cream"
                : "opacity-70 hover:opacity-100"
            }`}
            style={{ background: product.swatch + "1f" }}
          >
            <Image
              src={productImageSrc(product, i)}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
              unoptimized
            />
          </button>
        ))}
      </div>

      {/* Hauptbild */}
      <div
        className="relative aspect-square rounded-3xl overflow-hidden"
        style={{ background: product.swatch + "1f" }}
      >
        <Image
          src={productImageSrc(product, active)}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          unoptimized
          priority
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Vorheriges Bild"
              className="absolute left-3 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-accent text-primary-dark hover:bg-accent-dark transition shadow"
            >
              <IconChevronLeft />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Nächstes Bild"
              className="absolute right-3 top-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-accent text-primary-dark hover:bg-accent-dark transition shadow"
            >
              <IconChevronRight />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {Array.from({ length: total }).map((_, i) => (
                <span
                  key={i}
                  className={`block rounded-full transition-all ${
                    i === active ? "w-5 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-primary/40"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
