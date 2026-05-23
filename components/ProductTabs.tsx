"use client";

import { useState } from "react";
import type { Product } from "@/data/products";
import { Rating } from "./Rating";

type TabKey = "beschreibung" | "zutaten" | "naehrwerte" | "bewertungen" | "ernaehrung";

const tabs: { key: TabKey; label: string }[] = [
  { key: "beschreibung", label: "Beschreibung" },
  { key: "zutaten", label: "Zutaten" },
  { key: "naehrwerte", label: "Nährwerte" },
  { key: "bewertungen", label: "Bewertungen" },
  { key: "ernaehrung", label: "Ernährungsempfehlungen" },
];

export const ProductTabs = ({ product }: { product: Product }) => {
  const [active, setActive] = useState<TabKey>("beschreibung");

  return (
    <section className="bg-cream-2/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <h2 className="font-display text-2xl md:text-3xl text-center mb-8 tracking-tight uppercase text-primary">
          Produktinformationen
        </h2>

        <div className="flex justify-center mb-10 overflow-x-auto no-scrollbar">
          <div className="flex gap-1 min-w-max border-b border-line">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setActive(t.key)}
                className={`px-4 md:px-5 py-3 text-sm font-medium transition whitespace-nowrap ${
                  active === t.key
                    ? "text-primary border-b-2 border-primary -mb-px"
                    : "text-muted hover:text-primary"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-ink leading-relaxed">
          {active === "beschreibung" && (
            <div className="space-y-4">
              <p>{product.description}</p>
              <p className="text-muted">
                Wir empfehlen, das Futter abwechslungsreich zu reichen, damit dein Tier alle
                notwendigen Nährstoffe erhält. {product.name} ist Bestandteil unseres
                Bio-Sortiments und wird ohne künstliche Zusatzstoffe produziert.
              </p>
            </div>
          )}

          {active === "zutaten" && (
            <div>
              <h3 className="font-display text-xl text-primary mb-3">Zusammensetzung</h3>
              <p className="leading-relaxed">{product.ingredients}</p>
              <h3 className="font-display text-xl text-primary mt-6 mb-3">
                Zusatzstoffe
              </h3>
              <p className="text-muted">
                Vitamine A, D3 (200 I.U./kg); B-Vitamine, Spurenelemente: Zink, Eisen,
                Mangan, Kupfer, Jod, Selen.
              </p>
            </div>
          )}

          {active === "naehrwerte" && (
            <div className="overflow-hidden rounded-2xl bg-white">
              <table className="w-full text-sm">
                <tbody>
                  {product.nutrition.map((n, i) => (
                    <tr
                      key={n.label}
                      className={i % 2 === 0 ? "bg-cream-2/40" : ""}
                    >
                      <td className="px-5 py-3.5 font-medium">{n.label}</td>
                      <td className="px-5 py-3.5 text-right tabular-nums">
                        {n.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {active === "bewertungen" && (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="font-display text-5xl text-primary tabular-nums">
                  {product.rating.toFixed(1).replace(".", ",")}
                </div>
                <div>
                  <Rating value={product.rating} size={18} />
                  <div className="text-sm text-muted mt-1">
                    aus {product.reviewCount} Bewertungen
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  {
                    name: "Petra K.",
                    rating: 5,
                    text: "Mein Hund liebt es. Endlich etwas, das nicht nach Chemie riecht.",
                  },
                  {
                    name: "Markus W.",
                    rating: 4,
                    text: "Sehr gute Qualität, faire Preise. Versand kam pünktlich.",
                  },
                ].map((r) => (
                  <div
                    key={r.name}
                    className="bg-white rounded-xl p-4 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-primary">{r.name}</span>
                      <Rating value={r.rating} />
                    </div>
                    <p className="text-sm text-muted">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "ernaehrung" && (
            <div>
              <h3 className="font-display text-xl text-primary mb-3">Fütterungsempfehlung</h3>
              <p className="leading-relaxed">
                {product.feedingGuide ??
                  "Bitte stellen Sie Ihrem Tier immer ausreichend frisches Wasser zur Verfügung. Fütterungsmengen können je nach Alter, Aktivität, Belastung, Jahreszeit und weiteren Faktoren deutlich abweichen."}
              </p>
              <p className="text-muted mt-4">
                Lagerhinweis: Kühl und trocken lagern.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
