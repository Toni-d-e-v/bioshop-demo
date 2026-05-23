"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type ThemeBlockProps = {
  eyebrow?: string;
  title: string;
  text: string;
  cta?: { label: string; href: string };
  readMore?: string;
  swatch: string;
  accent?: string;
  motif?: string;
  imageSide?: "left" | "right";
  image: string;
};

export const ThemeBlock = ({
  eyebrow,
  title,
  text,
  cta,
  readMore,
  swatch,
  accent = "#1f4d3a",
  imageSide = "right",
  image,
}: ThemeBlockProps) => {
  const [expanded, setExpanded] = useState(false);

  const visual = (
    <div
      className="relative aspect-[5/4] md:aspect-[6/5] rounded-3xl overflow-hidden"
      style={{ background: swatch }}
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  );

  const copy = (
    <div className="flex flex-col justify-center">
      {eyebrow && (
        <span
          className="text-xs font-semibold uppercase tracking-[0.16em] mb-3"
          style={{ color: accent }}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl md:text-4xl leading-[1.1] tracking-tight mb-4 text-ink whitespace-pre-line">
        {title}
      </h2>
      <p className="text-muted leading-relaxed max-w-prose">{text}</p>

      {readMore && expanded && (
        <p className="mt-3 text-muted leading-relaxed max-w-prose">{readMore}</p>
      )}

      <div className="mt-6 flex items-center gap-4 flex-wrap">
        {cta && (
          <Link
            href={cta.href}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-medium hover:opacity-90 transition"
            style={{ background: accent }}
          >
            {cta.label}
            <span aria-hidden>→</span>
          </Link>
        )}
        {readMore && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-sm font-medium underline underline-offset-4"
            style={{ color: accent }}
          >
            {expanded ? "weniger anzeigen" : "mehr lesen"}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-12 md:py-16">
      <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
        {imageSide === "left" ? (
          <>
            {visual}
            {copy}
          </>
        ) : (
          <>
            {copy}
            {visual}
          </>
        )}
      </div>
    </section>
  );
};
