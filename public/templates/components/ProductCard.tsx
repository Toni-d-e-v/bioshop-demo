"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { useCart } from "./CartProvider";
import { useTenant } from "./TenantProvider";
import { productImageSrc } from "@/lib/image";
import { formatPrice } from "@/lib/format";
import { Rating } from "./Rating";
import { ProductBadges } from "./Badges";
import { IconCart } from "./icons";

export const ProductCard = ({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) => {
  const { addItem } = useCart();
  const { t } = useTenant();

  return (
    <article className="group relative flex flex-col">
      <Link
        href={t(`/produkt/${product.slug}`)}
        className="block aspect-square rounded-2xl overflow-hidden relative"
        style={{ background: product.swatch + "1f" }}
      >
        <Image
          src={productImageSrc(product, 0)}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          unoptimized
        />
        {product.badges.length > 0 && (
          <div className="absolute top-3 left-3">
            <ProductBadges badges={product.badges.slice(0, 2)} />
          </div>
        )}
      </Link>

      <div className="pt-3 flex flex-col flex-1">
        <Link
          href={t(`/produkt/${product.slug}`)}
          className="font-medium leading-snug hover:text-primary transition line-clamp-2"
        >
          {product.name}
        </Link>

        {!compact && (
          <div className="mt-1.5 flex items-center gap-2">
            <Rating value={product.rating} count={product.reviewCount} />
            <span className="text-xs text-muted">·</span>
            <span className="text-xs text-muted">{product.weight}</span>
          </div>
        )}

        <div className="mt-3 flex items-end justify-between gap-2">
          <div>
            <div className="font-display text-xl text-primary leading-none tabular-nums">
              {formatPrice(product.price)}
            </div>
            <div className="text-[11px] text-muted mt-1">inkl. MwSt.</div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addItem(product, 1);
            }}
            aria-label={`${product.name} in den Warenkorb`}
            className="grid place-items-center w-10 h-10 rounded-full bg-primary text-white hover:bg-accent hover:text-primary-dark transition"
          >
            <IconCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
};
