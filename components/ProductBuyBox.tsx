"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { useCart } from "./CartProvider";
import { Rating } from "./Rating";
import { ProductBadges } from "./Badges";
import { formatPrice } from "@/lib/format";
import { IconCheck, IconMinus, IconPlus, IconCart, IconTruck, IconLeaf } from "./icons";

export const ProductBuyBox = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div className="flex flex-col">
      <h1 className="font-display text-3xl md:text-4xl tracking-tight leading-[1.1] text-ink mb-3">
        {product.name}
      </h1>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <Rating value={product.rating} count={product.reviewCount} size={16} />
        <ProductBadges badges={product.badges} />
      </div>

      <p className="text-muted leading-relaxed mb-6 max-w-prose">
        {product.shortDescription}
      </p>

      <div className="mb-5">
        <span className="block text-xs uppercase tracking-[0.16em] text-muted mb-2">
          Gewicht
        </span>
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-accent text-primary-dark text-sm font-medium">
          {product.weight}
        </span>
      </div>

      <div className="flex items-baseline gap-3 mb-6">
        <span className="font-display text-3xl text-primary tabular-nums">
          {formatPrice(product.price)}
        </span>
        <span className="text-xs text-muted">inkl. MwSt., zzgl. Versand</span>
      </div>

      {/* Abo-Auswahl, optisch — fest dem Yarrah Layout angelehnt */}
      <div className="rounded-2xl bg-white p-4 mb-5 space-y-3">
        <button
          type="button"
          onClick={() => setSubscribed(false)}
          className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition ${
            !subscribed ? "bg-mint-soft" : "hover:bg-cream-2/60"
          }`}
        >
          <span
            className={`mt-0.5 grid place-items-center w-5 h-5 rounded-full border ${
              !subscribed ? "border-primary bg-primary text-white" : "border-line"
            }`}
          >
            {!subscribed && <IconCheck className="w-3.5 h-3.5" />}
          </span>
          <span className="flex-1">
            <span className="block font-medium">Ohne Abonnement</span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSubscribed(true)}
          className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition ${
            subscribed ? "bg-mint-soft" : "hover:bg-cream-2/60"
          }`}
        >
          <span
            className={`mt-0.5 grid place-items-center w-5 h-5 rounded-full border ${
              subscribed ? "border-primary bg-primary text-white" : "border-line"
            }`}
          >
            {subscribed && <IconCheck className="w-3.5 h-3.5" />}
          </span>
          <span className="flex-1">
            <span className="block font-medium">Im Abonnement kaufen</span>
            <span className="block text-sm text-muted">
              Lieferung automatisch im gewählten Intervall.
            </span>
            <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full bg-accent text-primary-dark text-xs font-bold">
              Sie sparen 7%
            </span>
          </span>
        </button>
      </div>

      <div className="flex items-stretch gap-3 mb-6">
        <div className="inline-flex items-center bg-white rounded-full border border-line h-12">
          <button
            type="button"
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Weniger"
            className="w-11 h-full grid place-items-center hover:bg-cream-2 rounded-l-full"
          >
            <IconMinus className="w-4 h-4" />
          </button>
          <span className="px-4 font-medium tabular-nums min-w-[2ch] text-center">{qty}</span>
          <button
            type="button"
            onClick={() => setQty(qty + 1)}
            aria-label="Mehr"
            className="w-11 h-full grid place-items-center hover:bg-cream-2 rounded-r-full"
          >
            <IconPlus className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, qty)}
          className="flex-1 inline-flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition px-5"
        >
          <IconCart className="w-5 h-5" />
          In den Warenkorb
        </button>
      </div>

      <ul className="space-y-2 text-sm">
        {[
          { icon: <IconCheck className="w-4 h-4" />, t: "Kostenloser Versand ab 50,- €" },
          { icon: <IconTruck className="w-4 h-4" />, t: "Schnelle Lieferung, Lieferfrist 2–4 Tage" },
          { icon: <IconLeaf className="w-4 h-4" />, t: "Bio, pur und gesund" },
        ].map((b, i) => (
          <li key={i} className="flex items-center gap-2.5">
            <span className="grid place-items-center w-6 h-6 rounded-full bg-accent text-primary-dark shrink-0">
              {b.icon}
            </span>
            <span>{b.t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
