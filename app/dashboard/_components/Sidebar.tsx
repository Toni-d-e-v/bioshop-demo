"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { tenants } from "@/data/tenants";
import { resetAllDemoStorage } from "@/lib/tenant-storage";

const navMain = [
  { label: "Übersicht", href: "/dashboard", match: (p: string) => p === "/dashboard" },
  { label: "Code Editor", href: "/dashboard/code", match: (p: string) => p.startsWith("/dashboard/code") },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const [confirming, setConfirming] = useState(false);
  return (
    <aside className="hidden lg:flex w-64 shrink-0 sticky top-0 h-screen flex-col bg-slate-950 text-slate-100">
      <div
        className="px-5 pt-6 pb-5"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "12px 12px",
        }}
      >
        <Link href="/" className="block">
          <div className="text-[10px] uppercase tracking-[0.22em] text-slate-400">
            Bioshop
          </div>
          <div className="font-display text-2xl tracking-tight mt-1">
            Dash<span className="text-amber-300">.</span>
          </div>
        </Link>
        <p className="mt-2 text-xs text-slate-400 leading-relaxed">
          Ein Template. Viele Shops. Live theming, geteilter Code.
        </p>
      </div>

      <nav className="px-3 mt-3 space-y-0.5">
        {navMain.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`block px-3 py-2 rounded-lg text-sm transition ${
              n.match(pathname)
                ? "bg-slate-800 text-white"
                : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
            }`}
          >
            {n.label}
          </Link>
        ))}
      </nav>

      <div className="mt-5 px-3">
        <div className="px-3 text-[10px] uppercase tracking-[0.22em] text-slate-500 mb-2">
          Shops
        </div>
        <ul className="space-y-0.5">
          {tenants.map((t) => {
            const href = `/dashboard/shops/${t.slug}`;
            const active = pathname.startsWith(href);
            return (
              <li key={t.slug}>
                <Link
                  href={href}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition ${
                    active
                      ? "bg-slate-800 text-white"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full ring-1 ring-white/20"
                    style={{
                      background: `linear-gradient(135deg, ${t.theme.primary}, ${t.theme.accent})`,
                    }}
                  />
                  <span className="truncate">{t.name}</span>
                  <span className="ml-auto text-[10px] text-slate-500">
                    /{t.slug}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex-1" />

      <div className="px-3 pb-5">
        {confirming ? (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs space-y-2">
            <p className="text-amber-200 leading-relaxed">
              Alle lokalen Theme- und Code-Änderungen werden zurückgesetzt.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  resetAllDemoStorage();
                  setConfirming(false);
                  window.location.reload();
                }}
                className="flex-1 px-2 py-1.5 rounded-md bg-amber-400 text-amber-950 font-medium hover:bg-amber-300 transition"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="px-2 py-1.5 rounded-md text-amber-200 hover:bg-amber-500/10 transition"
              >
                Abbrechen
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-400 hover:bg-slate-800/60 hover:text-white transition"
          >
            ↺ Demo zurücksetzen
          </button>
        )}
        <div className="mt-4 px-3 text-[10px] text-slate-500 leading-relaxed">
          Vercel · Next.js 16 · Tailwind v4
        </div>
      </div>
    </aside>
  );
};
