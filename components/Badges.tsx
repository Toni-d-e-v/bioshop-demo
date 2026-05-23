"use client";

import type { Badge } from "@/data/products";

const labels: Record<Badge, { label: string; bg: string; fg: string }> = {
  bio: { label: "Bio", bg: "#1f4d3a", fg: "#faf6ee" },
  vegan: { label: "Vegan", bg: "#3a8a5e", fg: "#fff" },
  glutenfrei: { label: "Glutenfrei", bg: "#e6f1ea", fg: "#1f4d3a" },
  getreidefrei: { label: "Getreidefrei", bg: "#e6f1ea", fg: "#1f4d3a" },
  neu: { label: "Neu", bg: "#f4c13a", fg: "#1a1a1a" },
};

export const ProductBadges = ({ badges }: { badges: Badge[] }) => (
  <div className="flex flex-wrap gap-1.5">
    {badges.map((b) => {
      const m = labels[b];
      return (
        <span
          key={b}
          className="px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase"
          style={{ background: m.bg, color: m.fg }}
        >
          {m.label}
        </span>
      );
    })}
  </div>
);
