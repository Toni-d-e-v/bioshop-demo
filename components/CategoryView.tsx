"use client";

import { useMemo, useState } from "react";
import type { Badge, Product } from "@/data/products";
import { ProductGrid } from "./ProductGrid";
import { formatPrice } from "@/lib/format";
import { IconCheck, IconClose } from "./icons";

type Sort = "empfohlen" | "preis-asc" | "preis-desc" | "neu" | "name";

const SORT_LABEL: Record<Sort, string> = {
  empfohlen: "Empfohlen",
  "preis-asc": "Preis: aufsteigend",
  "preis-desc": "Preis: absteigend",
  neu: "Neuheiten zuerst",
  name: "Name A–Z",
};

const BADGE_LABEL: Record<Badge, string> = {
  bio: "Bio",
  vegan: "Vegan",
  glutenfrei: "Glutenfrei",
  getreidefrei: "Getreidefrei",
  neu: "Neu",
};

const parseWeightGrams = (w: string): number => {
  // "10 kg" / "800 g" / "2,4 kg" / "405 g"
  const m = w.replace(",", ".").match(/([\d.]+)\s*(kg|g)/i);
  if (!m) return 0;
  const v = parseFloat(m[1]);
  return m[2].toLowerCase() === "kg" ? v * 1000 : v;
};

type WeightBand = "klein" | "mittel" | "gross";

const weightBand = (grams: number): WeightBand => {
  if (grams < 500) return "klein";
  if (grams < 3000) return "mittel";
  return "gross";
};

const WEIGHT_LABEL: Record<WeightBand, string> = {
  klein: "bis 500 g",
  mittel: "500 g – 3 kg",
  gross: "über 3 kg",
};

const Chip = ({
  active,
  onClick,
  children,
  tone,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  tone?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm border transition ${
      active
        ? "bg-primary text-white border-primary"
        : "bg-white text-ink border-line hover:border-primary/40 hover:bg-mint-soft/60"
    }`}
    style={active && tone ? { background: tone, borderColor: tone } : undefined}
  >
    {active && <IconCheck className="w-3.5 h-3.5" />}
    <span>{children}</span>
  </button>
);

export const CategoryView = ({
  products,
  tone,
}: {
  products: Product[];
  tone: string;
}) => {
  const allSubcats = useMemo(
    () =>
      Array.from(
        new Set(products.map((p) => p.subcategory).filter(Boolean)),
      ) as string[],
    [products],
  );
  const allFlavors = useMemo(
    () =>
      Array.from(
        new Set(products.map((p) => p.flavor).filter(Boolean)),
      ).sort() as string[],
    [products],
  );
  const allBadges = useMemo(() => {
    const s = new Set<Badge>();
    products.forEach((p) => p.badges.forEach((b) => s.add(b)));
    return Array.from(s);
  }, [products]);
  const allWeightBands = useMemo(() => {
    const s = new Set<WeightBand>();
    products.forEach((p) => s.add(weightBand(parseWeightGrams(p.weight))));
    return Array.from(s);
  }, [products]);

  const priceMax = useMemo(
    () => Math.ceil(Math.max(...products.map((p) => p.price), 0)),
    [products],
  );

  const [subcats, setSubcats] = useState<Set<string>>(new Set());
  const [flavors, setFlavors] = useState<Set<string>>(new Set());
  const [badges, setBadges] = useState<Set<Badge>>(new Set());
  const [bands, setBands] = useState<Set<WeightBand>>(new Set());
  const [maxPrice, setMaxPrice] = useState<number>(priceMax);
  const [sort, setSort] = useState<Sort>("empfohlen");
  const [sortOpen, setSortOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggle = <T,>(set: Set<T>, value: T, setter: (v: Set<T>) => void) => {
    const next = new Set(set);
    if (next.has(value)) next.delete(value);
    else next.add(value);
    setter(next);
  };

  const resetAll = () => {
    setSubcats(new Set());
    setFlavors(new Set());
    setBadges(new Set());
    setBands(new Set());
    setMaxPrice(priceMax);
    setSort("empfohlen");
  };

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (subcats.size && !(p.subcategory && subcats.has(p.subcategory)))
        return false;
      if (flavors.size && !(p.flavor && flavors.has(p.flavor))) return false;
      if (badges.size && !p.badges.some((b) => badges.has(b))) return false;
      if (
        bands.size &&
        !bands.has(weightBand(parseWeightGrams(p.weight)))
      )
        return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    switch (sort) {
      case "preis-asc":
        return list.sort((a, b) => a.price - b.price);
      case "preis-desc":
        return list.sort((a, b) => b.price - a.price);
      case "neu":
        return list.sort(
          (a, b) =>
            (b.badges.includes("neu") ? 1 : 0) -
            (a.badges.includes("neu") ? 1 : 0),
        );
      case "name":
        return list.sort((a, b) => a.name.localeCompare(b.name, "de"));
      case "empfohlen":
      default:
        return list.sort((a, b) => b.rating - a.rating);
    }
  }, [products, subcats, flavors, badges, bands, maxPrice, sort]);

  const activeCount =
    subcats.size +
    flavors.size +
    badges.size +
    bands.size +
    (maxPrice < priceMax ? 1 : 0);

  const filterPanel = (
    <div className="space-y-6">
      {allSubcats.length > 1 && (
        <FilterBlock title="Art">
          <div className="flex flex-wrap gap-2">
            {allSubcats.map((s) => (
              <Chip
                key={s}
                active={subcats.has(s)}
                tone={tone}
                onClick={() => toggle(subcats, s, setSubcats)}
              >
                {s}
              </Chip>
            ))}
          </div>
        </FilterBlock>
      )}

      {allFlavors.length > 0 && (
        <FilterBlock title="Geschmack">
          <div className="flex flex-wrap gap-2">
            {allFlavors.map((f) => (
              <Chip
                key={f}
                active={flavors.has(f)}
                tone={tone}
                onClick={() => toggle(flavors, f, setFlavors)}
              >
                {f}
              </Chip>
            ))}
          </div>
        </FilterBlock>
      )}

      {allWeightBands.length > 1 && (
        <FilterBlock title="Packungsgröße">
          <div className="flex flex-wrap gap-2">
            {(["klein", "mittel", "gross"] as WeightBand[])
              .filter((b) => allWeightBands.includes(b))
              .map((b) => (
                <Chip
                  key={b}
                  active={bands.has(b)}
                  tone={tone}
                  onClick={() => toggle(bands, b, setBands)}
                >
                  {WEIGHT_LABEL[b]}
                </Chip>
              ))}
          </div>
        </FilterBlock>
      )}

      {allBadges.length > 0 && (
        <FilterBlock title="Eigenschaften">
          <div className="flex flex-wrap gap-2">
            {allBadges.map((b) => (
              <Chip
                key={b}
                active={badges.has(b)}
                tone={tone}
                onClick={() => toggle(badges, b, setBadges)}
              >
                {BADGE_LABEL[b]}
              </Chip>
            ))}
          </div>
        </FilterBlock>
      )}

      <FilterBlock title="Preis (max.)">
        <input
          type="range"
          min={0}
          max={priceMax}
          step={1}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-primary"
          aria-label="Maximalpreis"
        />
        <div className="flex justify-between text-xs text-muted mt-1 tabular-nums">
          <span>0 €</span>
          <span className="font-medium text-ink">
            bis {formatPrice(maxPrice)}
          </span>
          <span>{formatPrice(priceMax)}</span>
        </div>
      </FilterBlock>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={resetAll}
          className="text-sm text-primary hover:underline underline-offset-4 font-medium"
        >
          Alle Filter zurücksetzen
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Toolbar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line/80 py-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line text-sm hover:border-primary/40"
            >
              <span>Filter</span>
              {activeCount > 0 && (
                <span className="grid place-items-center min-w-[20px] h-5 px-1 rounded-full bg-primary text-white text-[11px] font-semibold">
                  {activeCount}
                </span>
              )}
            </button>
            <span className="text-sm text-muted tabular-nums">
              {filtered.length} von {products.length} Produkten
            </span>
          </div>

          {/* Sort */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSortOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-line text-sm hover:border-primary/40"
            >
              <span className="text-muted">Sortierung:</span>
              <span className="font-medium">{SORT_LABEL[sort]}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                className={`transition-transform ${sortOpen ? "rotate-180" : ""}`}
              >
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              </svg>
            </button>
            {sortOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setSortOpen(false)}
                />
                <div className="absolute right-0 mt-2 z-30 w-56 rounded-2xl bg-white border border-line shadow-lg overflow-hidden">
                  {(Object.keys(SORT_LABEL) as Sort[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSort(s);
                        setSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-mint-soft/60 transition ${
                        sort === s ? "text-primary font-medium" : ""
                      }`}
                    >
                      {SORT_LABEL[s]}
                      {sort === s && <IconCheck className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Active chips bar */}
      {activeCount > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 mt-4">
          <div className="flex flex-wrap gap-2">
            {[...subcats].map((s) => (
              <ActiveChip key={`s-${s}`} onRemove={() => toggle(subcats, s, setSubcats)}>
                {s}
              </ActiveChip>
            ))}
            {[...flavors].map((f) => (
              <ActiveChip key={`f-${f}`} onRemove={() => toggle(flavors, f, setFlavors)}>
                {f}
              </ActiveChip>
            ))}
            {[...bands].map((b) => (
              <ActiveChip key={`w-${b}`} onRemove={() => toggle(bands, b, setBands)}>
                {WEIGHT_LABEL[b]}
              </ActiveChip>
            ))}
            {[...badges].map((b) => (
              <ActiveChip key={`b-${b}`} onRemove={() => toggle(badges, b, setBadges)}>
                {BADGE_LABEL[b]}
              </ActiveChip>
            ))}
            {maxPrice < priceMax && (
              <ActiveChip onRemove={() => setMaxPrice(priceMax)}>
                ≤ {formatPrice(maxPrice)}
              </ActiveChip>
            )}
          </div>
        </section>
      )}

      {/* Two-column layout: filter rail + grid */}
      <section className="mx-auto max-w-7xl mt-6">
        <div className="grid lg:grid-cols-[260px_1fr] gap-6 lg:gap-10">
          <aside className="hidden lg:block px-4 sm:px-6">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-xl">Filter</h2>
                {activeCount > 0 && (
                  <span className="text-xs text-muted">
                    {activeCount} aktiv
                  </span>
                )}
              </div>
              {filterPanel}
            </div>
          </aside>

          <div>
            {filtered.length === 0 ? (
              <EmptyState onReset={resetAll} />
            ) : (
              <ProductGrid products={filtered} columns={3} />
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity lg:hidden ${
          drawerOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-full sm:w-[380px] bg-cream shadow-2xl transform transition-transform duration-300 flex flex-col lg:hidden ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!drawerOpen}
      >
        <div className="flex items-center justify-between px-5 h-16 bg-primary text-white">
          <h2 className="font-display text-xl">Filter</h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Schließen"
            className="p-2 rounded-full hover:bg-white/10"
          >
            <IconClose />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-5">{filterPanel}</div>
        <div className="border-t border-line px-5 py-4 bg-white/60 backdrop-blur">
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="w-full h-12 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition"
          >
            {filtered.length} Produkte anzeigen
          </button>
        </div>
      </aside>
    </>
  );
};

const FilterBlock = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted mb-3">
      {title}
    </h3>
    {children}
  </div>
);

const ActiveChip = ({
  children,
  onRemove,
}: {
  children: React.ReactNode;
  onRemove: () => void;
}) => (
  <button
    type="button"
    onClick={onRemove}
    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/15 transition"
  >
    <span>{children}</span>
    <IconClose className="w-3 h-3" />
  </button>
);

const EmptyState = ({ onReset }: { onReset: () => void }) => (
  <div className="mx-4 sm:mx-6 my-10 rounded-3xl bg-mint-soft p-10 text-center">
    <h3 className="font-display text-2xl mb-2">Keine Treffer</h3>
    <p className="text-muted mb-5">
      Mit dieser Auswahl haben wir gerade nichts im Sortiment. Lockern Sie die
      Filter — vielleicht passt etwas Ähnliches.
    </p>
    <button
      type="button"
      onClick={onReset}
      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-white text-sm font-medium hover:bg-primary-dark transition"
    >
      Filter zurücksetzen
    </button>
  </div>
);
