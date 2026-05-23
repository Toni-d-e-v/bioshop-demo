"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { tenants } from "@/data/tenants";
import { codeKey, readJSON, writeJSON, removeKey } from "@/lib/tenant-storage";

const CodeMirrorEditor = dynamic(() => import("./CodeMirrorEditor").then((m) => m.CodeMirrorEditor), {
  ssr: false,
  loading: () => (
    <div className="h-full grid place-items-center text-xs text-slate-400">
      Editor wird geladen…
    </div>
  ),
});

type FileEntry = { name: string; description: string };

const FILES: FileEntry[] = [
  { name: "Header.tsx", description: "Sticky nav, logo, search, cart button" },
  { name: "Footer.tsx", description: "Trust band, link columns, payment grid" },
  { name: "Hero.tsx", description: "Landing hero section with image + CTAs" },
  { name: "ProductCard.tsx", description: "Grid card with image, price, add-to-cart" },
  { name: "ThemeBlock.tsx", description: "Editorial split block (image + copy + CTA)" },
  { name: "FeaturedSection.tsx", description: "Featured product carousel section" },
  { name: "BadgeStrip.tsx", description: "Trust badge strip with icons" },
  { name: "Breadcrumb.tsx", description: "Navigation breadcrumb trail" },
  { name: "CategoryStrip.tsx", description: "3-column category cards with images" },
  { name: "CartDrawer.tsx", description: "Slide-in cart with quantity controls" },
];

export const CodeWorkspace = () => {
  const [active, setActive] = useState<string>(FILES[0].name);
  const [original, setOriginal] = useState<string>("");
  const [current, setCurrent] = useState<string>("");
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const load = async () => {
      try {
        const res = await fetch(`/templates/components/${active}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        if (cancelled) return;
        setOriginal(text);
        const override = readJSON<string | null>(codeKey(`components/${active}`), null);
        setCurrent(override ?? text);
        setLoading(false);
      } catch {
        if (!cancelled) {
          setOriginal("// Fehler beim Laden");
          setCurrent("// Fehler beim Laden");
          setLoading(false);
        }
      }
    };
    void load();
    return () => {
      cancelled = true;
    };
  }, [active]);

  const dirty = current !== original;
  const lineCount = useMemo(() => current.split("\n").length, [current]);
  const diffLines = useMemo(() => {
    if (!dirty) return 0;
    const a = original.split("\n");
    const b = current.split("\n");
    let d = 0;
    const max = Math.max(a.length, b.length);
    for (let i = 0; i < max; i++) if (a[i] !== b[i]) d++;
    return d;
  }, [current, original, dirty]);

  const save = () => {
    setSaving("saving");
    if (current === original) {
      removeKey(codeKey(`components/${active}`));
    } else {
      writeJSON(codeKey(`components/${active}`), current);
    }
    setTimeout(() => {
      setSaving("saved");
      setTimeout(() => setSaving("idle"), 1400);
    }, 200);
  };

  const revert = () => {
    setCurrent(original);
    removeKey(codeKey(`components/${active}`));
    setSaving("saved");
    setTimeout(() => setSaving("idle"), 1200);
  };

  return (
    <div className="grid lg:grid-cols-[300px_1fr] gap-4 rounded-3xl border border-slate-200 bg-white overflow-hidden">
      <aside className="border-r border-slate-100 bg-slate-50/60">
        <div className="px-4 py-3 border-b border-slate-100">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
            components/
          </div>
        </div>
        <ul className="py-2 max-h-[640px] overflow-y-auto">
          {FILES.map((f) => {
            const isActive = f.name === active;
            const hasOverride =
              typeof window !== "undefined" &&
              window.localStorage.getItem(codeKey(`components/${f.name}`)) !== null;
            return (
              <li key={f.name}>
                <button
                  type="button"
                  onClick={() => setActive(f.name)}
                  className={`w-full text-left px-4 py-2.5 transition ${
                    isActive
                      ? "bg-white shadow-sm border-l-2 border-emerald-600"
                      : "hover:bg-white border-l-2 border-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-mono ${
                        isActive ? "text-slate-900 font-medium" : "text-slate-700"
                      }`}
                    >
                      {f.name}
                    </span>
                    {hasOverride && (
                      <span
                        title="Lokale Änderung"
                        className="w-1.5 h-1.5 rounded-full bg-amber-500"
                      />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    {f.description}
                  </div>
                  <div className="text-[10px] text-emerald-700 mt-1 font-medium">
                    Used by {tenants.map((t) => t.name).join(" · ")}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      <section className="flex flex-col min-h-[660px]">
        <div className="px-4 h-12 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <code className="font-mono">components/{active}</code>
            <span className="opacity-60">·</span>
            <span>{lineCount} Zeilen</span>
            {dirty && (
              <>
                <span className="opacity-60">·</span>
                <span className="text-amber-700">{diffLines} geändert</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            {saving === "saving" && (
              <span className="text-xs text-amber-700 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                Speichere…
              </span>
            )}
            {saving === "saved" && (
              <span className="text-xs text-emerald-700 inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Gespeichert
              </span>
            )}
            <button
              type="button"
              onClick={revert}
              disabled={!dirty}
              className="px-3 py-1.5 rounded-md text-xs text-slate-600 hover:bg-slate-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Zurücksetzen
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!dirty}
              className="px-3 py-1.5 rounded-md text-xs bg-emerald-700 text-white hover:bg-emerald-800 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Speichern
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-[#282c34]">
          {loading ? (
            <div className="h-full grid place-items-center text-xs text-slate-400">
              Lade Quelle…
            </div>
          ) : (
            <CodeMirrorEditor value={current} onChange={setCurrent} />
          )}
        </div>

        <footer className="px-4 py-3 border-t border-slate-100 bg-slate-50 text-xs text-slate-500 flex items-center justify-between gap-3">
          <span>
            Demo: Änderungen leben im Browser. Vorschau rendert ungeänderten Code.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Wirkt auf {tenants.length} Shops in Produktion
          </span>
        </footer>
      </section>
    </div>
  );
};
