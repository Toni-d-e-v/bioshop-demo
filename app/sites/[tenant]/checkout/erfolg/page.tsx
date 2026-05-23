"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { useTenant } from "@/components/TenantProvider";
import { formatPrice } from "@/lib/format";
import { IconCheck, IconTruck, IconShield } from "@/components/icons";
import type { OrderPayload } from "@/lib/checkout";

type Stored = {
  orderId: string;
  payload: OrderPayload;
  createdAt: string;
};

const formatDate = (iso: string): string =>
  new Date(iso).toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

const deliveryEstimate = (versand: OrderPayload["versand"]): string => {
  const today = new Date();
  const days = versand === "express" ? 1 : versand === "abholung" ? 1 : 3;
  const from = new Date(today);
  from.setDate(today.getDate() + days);
  const to = new Date(today);
  to.setDate(today.getDate() + days + 2);
  const fmt = (d: Date) =>
    d.toLocaleDateString("de-DE", { day: "2-digit", month: "short" });
  return `${fmt(from)} – ${fmt(to)}`;
};

function ErfolgContent() {
  const params = useSearchParams();
  const idFromQuery = params.get("id");
  const { tenant, t } = useTenant();
  const [stored, setStored] = useState<Stored | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.sessionStorage.getItem(
        `bioshop:tenant:${tenant.slug}:last-order`,
      );
      if (raw) setStored(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, [tenant.slug]);

  const orderId = stored?.orderId ?? idFromQuery ?? "—";

  if (!stored && !idFromQuery) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h1 className="font-display text-3xl mb-3">Keine aktive Bestellung</h1>
        <p className="text-muted mb-6">
          Diese Seite ist nur direkt nach einer Bestellung zugänglich.
        </p>
        <Link
          href={t("/")}
          className="inline-flex items-center px-5 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark"
        >
          Zur Startseite
        </Link>
      </section>
    );
  }

  const payload = stored?.payload;

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-20">
      <Breadcrumb
        items={[
          { label: "Startseite", href: t("/") },
          { label: "Kasse", href: t("/checkout") },
          { label: "Bestätigung" },
        ]}
      />

      <div className="mt-8 rounded-3xl bg-gradient-to-br from-mint-soft to-cream-2 p-8 md:p-12 text-center">
        <span className="inline-grid place-items-center w-16 h-16 rounded-full bg-primary text-white mb-5">
          <IconCheck className="w-8 h-8" />
        </span>
        <h1 className="font-display text-4xl md:text-5xl tracking-tight">
          Vielen Dank für Ihre Bestellung!
        </h1>
        <p className="text-muted mt-3 max-w-xl mx-auto">
          Wir haben Ihre Bestellung erhalten und kümmern uns sofort darum. Eine
          Bestätigung haben wir an{" "}
          <span className="font-medium text-ink">
            {payload?.email ?? "Ihre E-Mail-Adresse"}
          </span>{" "}
          gesendet.
        </p>

        <div className="mt-6 inline-flex flex-wrap items-center gap-6 px-6 py-4 rounded-2xl bg-white border border-line text-left">
          <div>
            <div className="text-xs text-muted uppercase tracking-wider">
              Bestellnummer
            </div>
            <div className="font-display text-2xl tabular-nums">{orderId}</div>
          </div>
          {stored && (
            <div>
              <div className="text-xs text-muted uppercase tracking-wider">
                Bestellt am
              </div>
              <div className="font-medium">{formatDate(stored.createdAt)}</div>
            </div>
          )}
          {payload && (
            <div>
              <div className="text-xs text-muted uppercase tracking-wider">
                Voraussichtliche Lieferung
              </div>
              <div className="font-medium">
                {deliveryEstimate(payload.versand)}
              </div>
            </div>
          )}
        </div>
      </div>

      <ol className="mt-10 grid sm:grid-cols-4 gap-4">
        {[
          { t: "Bestellt", s: "Soeben", done: true },
          { t: "Zahlung", s: "In Prüfung", done: false },
          { t: "Versand", s: "Folgt", done: false },
          { t: "Geliefert", s: payload ? deliveryEstimate(payload.versand) : "—", done: false },
        ].map((step, i) => (
          <li
            key={i}
            className={`rounded-2xl p-4 border ${
              step.done
                ? "bg-primary text-white border-primary"
                : "bg-white border-line"
            }`}
          >
            <div className="text-[11px] uppercase tracking-wider opacity-80">
              Schritt {i + 1}
            </div>
            <div className="font-medium">{step.t}</div>
            <div className={`text-xs ${step.done ? "text-white/80" : "text-muted"}`}>
              {step.s}
            </div>
          </li>
        ))}
      </ol>

      {payload && (
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-white border border-line p-6">
            <h2 className="font-display text-2xl mb-4">Ihre Artikel</h2>
            <ul className="divide-y divide-line">
              {payload.items.map((it) => (
                <li
                  key={it.slug}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium leading-snug line-clamp-2">
                      {it.name}
                    </div>
                    <div className="text-xs text-muted">
                      {it.qty} × {formatPrice(it.price)}
                    </div>
                  </div>
                  <div className="text-sm font-semibold tabular-nums">
                    {formatPrice(it.qty * it.price)}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-line space-y-1.5 text-sm">
              <Row label="Zwischensumme" value={formatPrice(payload.zwischensumme)} />
              <Row
                label="Versand"
                value={
                  payload.versandkosten === 0
                    ? "Gratis"
                    : formatPrice(payload.versandkosten)
                }
              />
              {payload.rabatt > 0 && (
                <Row
                  label="Zahlart-Rabatt"
                  value={`− ${formatPrice(payload.rabatt)}`}
                  accent
                />
              )}
              <div className="pt-3 mt-3 border-t border-line flex items-baseline justify-between">
                <span className="font-medium">Gesamt</span>
                <span className="font-display text-2xl text-primary tabular-nums">
                  {formatPrice(payload.gesamt)}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Info icon={<IconTruck className="w-5 h-5" />} title="Versand an">
              <p>
                {payload.lieferadresse.vorname} {payload.lieferadresse.nachname}
                <br />
                {payload.lieferadresse.strasse} {payload.lieferadresse.hausnummer}
                <br />
                {payload.lieferadresse.plz} {payload.lieferadresse.ort}
                <br />
                {payload.lieferadresse.land}
              </p>
              <p className="text-xs text-muted mt-2 capitalize">
                Versandart: <span className="font-medium text-ink">{payload.versand}</span>
              </p>
            </Info>

            <Info icon={<IconShield className="w-5 h-5" />} title="Zahlung">
              <p className="capitalize">
                <span className="font-medium">{payload.zahlung}</span>
              </p>
              <p className="text-xs text-muted mt-2">
                Sobald der Zahlungsserver angebunden ist, wird hier der Zahlungsstatus angezeigt.
              </p>
            </Info>
          </div>
        </div>
      )}

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-primary text-white p-6 md:p-8">
        <div>
          <h3 className="font-display text-2xl">Weiter stöbern?</h3>
          <p className="text-white/80 text-sm mt-1">
            Entdecken Sie passende Snacks und Multipacks.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href={t("/kategorie/snacks")}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-accent text-primary-dark font-medium hover:bg-accent-dark transition"
          >
            Snacks ansehen
          </Link>
          <Link
            href={t("/")}
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium transition"
          >
            Zur Startseite
          </Link>
        </div>
      </div>
    </section>
  );
}

const Row = ({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) => (
  <div className="flex justify-between items-baseline">
    <span className="text-muted">{label}</span>
    <span className={`tabular-nums ${accent ? "text-primary font-medium" : ""}`}>
      {value}
    </span>
  </div>
);

const Info = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <div className="rounded-3xl bg-white border border-line p-6">
    <div className="flex items-center gap-2 mb-3 text-primary">
      {icon}
      <h3 className="font-display text-xl text-ink">{title}</h3>
    </div>
    <div className="text-sm leading-relaxed">{children}</div>
  </div>
);

export default function ErfolgPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-3xl px-6 py-20 text-center text-muted">
          Bestellung wird geladen…
        </div>
      }
    >
      <ErfolgContent />
    </Suspense>
  );
}
