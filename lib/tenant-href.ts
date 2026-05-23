import type { TenantConfig } from "@/data/tenants";

export const tenantHref = (tenant: TenantConfig, path: string): string => {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `/sites/${tenant.slug}`;
  return `/sites/${tenant.slug}${normalized}`;
};
