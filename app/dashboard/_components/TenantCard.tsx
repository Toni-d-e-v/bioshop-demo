"use client";

import Link from "next/link";
import type { TenantConfig } from "@/data/tenants";
import { useEffect, useState } from "react";
import { themeKey, readJSON } from "@/lib/tenant-storage";
import type { ThemeTokens } from "@/data/tenants";

export const TenantCard = ({ tenant }: { tenant: TenantConfig }) => {
  const [override, setOverride] = useState<Partial<ThemeTokens> | null>(null);
  useEffect(() => {
    setOverride(readJSON<Partial<ThemeTokens> | null>(themeKey(tenant.slug), null));
  }, [tenant.slug]);

  const effective: ThemeTokens = { ...tenant.theme, ...(override ?? {}) };
  const swatches = [
    { label: "primary", value: effective.primary },
    { label: "primary-dark", value: effective.primaryDark },
    { label: "accent", value: effective.accent },
    { label: "cream", value: effective.cream },
    { label: "mint", value: effective.mint },
  ];

  return (
    <article className="group rounded-3xl border border-slate-200 bg-white overflow-hidden flex flex-col hover:shadow-lg hover:shadow-slate-900/5 hover:-translate-y-0.5 transition">
      <Link
        href={`/dashboard/shops/${tenant.slug}`}
        className="block aspect-[16/9] relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${effective.primary} 0%, ${effective.primaryDark} 100%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(${effective.accent}40 1.5px, transparent 1.5px)`,
            backgroundSize: "18px 18px",
          }}
        />
        <div className="absolute inset-0 flex items-end p-5">
          <div className="text-white">
            <div
              className="text-[10px] uppercase tracking-[0.22em] font-semibold"
              style={{ color: effective.accent }}
            >
              {tenant.tagline}
            </div>
            <div className="font-display text-2xl mt-0.5 tracking-tight">
              {tenant.shortMark}
            </div>
          </div>
        </div>
        <div
          className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider"
          style={{ background: effective.accent, color: effective.primaryDark }}
        >
          {override ? "edited" : "default"}
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl">{tenant.name}</h3>
          <code className="text-[11px] text-slate-400">/sites/{tenant.slug}</code>
        </div>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">
          {tenant.metaDescription}
        </p>

        <div className="mt-4 flex items-center gap-1.5">
          {swatches.map((s) => (
            <span
              key={s.label}
              title={`${s.label} · ${s.value}`}
              className="w-5 h-5 rounded-full ring-1 ring-slate-200"
              style={{ background: s.value }}
            />
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2">
          <Link
            href={`/dashboard/shops/${tenant.slug}`}
            className="flex-1 inline-flex items-center justify-center px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition"
          >
            Öffnen
          </Link>
          <Link
            href={`/sites/${tenant.slug}`}
            target="_blank"
            className="inline-flex items-center justify-center px-3 py-2 rounded-full border border-slate-200 text-sm hover:border-slate-300 transition"
            title="Shop in neuem Tab öffnen"
          >
            ↗
          </Link>
        </div>
      </div>
    </article>
  );
};
