"use client";

import Link from "next/link";
import Image from "next/image";
import { useTenant } from "./TenantProvider";
import { IconPaw, IconLeaf, IconShield } from "./icons";

export const Hero = () => {
  const { content, tenant, t } = useTenant();
  const hero = content.hero;
  return (
    <section className="relative bg-mint-soft overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-20 lg:py-24 grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-5 bg-white/80 px-3 py-1.5 rounded-full">
            <IconPaw className="w-3.5 h-3.5" />
            {hero.eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight whitespace-pre-line text-ink mb-5">
            {hero.title}
          </h1>
          <p className="text-muted text-lg max-w-xl leading-relaxed mb-7">
            {hero.text}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={t(hero.ctaPrimary.href)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition"
            >
              {hero.ctaPrimary.label}
              <span aria-hidden>→</span>
            </Link>
            <Link
              href={t(hero.ctaSecondary.href)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-primary font-medium hover:bg-cream-2 transition border border-line"
            >
              {hero.ctaSecondary.label}
            </Link>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-primary">
            <span className="flex items-center gap-2">
              <IconLeaf className="w-4 h-4" /> 100% Bio
            </span>
            <span className="flex items-center gap-2">
              <IconShield className="w-4 h-4" /> {tenant.tagline}
            </span>
            <span className="flex items-center gap-2">
              <IconPaw className="w-4 h-4" /> Hund · Katze · Snacks
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 bg-mint rounded-[2.5rem] -z-10 rotate-2" />
          <div className="relative aspect-[5/4] rounded-[2rem] overflow-hidden shadow-xl shadow-primary/15">
            <Image
              src={hero.image}
              alt="Glücklicher Hund mit gesundem Bio-Futter"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[260px]">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-accent text-primary-dark shrink-0">
              ★
            </span>
            <div className="text-xs leading-snug">
              <div className="font-semibold text-primary">4,8 / 5</div>
              <div className="text-muted">aus über 1.200 Bewertungen</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
