import Link from "next/link";
import { CodeWorkspace } from "@/app/dashboard/_components/CodeWorkspace";
import { tenants } from "@/data/tenants";

export default function CodePage() {
  return (
    <div className="px-5 lg:px-10 py-8">
      <nav className="text-xs text-slate-500 mb-6">
        <Link href="/dashboard" className="hover:text-slate-700">
          Übersicht
        </Link>
        <span className="mx-1.5 opacity-50">/</span>
        <span className="text-slate-700">Code Editor</span>
      </nav>

      <header className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <div className="text-[11px] uppercase tracking-[0.2em] text-emerald-700 font-semibold">
            Shared Frontend
          </div>
          <h1 className="font-display text-3xl md:text-4xl tracking-tight mt-1.5">
            Geteilter Template-Code
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-2xl leading-relaxed">
            Dieselbe Komponentenbibliothek rendert jeden Shop. Bearbeite Quellcode hier — die
            Änderung gilt für{" "}
            <span className="font-medium text-slate-800">
              {tenants.map((t) => t.name).join(" und ")}
            </span>{" "}
            gleichzeitig.
          </p>
        </div>
        <div className="text-xs text-slate-500 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          Lokal gespeichert — In Produktion: Auto-Rebuild & Deploy
        </div>
      </header>

      <CodeWorkspace />
    </div>
  );
}
