"use client";

import Link from "next/link";
import Image from "next/image";
import { categories, getCategoryTone } from "@/data/categories";
import { useTenant } from "./TenantProvider";

const images: Record<string, string> = {
  hunde: "/images/landing/dog-bowl.jpg",
  katzen: "/images/landing/cat-bowl.jpg",
  snacks: "/images/landing/dog-treats.jpg",
};

export const CategoryStrip = () => {
  const { t, theme } = useTenant();
  return (
  <section className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={t(`/kategorie/${c.slug}`)}
          className="group relative rounded-3xl overflow-hidden aspect-[5/3] block"
          style={{ background: getCategoryTone(c.slug, theme) }}
        >
          <Image
            src={images[c.slug] ?? "/images/landing/hero-dog.jpg"}
            alt={c.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/25 to-black/0" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <span className="text-xs uppercase tracking-[0.16em] opacity-90">
              {c.short}
            </span>
            <h3 className="font-display text-2xl mt-1">{c.title}</h3>
            <span className="inline-block mt-2 text-sm font-medium underline-offset-4 group-hover:underline">
              entdecken →
            </span>
          </div>
        </Link>
      ))}
    </div>
  </section>
  );
};
