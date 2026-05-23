import { notFound } from "next/navigation";
import Link from "next/link";
import { getTenant } from "@/data/tenants";
import { ThemeEditor } from "@/app/dashboard/_components/ThemeEditor";

export default async function ThemePage({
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
        <Link
          href={`/dashboard/shops/${tenant.slug}`}
          className="hover:text-slate-700"
        >
          {tenant.name}
        </Link>
        <span className="mx-1.5 opacity-50">/</span>
        <span className="text-slate-700">Theme</span>
      </nav>

      <ThemeEditor tenant={tenant} />
    </div>
  );
}
