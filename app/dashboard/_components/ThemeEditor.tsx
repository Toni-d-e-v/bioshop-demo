"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { TenantConfig, ThemeTokens } from "@/data/tenants";
import { themeKey, readJSON, writeJSON, removeKey } from "@/lib/tenant-storage";
import { PreviewFrame, type PreviewFrameHandle } from "./PreviewFrame";
import { ColorRow } from "./ColorRow";

type Group = {
  title: string;
  description: string;
  keys: (keyof ThemeTokens)[];
};

const GROUPS: Group[] = [
  {
    title: "Header & Navigation",
    description: "Sticky-Bar, Topbar, Logo-Mark",
    keys: ["primary", "primaryDark", "accent"],
  },
  {
    title: "Buttons & Akzente",
    description: "Call-to-Action, Highlight-Badges",
    keys: ["accent", "accentDark"],
  },
  {
    title: "Cards & Produkt",
    description: "Hintergründe, Trennlinien",
    keys: ["cream", "cream2", "line"],
  },
  {
    title: "Sections & Hero",
    description: "Editorial-Bänder, Theme-Blöcke",
    keys: ["mint", "mintSoft"],
  },
  {
    title: "Typografie",
    description: "Body- und Sekundärfarben",
    keys: ["ink", "muted"],
  },
  {
    title: "Optional",
    description: "Sekundärgrün für Kategorien",
    keys: ["primarySoft"],
  },
];

const ROUTES = [
  { label: "Home", path: "/" },
  { label: "Hunde", path: "/kategorie/hunde" },
  { label: "Snacks", path: "/kategorie/snacks" },
  { label: "Über uns", path: "/ueber-uns" },
  { label: "Checkout", path: "/checkout" },
];

const DEVICES: { label: string; width: number }[] = [
  { label: "Desktop", width: 1280 },
  { label: "Tablet", width: 768 },
  { label: "Mobile", width: 390 },
];

export const ThemeEditor = ({ tenant }: { tenant: TenantConfig }) => {
  const [theme, setTheme] = useState<ThemeTokens>(tenant.theme);
  const [route, setRoute] = useState(ROUTES[0]);
  const [device, setDevice] = useState(DEVICES[0]);
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const previewRef = useRef<PreviewFrameHandle>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const override = readJSON<Partial<ThemeTokens> | null>(
      themeKey(tenant.slug),
      null,
    );
    if (override) setTheme({ ...tenant.theme, ...override });
  }, [tenant]);

  const dirty = useMemo(
    () =>
      (Object.keys(tenant.theme) as (keyof ThemeTokens)[]).some(
        (k) => theme[k] !== tenant.theme[k],
      ),
    [theme, tenant.theme],
  );

  const persist = (next: ThemeTokens) => {
    const diff: Partial<ThemeTokens> = {};
    (Object.keys(next) as (keyof ThemeTokens)[]).forEach((k) => {
      if (next[k] !== tenant.theme[k]) diff[k] = next[k];
    });
    if (Object.keys(diff).length === 0) {
      removeKey(themeKey(tenant.slug));
    } else {
      writeJSON(themeKey(tenant.slug), diff);
    }
  };

  const update = (key: keyof ThemeTokens, value: string) => {
    const next = { ...theme, [key]: value };
    setTheme(next);
    previewRef.current?.postTheme(next);
    setSaving("saving");
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      persist(next);
      setSaving("saved");
      setTimeout(() => setSaving("idle"), 1200);
    }, 200);
  };

  const reset = () => {
    setTheme(tenant.theme);
    removeKey(themeKey(tenant.slug));
    previewRef.current?.postTheme(tenant.theme);
    setSaving("saved");
    setTimeout(() => setSaving("idle"), 1200);
  };

  return (
    <div className="grid xl:grid-cols-[420px_1fr] gap-6">
      <div className="flex flex-col gap-4 max-h-[calc(100vh-160px)] xl:sticky xl:top-20 overflow-hidden">
        <header className="flex items-end justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-700 font-semibold">
              Theme Editor
            </div>
            <h1 className="font-display text-2xl md:text-3xl tracking-tight mt-1">
              {tenant.name}
            </h1>
          </div>
          <SaveBadge state={saving} dirty={dirty} />
        </header>

        <div className="rounded-2xl border border-slate-200 bg-white overflow-y-auto flex-1">
          {GROUPS.map((group, gi) => (
            <section
              key={group.title}
              className={gi > 0 ? "border-t border-slate-100" : ""}
            >
              <div className="px-5 pt-4 pb-2">
                <h2 className="font-medium text-sm">{group.title}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {group.description}
                </p>
              </div>
              <div className="px-5 pb-4 space-y-2">
                {group.keys.map((k) => (
                  <ColorRow
                    key={k}
                    tokenKey={k}
                    value={theme[k]}
                    defaultValue={tenant.theme[k]}
                    onChange={(v) => update(k, v)}
                    onReset={() => update(k, tenant.theme[k])}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={reset}
            disabled={!dirty}
            className="px-4 py-2 rounded-full bg-white border border-slate-200 text-sm text-slate-700 hover:border-slate-300 transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ↺ Alle zurücksetzen
          </button>
          <Link
            href="/dashboard/code"
            className="text-sm text-slate-500 hover:text-emerald-700"
          >
            Code Editor →
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3">
          <div className="flex items-center gap-1.5">
            {ROUTES.map((r) => (
              <button
                key={r.path}
                type="button"
                onClick={() => setRoute(r)}
                className={`px-3 py-1.5 rounded-full text-xs transition ${
                  route.path === r.path
                    ? "bg-slate-900 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {DEVICES.map((d) => (
              <button
                key={d.label}
                type="button"
                onClick={() => setDevice(d)}
                className={`px-3 py-1.5 rounded-full text-xs transition ${
                  device.label === d.label
                    ? "bg-emerald-700 text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {d.label}
                <span className="ml-1 text-[10px] opacity-70">
                  {d.width}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => previewRef.current?.reload()}
              title="Vorschau neu laden"
              className="px-2 py-1.5 rounded-full text-xs text-slate-500 hover:bg-slate-100"
            >
              ↻
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden">
          <div className="px-4 h-10 border-b border-slate-200 flex items-center gap-2 text-xs text-slate-500 bg-white">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 font-mono">
              /sites/{tenant.slug}
              {route.path === "/" ? "" : route.path}
            </span>
          </div>
          <div
            className="p-6 grid place-items-center overflow-auto"
            style={{ minHeight: 680 }}
          >
            <div
              className="bg-white shadow-xl shadow-slate-900/5 rounded-2xl overflow-hidden transition-all"
              style={{ width: device.width }}
            >
              <PreviewFrame
                key={`${tenant.slug}-${route.path}-${device.width}`}
                ref={previewRef}
                tenantSlug={tenant.slug}
                initialPath={route.path}
                className="block"
                style={{ width: device.width, height: 720 }}
                onReady={() => previewRef.current?.postTheme(theme)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SaveBadge = ({
  state,
  dirty,
}: {
  state: "idle" | "saving" | "saved";
  dirty: boolean;
}) => {
  if (state === "saving")
    return (
      <span className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
        Speichere…
      </span>
    );
  if (state === "saved")
    return (
      <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        Gespeichert
      </span>
    );
  return (
    <span
      className={`text-xs px-2.5 py-1 rounded-full border ${
        dirty
          ? "text-slate-700 bg-slate-50 border-slate-200"
          : "text-slate-400 border-slate-200 bg-white"
      }`}
    >
      {dirty ? "Lokal überschrieben" : "Default"}
    </span>
  );
};
