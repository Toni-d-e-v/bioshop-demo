import Link from "next/link";
import { notFound } from "next/navigation";
import { getTenant } from "@/data/tenants";
import { PreviewFrame } from "@/app/dashboard/_components/PreviewFrame";

export default async function ShopOverviewPage({
  params,
}: {
  params: Promise<{ tenant: string }>;
}) {
  const { tenant: slug } = await params;
  const tenant = getTenant(slug);
  if (!tenant) notFound();

  return (
    <div className="px-5 lg:px-10 py-8">
      <nav className="text-xs text-slate-500 mb-6">
        <Link href="/dashboard" className="hover:text-slate-700">
          Übersicht
        </Link>
        <span className="mx-1.5 opacity-50">/</span>
        <span className="text-slate-700">{tenant.name}</span>
      </nav>

      <header className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-700 font-semibold">
            {tenant.tagline}
          </div>
          <h1 className="font-display text-3xl md:text-4xl tracking-tight mt-1.5">
            {tenant.name}
          </h1>
          <code className="text-xs text-slate-400">/sites/{tenant.slug}</code>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/dashboard/shops/${tenant.slug}/theme`}
            className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition"
          >
            Theme bearbeiten
          </Link>
          <Link
            href={`/sites/${tenant.slug}`}
            target="_blank"
            className="inline-flex items-center px-4 py-2 rounded-full border border-slate-200 text-sm hover:border-slate-300 transition"
          >
            Im neuen Tab öffnen ↗
          </Link>
        </div>
      </header>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6">
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-4 h-10 border-b border-slate-100 flex items-center gap-2 text-xs text-slate-500 bg-slate-50">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="ml-3 font-mono">/sites/{tenant.slug}</span>
          </div>
          <PreviewFrame tenantSlug={tenant.slug} className="h-[640px] w-full" />
        </div>

        <aside className="space-y-4">
          <Card title="Farb-Tokens" hint="12 Variablen, Live-bearbeitbar">
            <div className="grid grid-cols-6 gap-1.5">
              {Object.entries(tenant.theme).map(([k, v]) => (
                <span
                  key={k}
                  title={`${k}: ${v}`}
                  className="aspect-square rounded-md ring-1 ring-slate-200"
                  style={{ background: v as string }}
                />
              ))}
            </div>
            <Link
              href={`/dashboard/shops/${tenant.slug}/theme`}
              className="inline-flex items-center text-sm text-emerald-700 hover:text-emerald-800 mt-3"
            >
              → Im Editor öffnen
            </Link>
          </Card>

          <Card title="Geteilter Code" hint="Eine Quelle für alle Shops">
            <p className="text-sm text-slate-600 leading-relaxed">
              Header, Footer, ProductCard und das gesamte Layout werden aus
              demselben Template gerendert.
            </p>
            <Link
              href="/dashboard/code"
              className="inline-flex items-center text-sm text-emerald-700 hover:text-emerald-800 mt-3"
            >
              → Code Editor öffnen
            </Link>
          </Card>

          <Card title="Routen">
            <ul className="text-sm space-y-1.5">
              {[
                ["Home", `/sites/${tenant.slug}`],
                ["Hunde", `/sites/${tenant.slug}/kategorie/hunde`],
                ["Katzen", `/sites/${tenant.slug}/kategorie/katzen`],
                ["Snacks", `/sites/${tenant.slug}/kategorie/snacks`],
                ["Über uns", `/sites/${tenant.slug}/ueber-uns`],
                ["Checkout", `/sites/${tenant.slug}/checkout`],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    target="_blank"
                    className="flex items-center justify-between text-slate-700 hover:text-emerald-700 group"
                  >
                    <span>{label}</span>
                    <code className="text-[10px] text-slate-400 group-hover:text-emerald-700 truncate ml-2">
                      {href.replace(`/sites/${tenant.slug}`, "/…") || "/"}
                    </code>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}

const Card = ({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) => (
  <section className="rounded-2xl border border-slate-200 bg-white p-5">
    <div className="flex items-baseline justify-between mb-3">
      <h2 className="font-medium text-sm">{title}</h2>
      {hint && <span className="text-[10px] text-slate-400 uppercase tracking-wider">{hint}</span>}
    </div>
    {children}
  </section>
);
