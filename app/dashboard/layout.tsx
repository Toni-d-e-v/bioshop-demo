import Link from "next/link";
import { Sidebar } from "./_components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#fafaf7] text-slate-900 flex">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200/80">
          <div className="h-14 px-5 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                href="/dashboard"
                className="font-display text-base font-semibold tracking-tight"
              >
                bioshop<span className="text-emerald-700">.dash</span>
              </Link>
              <span className="hidden sm:inline-block text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Multi-Tenant Studio
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="hidden md:inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Demo · localStorage
              </span>
              <span className="hidden lg:inline">⌘K · Schnellsuche</span>
            </div>
          </div>
        </header>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
