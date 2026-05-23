"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useTenant } from "@/components/TenantProvider";
import { Breadcrumb } from "@/components/Breadcrumb";
import { productImageSrc } from "@/lib/image";
import { formatPrice } from "@/lib/format";
import {
  PAYMENT_OPTIONS,
  SHIPPING_OPTIONS,
  calcCosts,
  createOrder,
  type Address,
  type PaymentMethod,
  type ShippingMethod,
} from "@/lib/checkout";
import { IconCheck, IconShield, IconTruck } from "@/components/icons";

type FormErrors = Partial<Record<string, string>>;

const emptyAddress: Address = {
  vorname: "",
  nachname: "",
  strasse: "",
  hausnummer: "",
  plz: "",
  ort: "",
  land: "Deutschland",
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, clear } = useCart();
  const { content, tenant, t } = useTenant();

  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [newsletter, setNewsletter] = useState(false);

  const [lieferadresse, setLieferadresse] = useState<Address>(emptyAddress);
  const [sameAsLieferadresse, setSameAsLieferadresse] = useState(true);
  const [rechnungsadresse, setRechnungsadresse] = useState<Address>(emptyAddress);

  const [versand, setVersand] = useState<ShippingMethod>("standard");
  const [zahlung, setZahlung] = useState<PaymentMethod>("rechnung");
  const [anmerkung, setAnmerkung] = useState("");
  const [terms, setTerms] = useState(false);

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const costs = useMemo(
    () => calcCosts(items, versand, zahlung),
    [items, versand, zahlung],
  );

  const validate = (): FormErrors => {
    const e: FormErrors = {};
    if (!email.includes("@")) e.email = "Bitte gültige E-Mail eingeben.";
    const a = lieferadresse;
    if (!a.vorname) e["liefer.vorname"] = "Pflichtfeld";
    if (!a.nachname) e["liefer.nachname"] = "Pflichtfeld";
    if (!a.strasse) e["liefer.strasse"] = "Pflichtfeld";
    if (!a.hausnummer) e["liefer.hausnummer"] = "Pflichtfeld";
    if (!/^\d{4,5}$/.test(a.plz)) e["liefer.plz"] = "PLZ ungültig";
    if (!a.ort) e["liefer.ort"] = "Pflichtfeld";
    if (!sameAsLieferadresse) {
      const r = rechnungsadresse;
      if (!r.vorname) e["rechnung.vorname"] = "Pflichtfeld";
      if (!r.nachname) e["rechnung.nachname"] = "Pflichtfeld";
      if (!r.strasse) e["rechnung.strasse"] = "Pflichtfeld";
      if (!r.hausnummer) e["rechnung.hausnummer"] = "Pflichtfeld";
      if (!/^\d{4,5}$/.test(r.plz)) e["rechnung.plz"] = "PLZ ungültig";
      if (!r.ort) e["rechnung.ort"] = "Pflichtfeld";
    }
    if (!terms) e.terms = "Bitte AGB akzeptieren.";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setServerError(null);
    const eMap = validate();
    setErrors(eMap);
    if (Object.keys(eMap).length > 0) {
      const first = document.querySelector<HTMLElement>('[data-error="true"]');
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    const res = await createOrder(
      {
        email,
        telefon: telefon || undefined,
        lieferadresse,
        rechnungsadresseSameAsLieferadresse: sameAsLieferadresse,
        rechnungsadresse: sameAsLieferadresse ? undefined : rechnungsadresse,
        versand,
        zahlung,
        anmerkung: anmerkung || undefined,
        items: items.map((i) => ({
          slug: i.product.slug,
          name: i.product.name,
          qty: i.qty,
          price: i.product.price,
        })),
        zwischensumme: costs.zwischensumme,
        versandkosten: costs.versandkosten,
        rabatt: costs.rabatt,
        gesamt: costs.gesamt,
      },
      tenant.slug,
    );
    setSubmitting(false);

    if (!res.ok) {
      setServerError(res.message);
      return;
    }

    if (res.redirectUrl) {
      window.location.href = res.redirectUrl;
      return;
    }
    clear();
    router.push(t(`/checkout/erfolg?id=${encodeURIComponent(res.orderId)}`));
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <Breadcrumb
          items={[
            { label: "Startseite", href: t("/") },
            { label: "Kasse" },
          ]}
        />
        <div className="mt-10 rounded-3xl bg-mint-soft p-12">
          <h1 className="font-display text-4xl mb-3">Ihr Warenkorb ist leer.</h1>
          <p className="text-muted mb-6">
            Stöbern Sie durch unser Sortiment — es lohnt sich.
          </p>
          <Link
            href={t("/kategorie/hunde")}
            className="inline-flex items-center px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition"
          >
            Zum Sortiment
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-16">
        <Breadcrumb
          items={[
            { label: "Startseite", href: t("/") },
            { label: "Warenkorb", href: t("/") },
            { label: "Kasse" },
          ]}
        />

        <header className="mt-6 mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Schritt 2 von 3
            </span>
            <h1 className="font-display text-4xl md:text-5xl tracking-tight mt-2">
              Kasse
            </h1>
          </div>
          <ul className="flex items-center gap-4 text-xs text-muted">
            <li className="flex items-center gap-1.5 text-primary font-medium">
              <IconShield className="w-4 h-4" /> SSL-verschlüsselt
            </li>
            <li className="flex items-center gap-1.5">
              <IconTruck className="w-4 h-4" /> Lieferung 2–4 Tage
            </li>
          </ul>
        </header>

        <form
          onSubmit={onSubmit}
          className="grid lg:grid-cols-[1fr_400px] gap-10"
          noValidate
        >
          <div className="space-y-8">
            <FormSection step="1" title="Kontaktdaten">
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="E-Mail-Adresse"
                  required
                  error={errors.email}
                  value={email}
                  onChange={setEmail}
                  type="email"
                  autoComplete="email"
                  placeholder="ihre@email.de"
                />
                <Field
                  label="Telefon (optional)"
                  value={telefon}
                  onChange={setTelefon}
                  type="tel"
                  autoComplete="tel"
                  placeholder="+49 …"
                />
              </div>
              <label className="flex items-start gap-2 text-sm text-muted mt-3">
                <input
                  type="checkbox"
                  className="mt-0.5 accent-primary"
                  checked={newsletter}
                  onChange={(e) => setNewsletter(e.target.checked)}
                />
                <span>{content.newsletterHint}</span>
              </label>
            </FormSection>

            <FormSection step="2" title="Lieferadresse">
              <AddressForm
                value={lieferadresse}
                onChange={setLieferadresse}
                prefix="liefer"
                errors={errors}
              />
              <label className="flex items-center gap-2 text-sm mt-4">
                <input
                  type="checkbox"
                  className="accent-primary"
                  checked={sameAsLieferadresse}
                  onChange={(e) => setSameAsLieferadresse(e.target.checked)}
                />
                <span>Rechnungsadresse stimmt mit Lieferadresse überein</span>
              </label>
            </FormSection>

            {!sameAsLieferadresse && (
              <FormSection step="2b" title="Rechnungsadresse">
                <AddressForm
                  value={rechnungsadresse}
                  onChange={setRechnungsadresse}
                  prefix="rechnung"
                  errors={errors}
                />
              </FormSection>
            )}

            <FormSection step="3" title="Versandart">
              <div className="space-y-2">
                {SHIPPING_OPTIONS.map((opt) => (
                  <RadioCard
                    key={opt.id}
                    name="versand"
                    value={opt.id}
                    checked={versand === opt.id}
                    onChange={() => setVersand(opt.id)}
                    title={opt.title}
                    description={opt.description}
                    aside={
                      <div className="text-right">
                        <div className="font-medium tabular-nums">
                          {opt.price === 0
                            ? "Gratis"
                            : costs.versandFrei && opt.id === "standard"
                            ? "Gratis"
                            : formatPrice(opt.price)}
                        </div>
                        <div className="text-xs text-muted">{opt.eta}</div>
                      </div>
                    }
                  />
                ))}
              </div>
            </FormSection>

            <FormSection step="4" title="Zahlungsart">
              <div className="space-y-2">
                {PAYMENT_OPTIONS.map((opt) => (
                  <RadioCard
                    key={opt.id}
                    name="zahlung"
                    value={opt.id}
                    checked={zahlung === opt.id}
                    onChange={() => setZahlung(opt.id)}
                    title={opt.title}
                    description={opt.description}
                    aside={
                      opt.discount ? (
                        <span className="px-2 py-1 rounded-full bg-accent/30 text-primary-dark text-[11px] font-semibold whitespace-nowrap">
                          {opt.discount}
                        </span>
                      ) : null
                    }
                  />
                ))}
              </div>

              <div className="mt-4 rounded-2xl bg-mint-soft px-4 py-3 text-sm text-muted flex gap-2 items-start">
                <IconShield className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <p>
                  Die eigentliche Zahlungsabwicklung ist im Demo-Shop noch nicht
                  aktiv. Sobald der Zahlungsserver angebunden ist, läuft hier
                  Stripe / PayPal / SEPA über die ausgewählte Methode.
                </p>
              </div>
            </FormSection>

            <FormSection step="5" title="Anmerkung (optional)">
              <textarea
                value={anmerkung}
                onChange={(e) => setAnmerkung(e.target.value)}
                rows={3}
                placeholder="Hinweise zur Lieferung, Wunschtermin …"
                className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm focus:outline-none focus:border-primary"
              />
            </FormSection>
          </div>

          <aside className="lg:sticky lg:top-24 self-start">
            <div className="rounded-3xl bg-white border border-line p-6 shadow-sm">
              <h3 className="font-display text-2xl mb-4">Ihre Bestellung</h3>

              <ul className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li
                    key={item.product.slug}
                    className="flex gap-3 items-start"
                  >
                    <div
                      className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0"
                      style={{ background: item.product.swatch + "22" }}
                    >
                      <Image
                        src={productImageSrc(item.product, 0)}
                        alt={item.product.name}
                        width={56}
                        height={56}
                        className="w-full h-full object-cover"
                        unoptimized
                      />
                      <span className="absolute -top-1 -right-1 grid place-items-center min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-white text-[10px] font-bold">
                        {item.qty}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium leading-snug line-clamp-2">
                        {item.product.name}
                      </div>
                      <div className="text-xs text-muted">
                        {item.product.weight}
                      </div>
                    </div>
                    <div className="text-sm font-semibold tabular-nums whitespace-nowrap">
                      {formatPrice(item.product.price * item.qty)}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-line space-y-1.5 text-sm">
                <SummaryRow
                  label="Zwischensumme"
                  value={formatPrice(costs.zwischensumme)}
                />
                <SummaryRow
                  label={versand === "abholung" ? "Abholung" : "Versand"}
                  value={
                    costs.versandkosten === 0
                      ? "Gratis"
                      : formatPrice(costs.versandkosten)
                  }
                />
                {costs.rabatt > 0 && (
                  <SummaryRow
                    label="Zahlart-Rabatt"
                    value={`− ${formatPrice(costs.rabatt)}`}
                    accent
                  />
                )}
                <div className="pt-3 border-t border-line mt-3 flex items-baseline justify-between">
                  <span className="font-medium">Gesamt</span>
                  <span className="font-display text-3xl text-primary tabular-nums">
                    {formatPrice(costs.gesamt)}
                  </span>
                </div>
                <p className="text-[11px] text-muted">inkl. 7 % MwSt.</p>
              </div>

              {!costs.versandFrei && (
                <p className="mt-3 text-xs text-muted">
                  Noch{" "}
                  <span className="font-medium text-primary">
                    {formatPrice(50 - costs.zwischensumme)}
                  </span>{" "}
                  bis zum kostenlosen Versand.
                </p>
              )}

              <label className="flex items-start gap-2 text-xs mt-5">
                <input
                  type="checkbox"
                  className="mt-0.5 accent-primary"
                  checked={terms}
                  onChange={(e) => setTerms(e.target.checked)}
                  data-error={Boolean(errors.terms)}
                />
                <span className="leading-relaxed">
                  Ich akzeptiere die{" "}
                  <Link href="#" className="text-primary underline">
                    AGB
                  </Link>{" "}
                  und die{" "}
                  <Link href="#" className="text-primary underline">
                    Datenschutzerklärung
                  </Link>
                  . Widerrufsrecht akzeptiert.
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-red-600 mt-1">{errors.terms}</p>
              )}

              {serverError && (
                <div className="mt-3 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
                  {serverError}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 w-full h-12 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Bestellung wird übermittelt…
                  </>
                ) : (
                  <>
                    <IconCheck className="w-4 h-4" />
                    Zahlungspflichtig bestellen
                  </>
                )}
              </button>

              <p className="mt-3 text-[11px] text-muted text-center leading-relaxed">
                Mit Klick wird die Bestellung verbindlich übermittelt. Die
                Zahlung erfolgt anschließend über die gewählte Methode.
              </p>
            </div>

            <Link
              href={t("/")}
              className="block text-center mt-4 text-sm text-muted hover:text-primary"
            >
              ← weiter einkaufen
            </Link>
          </aside>
        </form>
      </div>
    </section>
  );
}

const FormSection = ({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-3xl bg-white border border-line p-6 md:p-8">
    <div className="flex items-center gap-3 mb-5">
      <span className="grid place-items-center w-8 h-8 rounded-full bg-primary text-white text-sm font-semibold">
        {step}
      </span>
      <h2 className="font-display text-2xl">{title}</h2>
    </div>
    {children}
  </section>
);

const Field = ({
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  placeholder,
  autoComplete,
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
}) => (
  <label className={`block ${className ?? ""}`}>
    <span className="block text-xs font-medium text-muted mb-1.5">
      {label} {required && <span className="text-primary">*</span>}
    </span>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      data-error={Boolean(error)}
      className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm focus:outline-none transition ${
        error
          ? "border-red-400 focus:border-red-500"
          : "border-line focus:border-primary"
      }`}
    />
    {error && <span className="block text-xs text-red-600 mt-1">{error}</span>}
  </label>
);

const AddressForm = ({
  value,
  onChange,
  prefix,
  errors,
}: {
  value: Address;
  onChange: (a: Address) => void;
  prefix: string;
  errors: FormErrors;
}) => {
  const set = (key: keyof Address) => (v: string) =>
    onChange({ ...value, [key]: v });

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Vorname" required value={value.vorname} onChange={set("vorname")} error={errors[`${prefix}.vorname`]} autoComplete="given-name" />
      <Field label="Nachname" required value={value.nachname} onChange={set("nachname")} error={errors[`${prefix}.nachname`]} autoComplete="family-name" />
      <Field label="Straße" required value={value.strasse} onChange={set("strasse")} error={errors[`${prefix}.strasse`]} autoComplete="address-line1" />
      <Field label="Hausnummer" required value={value.hausnummer} onChange={set("hausnummer")} error={errors[`${prefix}.hausnummer`]} />
      <Field label="PLZ" required value={value.plz} onChange={set("plz")} error={errors[`${prefix}.plz`]} autoComplete="postal-code" />
      <Field label="Ort" required value={value.ort} onChange={set("ort")} error={errors[`${prefix}.ort`]} autoComplete="address-level2" />
      <label className="block sm:col-span-2">
        <span className="block text-xs font-medium text-muted mb-1.5">
          Land <span className="text-primary">*</span>
        </span>
        <select
          value={value.land}
          onChange={(e) => onChange({ ...value, land: e.target.value })}
          className="w-full rounded-xl border border-line bg-white px-4 py-2.5 text-sm focus:outline-none focus:border-primary"
        >
          <option>Deutschland</option>
          <option>Österreich</option>
          <option>Schweiz</option>
        </select>
      </label>
    </div>
  );
};

const RadioCard = ({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  aside,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  description: string;
  aside?: React.ReactNode;
}) => (
  <label
    className={`flex items-center gap-4 px-4 py-3 rounded-2xl border cursor-pointer transition ${
      checked
        ? "border-primary bg-mint-soft"
        : "border-line bg-white hover:border-primary/40"
    }`}
  >
    <input
      type="radio"
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="sr-only"
    />
    <span
      className={`grid place-items-center w-5 h-5 rounded-full border-2 shrink-0 ${
        checked ? "border-primary" : "border-line"
      }`}
    >
      {checked && <span className="w-2.5 h-2.5 rounded-full bg-primary" />}
    </span>
    <div className="flex-1 min-w-0">
      <div className="font-medium">{title}</div>
      <div className="text-xs text-muted">{description}</div>
    </div>
    {aside}
  </label>
);

const SummaryRow = ({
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
    <span
      className={`tabular-nums ${accent ? "text-primary font-medium" : ""}`}
    >
      {value}
    </span>
  </div>
);
