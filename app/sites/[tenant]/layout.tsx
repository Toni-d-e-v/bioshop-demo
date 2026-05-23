import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Suspense } from "react";
import { CartProvider } from "@/components/CartProvider";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TenantProvider } from "@/components/TenantProvider";
import { PreviewBridgeMount } from "./PreviewBridgeMount";
import { getTenant, tenants } from "@/data/tenants";

export const generateStaticParams = () =>
  tenants.map((t) => ({ tenant: t.slug }));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tenant: string }>;
}): Promise<Metadata> {
  const { tenant: slug } = await params;
  const t = getTenant(slug);
  if (!t) return { title: "Shop nicht gefunden" };
  return {
    title: t.metaTitle,
    description: t.metaDescription,
  };
}

export default async function TenantLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ tenant: string }>;
}) {
  const { tenant: slug } = await params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <TenantProvider defaultTenant={tenant}>
      <CartProvider>
        <div className="min-h-screen flex flex-col bg-cream text-ink">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
        </div>
        <Suspense fallback={null}>
          <PreviewBridgeMount />
        </Suspense>
      </CartProvider>
    </TenantProvider>
  );
}
