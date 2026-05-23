// =============================================================================
//  Checkout / Order — Service Layer
// =============================================================================
//  This file is the seam between the UI and the payment server.
//
//  TODO: Wire to live payment server & processor:
//    1. Implement `createOrder` to POST to the order/payment intent endpoint.
//    2. The endpoint should:
//         - Validate cart server-side (re-price from DB).
//         - Create a payment intent with the chosen processor (Stripe, PayPal,
//           Adyen, Mollie …).
//         - Return { orderId, clientSecret?, redirectUrl? }.
//    3. Client either:
//         - Confirms inline (Stripe Elements) using `clientSecret`, or
//         - Redirects to `redirectUrl` (PayPal/Klarna hosted page).
//    4. The processor calls the success / webhook URL → we mark order paid.
//
//  Until then the mock below returns a fabricated order ID and resolves
//  immediately so the whole funnel is testable end-to-end.
// =============================================================================

import type { CartItem } from "@/components/CartProvider";

export type ShippingMethod = "standard" | "express" | "abholung";
export type PaymentMethod =
  | "rechnung"
  | "vorkasse"
  | "lastschrift"
  | "paypal"
  | "kreditkarte";

export type Address = {
  vorname: string;
  nachname: string;
  strasse: string;
  hausnummer: string;
  plz: string;
  ort: string;
  land: string;
};

export type OrderPayload = {
  email: string;
  telefon?: string;
  lieferadresse: Address;
  rechnungsadresseSameAsLieferadresse: boolean;
  rechnungsadresse?: Address;
  versand: ShippingMethod;
  zahlung: PaymentMethod;
  anmerkung?: string;
  items: { slug: string; name: string; qty: number; price: number }[];
  zwischensumme: number;
  versandkosten: number;
  rabatt: number;
  gesamt: number;
};

export type OrderResult =
  | {
      ok: true;
      orderId: string;
      /** Returned by hosted-flow processors (PayPal / Klarna). */
      redirectUrl?: string;
      /** Returned by Stripe / SCA flows. */
      clientSecret?: string;
    }
  | { ok: false; message: string };

const SHIPPING_COST: Record<ShippingMethod, number> = {
  standard: 4.95,
  express: 9.95,
  abholung: 0,
};

const PAYMENT_DISCOUNT: Partial<Record<PaymentMethod, number>> = {
  // 2 % Nachlass bei Einzug und Vorkasse (s. Footer-Hinweis).
  lastschrift: 0.02,
  vorkasse: 0.02,
};

const FREE_SHIPPING_THRESHOLD = 50;

export type CostBreakdown = {
  zwischensumme: number;
  versandkosten: number;
  rabatt: number;
  gesamt: number;
  versandFrei: boolean;
};

export const calcCosts = (
  items: CartItem[],
  versand: ShippingMethod,
  zahlung: PaymentMethod,
): CostBreakdown => {
  const zwischensumme = items.reduce(
    (s, i) => s + i.qty * i.product.price,
    0,
  );

  const versandFrei =
    versand === "abholung" || zwischensumme >= FREE_SHIPPING_THRESHOLD;
  const versandkosten = versandFrei ? 0 : SHIPPING_COST[versand];

  const rabattSatz = PAYMENT_DISCOUNT[zahlung] ?? 0;
  const rabatt = +(zwischensumme * rabattSatz).toFixed(2);

  const gesamt = +(zwischensumme + versandkosten - rabatt).toFixed(2);

  return { zwischensumme, versandkosten, rabatt, gesamt, versandFrei };
};

/**
 * Mock — replace with `fetch('/api/checkout', …)` once the payment server
 * is in place. The shape of `OrderResult` is designed to handle both
 * inline (Stripe-style) and redirect (PayPal-style) flows without UI
 * rewrites.
 */
export const createOrder = async (
  payload: OrderPayload,
  tenantSlug: string,
): Promise<OrderResult> => {
  // Artificial delay so the loading state is visible during the demo.
  await new Promise((r) => setTimeout(r, 700));

  if (!payload.items.length) {
    return { ok: false, message: "Der Warenkorb ist leer." };
  }
  if (!payload.email || !payload.email.includes("@")) {
    return { ok: false, message: "Bitte eine gültige E-Mail-Adresse eingeben." };
  }

  const tenantPrefix = tenantSlug.slice(0, 2).toUpperCase();
  const orderId =
    `${tenantPrefix}-` +
    Date.now().toString(36).toUpperCase().slice(-6) +
    "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase();

  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(
        `bioshop:tenant:${tenantSlug}:last-order`,
        JSON.stringify({ orderId, payload, createdAt: new Date().toISOString() }),
      );
    } catch {
      /* ignore */
    }
  }

  return { ok: true, orderId };
};

export const SHIPPING_OPTIONS: {
  id: ShippingMethod;
  title: string;
  description: string;
  eta: string;
  price: number;
}[] = [
  {
    id: "standard",
    title: "DHL Standard",
    description: "Versand klimaneutral, ab 50 € kostenlos",
    eta: "2–4 Werktage",
    price: SHIPPING_COST.standard,
  },
  {
    id: "express",
    title: "DHL Express",
    description: "Zustellung am nächsten Werktag",
    eta: "1 Werktag",
    price: SHIPPING_COST.express,
  },
  {
    id: "abholung",
    title: "Abholung im Geschäft",
    description: "BS Bio Service OHG · gratis",
    eta: "ab 24 h",
    price: SHIPPING_COST.abholung,
  },
];

export const PAYMENT_OPTIONS: {
  id: PaymentMethod;
  title: string;
  description: string;
  discount?: string;
}[] = [
  {
    id: "rechnung",
    title: "Kauf auf Rechnung",
    description: "Zahlung innerhalb 14 Tagen nach Erhalt",
  },
  {
    id: "vorkasse",
    title: "Vorkasse / Überweisung",
    description: "Versand nach Zahlungseingang",
    discount: "2 % Nachlass",
  },
  {
    id: "lastschrift",
    title: "SEPA-Lastschrift",
    description: "Bequemer Einzug vom Konto",
    discount: "2 % Nachlass",
  },
  {
    id: "paypal",
    title: "PayPal",
    description: "Sichere Zahlung über PayPal",
  },
  {
    id: "kreditkarte",
    title: "Kreditkarte",
    description: "Visa, Mastercard — SCA gemäß PSD2",
  },
];
