"use client";

import Link from "next/link";
import { useTenant } from "./TenantProvider";
import { IconTruck, IconShield, IconLeaf, IconCheck, IconHome } from "./icons";

export const Footer = () => {
  const { content, tenant } = useTenant();

  return (
    <footer className="bg-primary text-white/90 mt-20">
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          {[
            { icon: <IconLeaf className="w-6 h-6" />, t: "100% Bio-Qualität", s: tenant.tagline },
            { icon: <IconTruck className="w-6 h-6" />, t: "Schneller Versand", s: "Lieferung in 2–4 Tagen" },
            { icon: <IconShield className="w-6 h-6" />, t: "Sichere Bezahlung", s: "SSL-verschlüsselt" },
            { icon: <IconCheck className="w-6 h-6" />, t: "30 Tage Rückgabe", s: "Zufriedenheitsgarantie" },
          ].map((b) => (
            <div key={b.t} className="flex items-start gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-white/10 text-accent shrink-0">
                {b.icon}
              </span>
              <div>
                <div className="font-medium text-white">{b.t}</div>
                <div className="text-white/70">{b.s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {content.footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="font-display text-lg mb-4 text-accent tracking-tight">
              {col.title}
            </h4>

            {"links" in col && col.links && (
              <ul className="space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.highlight ? (
                      <Link
                        href={l.href}
                        className="inline-block px-3.5 py-1.5 rounded-full bg-accent text-primary-dark font-medium hover:bg-accent-dark transition"
                      >
                        {l.label}
                      </Link>
                    ) : (
                      <Link
                        href={l.href}
                        className="text-white/80 hover:text-accent transition"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {"text" in col && col.text && (
              <div className="text-sm text-white/80 whitespace-pre-line leading-relaxed">
                {col.text}
              </div>
            )}

            {"custom" in col && col.custom === "shipping" && (
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 bg-white/8 rounded-lg p-3">
                  <span className="px-2 py-1 rounded bg-accent text-primary-dark text-xs font-bold">DHL</span>
                  <span>Versand</span>
                </div>
                <div className="flex items-center gap-3 bg-white/8 rounded-lg p-3">
                  <IconHome className="w-5 h-5 text-accent" />
                  <span>Abholung im Geschäft</span>
                </div>
              </div>
            )}

            {"custom" in col && col.custom === "payment" && (
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  "Bankeinzug",
                  "PayPal",
                  "Visa",
                  "Mastercard",
                  "SEPA",
                  "Vorkasse",
                ].map((p) => (
                  <span
                    key={p}
                    className="bg-white/10 rounded-md px-2.5 py-2 text-center font-medium"
                  >
                    {p}
                  </span>
                ))}
                <p className="col-span-2 text-white/70 text-[11px] mt-1 leading-relaxed">
                  2 % Nachlass bei Einzug & Vorkasse
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <span>© {new Date().getFullYear()} {tenant.name} · Alle Rechte vorbehalten.</span>
          <span>Demo-Shop · Bilder & Preise sind Beispiele.</span>
        </div>
      </div>
    </footer>
  );
};
