"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { useTenant } from "./TenantProvider";
import { productImageSrc } from "@/lib/image";
import { formatPrice } from "@/lib/format";
import { IconClose, IconMinus, IconPlus } from "./icons";

export const CartDrawer = () => {
  const { items, isOpen, close, updateQty, removeItem, total, count } = useCart();
  const { t } = useTenant();

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-full sm:w-[420px] bg-cream shadow-2xl transform transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between px-5 h-16 bg-primary text-white">
          <h2 className="font-display text-xl">
            Warenkorb <span className="text-white/70 text-base">({count})</span>
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Schließen"
            className="p-2 rounded-full hover:bg-white/10"
          >
            <IconClose />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
          {items.length === 0 && (
            <div className="text-center text-muted py-10">
              <p className="mb-3">Der Warenkorb ist leer.</p>
              <Link
                href={t("/kategorie/hunde")}
                onClick={close}
                className="inline-block px-5 py-2 rounded-full bg-primary text-white text-sm hover:bg-primary-dark transition"
              >
                Jetzt entdecken
              </Link>
            </div>
          )}

          {items.map((item) => (
            <div key={item.product.slug} className="flex gap-3 items-start">
              <div
                className="w-20 h-20 rounded-lg overflow-hidden shrink-0"
                style={{ background: item.product.swatch + "22" }}
              >
                <Image
                  src={productImageSrc(item.product, 0)}
                  alt={item.product.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={t(`/produkt/${item.product.slug}`)}
                  onClick={close}
                  className="block font-medium text-sm leading-tight line-clamp-2 hover:text-primary"
                >
                  {item.product.name}
                </Link>
                <div className="text-xs text-muted mt-0.5">{item.product.weight}</div>
                <div className="flex items-center justify-between mt-2">
                  <div className="inline-flex items-center bg-white rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => updateQty(item.product.slug, item.qty - 1)}
                      className="w-7 h-7 grid place-items-center hover:bg-cream-2 rounded-l-full"
                      aria-label="Weniger"
                    >
                      <IconMinus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-sm font-medium tabular-nums">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.product.slug, item.qty + 1)}
                      className="w-7 h-7 grid place-items-center hover:bg-cream-2 rounded-r-full"
                      aria-label="Mehr"
                    >
                      <IconPlus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary tabular-nums">
                      {formatPrice(item.product.price * item.qty)}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.slug)}
                      className="text-[11px] text-muted hover:text-primary underline"
                    >
                      entfernen
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-5 py-4 bg-white/60 backdrop-blur space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-muted text-sm">Zwischensumme</span>
              <span className="font-display text-2xl text-primary tabular-nums">
                {formatPrice(total)}
              </span>
            </div>
            <p className="text-[12px] text-muted">
              {total >= 50
                ? "✓ Kostenloser Versand"
                : `Noch ${formatPrice(50 - total)} bis zum kostenlosen Versand`}
            </p>
            <Link
              href={t("/checkout")}
              onClick={close}
              className="w-full h-12 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition grid place-items-center"
            >
              Zur Kasse
            </Link>
            <button
              type="button"
              onClick={close}
              className="w-full h-10 text-sm text-muted hover:text-primary transition"
            >
              weiter einkaufen
            </button>
          </div>
        )}
      </aside>
    </>
  );
};
