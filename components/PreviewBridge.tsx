"use client";

import { useEffect } from "react";
import { useTenant } from "./TenantProvider";

/**
 * Mounted inside the tenant tree when the page runs in preview mode
 * (i.e. when ?preview=1 is set or the page is rendered inside the dashboard).
 *
 * Theme propagation itself happens in TenantProvider — this component is the
 * place to add small preview-only UX tweaks (e.g. hide noisy toasts, listen
 * for navigation requests from the parent).
 */
export const PreviewBridge = () => {
  const { tenant } = useTenant();

  useEffect(() => {
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage(
          { type: "bioshop:preview-ready", tenant: tenant.slug },
          "*",
        );
      } catch {
        /* ignore */
      }
    }
    const onMessage = (e: MessageEvent) => {
      const data = e.data as { type?: string; href?: string } | undefined;
      if (!data) return;
      if (data.type === "bioshop:navigate" && typeof data.href === "string") {
        window.location.assign(data.href);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [tenant.slug]);

  return null;
};
