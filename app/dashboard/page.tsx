import Link from "next/link";
import { tenants } from "@/data/tenants";
import { TenantCard } from "./_components/TenantCard";

export default function DashboardHome() {
  return (
    <div className="px-5 lg:px-10 py-10 max-w-6xl">
      <header className="mb-10">
        <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-700 font-semibold">
          Übersicht
        </div>
        <h1 className="font-display text-3xl md:text-4xl tracking-tight mt-2">
          Ein Template. <span className="text-slate-400">Viele Shops.</span>
        </h1>
        <p className="text-slate-600 mt-3 max-w-2xl leading-relaxed">
          Wähle einen Shop, um Farben anzupassen und die Live-Vorschau zu öffnen.
          Der geteilte Frontend-Code liegt im{" "}
          <Link
            href="/dashboard/code"
            className="text-emerald-700 underline underline-offset-4 hover:text-emerald-800"
          >
            Code Editor
          </Link>
          {" "}— jede Änderung dort wirkt auf alle Shops gleichzeitig.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {tenants.map((t) => (
          <TenantCard key={t.slug} tenant={t} />
        ))}
        <div className="rounded-3xl border-2 border-dashed border-slate-200 p-6 flex flex-col justify-center items-center text-center text-slate-400 min-h-[280px] hover:border-slate-300 transition">
          <div className="w-12 h-12 rounded-full bg-slate-100 grid place-items-center mb-3">
            <span className="text-2xl leading-none">+</span>
          </div>
          <p className="text-sm font-medium text-slate-500">Neuer Demo-Shop</p>
          <p className="text-xs mt-1 max-w-[200px]">
            In Produktion: neues Tenant-Profil provisionieren.
          </p>
        </div>
      </div>

      <section className="mt-14 grid md:grid-cols-3 gap-4">
        <Feature
          eyebrow="Theming"
          title="Live Farbeditor"
          body="12 Design-Tokens als CSS-Variablen. Header, Buttons, Cards, Sections — alles thembar."
        />
        <Feature
          eyebrow="Geteilter Code"
          title="Ein Template"
          body="Alle Shops rendern dieselbe Komponentenbibliothek. Änderungen wirken überall."
        />
        <Feature
          eyebrow="Demo-Stack"
          title="Lokale Persistenz"
          body="Theme- und Code-Änderungen leben im localStorage. Reset jederzeit möglich."
        />
      </section>
    </div>
  );
}

const Feature = ({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5">
    <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
      {eyebrow}
    </div>
    <div className="font-display text-xl mt-1">{title}</div>
    <p className="text-sm text-slate-600 mt-2 leading-relaxed">{body}</p>
  </div>
);
