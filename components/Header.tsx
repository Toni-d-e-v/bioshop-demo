"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "./CartProvider";
import { useTenant } from "./TenantProvider";
import { IconCart, IconUser, IconSearch, IconMenu, IconClose, IconPaw } from "./icons";

const navLinks = [
  { label: "Hunde", path: "/kategorie/hunde" },
  { label: "Katzen", path: "/kategorie/katzen" },
  { label: "Snacks", path: "/kategorie/snacks" },
  { label: "Über uns", path: "/ueber-uns" },
];

export const Header = () => {
  const pathname = usePathname();
  const { count, open } = useCart();
  const { tenant, t } = useTenant();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <div className="hidden md:block bg-primary-dark text-white/85 text-[12px]">
        <div className="mx-auto max-w-7xl px-6 h-9 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <IconPaw className="w-3.5 h-3.5" /> Bio-Tierfutter aus der Nachbarschaft — {tenant.tagline}
          </span>
          <div className="flex items-center gap-5">
            <span>Kostenloser Versand ab 50 €</span>
            <span>Schnelle Lieferung 2–4 Tage</span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 bg-primary text-white transition-[height,box-shadow] duration-300 ${
          scrolled ? "shadow-lg" : ""
        }`}
        style={{ height: scrolled ? 60 : 84 }}
      >
        <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 flex items-center gap-4">
          <Link href={t("/")} className="flex items-center gap-2.5 shrink-0 group">
            <span
              className={`relative grid place-items-center rounded-full bg-white p-1 transition-all ${
                scrolled ? "w-9 h-9" : "w-12 h-12"
              }`}
            >
              <Image
                src={tenant.logo}
                alt={tenant.name}
                width={48}
                height={48}
                className="object-contain w-full h-full rounded-full"
                priority
                unoptimized
              />
            </span>
            <span
              className={`font-display font-semibold tracking-tight transition-all leading-none flex flex-col ${
                scrolled ? "text-base" : "text-xl"
              }`}
            >
              <span className="text-accent">{tenant.shortMark}</span>
              <span className="text-[10px] uppercase tracking-[0.18em] opacity-80 font-sans font-medium">
                {tenant.tagline}
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 ml-6">
            {navLinks.map((l) => {
              const href = t(l.path);
              const active = pathname === href || pathname.startsWith(href + "/");
              return (
                <Link
                  key={l.path}
                  href={href}
                  className={`px-4 py-2 rounded-full text-[15px] transition ${
                    active
                      ? "bg-white/10 text-accent"
                      : "hover:bg-white/10"
                  }`}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1" />

          <div className="hidden md:flex items-center bg-white/10 hover:bg-white/15 transition rounded-full pl-3 pr-1 h-9 w-56">
            <IconSearch className="w-4 h-4 opacity-70" />
            <input
              placeholder="Suchen…"
              className="bg-transparent text-sm flex-1 outline-none px-2 placeholder:text-white/60"
            />
          </div>

          <button
            type="button"
            aria-label="Mein Konto"
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:bg-white/10 transition text-sm"
          >
            <IconUser className="w-5 h-5" />
            <span className="hidden xl:inline">Mein Konto</span>
          </button>

          <button
            type="button"
            onClick={open}
            aria-label={`Warenkorb (${count})`}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-primary-dark hover:bg-accent-dark transition text-sm font-medium"
          >
            <IconCart className="w-5 h-5" />
            <span className="hidden sm:inline">Warenkorb</span>
            <span
              className={`grid place-items-center min-w-[20px] h-5 rounded-full bg-primary-dark text-white text-[11px] font-bold px-1 ${
                count === 0 ? "opacity-60" : ""
              }`}
            >
              {count}
            </span>
          </button>

          <button
            type="button"
            aria-label="Menü"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-full hover:bg-white/10 transition"
          >
            {mobileOpen ? <IconClose /> : <IconMenu />}
          </button>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden bg-primary-dark border-t border-white/10">
            <div className="mx-auto max-w-7xl px-4 py-3 flex flex-col">
              {navLinks.map((l) => (
                <Link
                  key={l.path}
                  href={t(l.path)}
                  className="py-3 px-2 text-[15px] border-b border-white/10 last:border-0"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
};
