"use client";

import Link from "next/link";
import Image from "next/image";
import { ThemeBlock } from "@/components/ThemeBlock";
import { BadgeStrip } from "@/components/BadgeStrip";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useTenant } from "@/components/TenantProvider";

export default function AboutPage() {
  const { content, t } = useTenant();
  const aboutPage = content.aboutPage;
  return (
    <>
      <section className="bg-mint-soft">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-12">
          <Breadcrumb items={[{ label: "Startseite", href: t("/") }, { label: "Über uns" }]} />
          <div className="mt-8 grid lg:grid-cols-[1.2fr_1fr] gap-10 items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                {aboutPage.hero.eyebrow}
              </span>
              <h1 className="font-display text-4xl md:text-6xl tracking-tight leading-[1.05] mt-3 mb-5 whitespace-pre-line">
                {aboutPage.hero.title}
              </h1>
              <p className="text-lg text-muted leading-relaxed">{aboutPage.hero.text}</p>
              <Link
                href={t("/kategorie/hunde")}
                className="inline-flex items-center gap-2 mt-7 px-5 py-2.5 rounded-full bg-accent text-primary-dark font-medium hover:bg-accent-dark transition"
              >
                Unsere Produkte entdecken →
              </Link>
            </div>
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl shadow-primary/15">
              <Image
                src={aboutPage.hero.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <BadgeStrip />

      {aboutPage.blocks.map((b, i) => (
        <ThemeBlock
          key={i}
          eyebrow={b.eyebrow}
          title={b.title}
          text={b.text}
          readMore={b.readMore}
          swatch={b.swatch}
          accent={b.accent}
          image={b.image}
          imageSide={b.imageSide}
        />
      ))}

      <section className="bg-primary text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              Bereit für den Napf?
            </span>
            <h2 className="font-display text-3xl md:text-4xl tracking-tight mt-2">
              Lass uns gemeinsam einen guten Tag verschenken.
            </h2>
            <p className="text-white/80 mt-3 max-w-xl leading-relaxed">
              Stöbere durch unser Bio-Sortiment und finde das richtige Futter für deinen Liebling.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link
              href={t("/kategorie/hunde")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-accent text-primary-dark font-medium hover:bg-accent-dark transition"
            >
              Hunde-Sortiment
            </Link>
            <Link
              href={t("/kategorie/katzen")}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-primary font-medium hover:bg-cream-2 transition"
            >
              Katzen-Sortiment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
