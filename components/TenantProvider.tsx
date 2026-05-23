"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { TenantConfig, ThemeTokens } from "@/data/tenants";
import { tenantHref } from "@/lib/tenant-href";
import {
  readThemeOverride,
  themeKey,
  writeJSON,
  removeKey,
} from "@/lib/tenant-storage";
import { getContent, type SiteContent } from "@/data/content";

type TenantState = {
  tenant: TenantConfig;
  theme: ThemeTokens;
  content: SiteContent;
  isPreview: boolean;
  t: (path: string) => string;
  setToken: (key: keyof ThemeTokens, value: string) => void;
  setTheme: (next: ThemeTokens) => void;
  resetTheme: () => void;
};

const TenantContext = createContext<TenantState | null>(null);

const themeToStyle = (theme: ThemeTokens): CSSProperties =>
  ({
    "--color-primary": theme.primary,
    "--color-primary-dark": theme.primaryDark,
    "--color-primary-soft": theme.primarySoft,
    "--color-accent": theme.accent,
    "--color-accent-dark": theme.accentDark,
    "--color-cream": theme.cream,
    "--color-cream-2": theme.cream2,
    "--color-mint": theme.mint,
    "--color-mint-soft": theme.mintSoft,
    "--color-ink": theme.ink,
    "--color-muted": theme.muted,
    "--color-line": theme.line,
  }) as unknown as CSSProperties;

export const TenantProvider = ({
  defaultTenant,
  isPreview = false,
  children,
}: {
  defaultTenant: TenantConfig;
  isPreview?: boolean;
  children: ReactNode;
}) => {
  const [theme, setThemeState] = useState<ThemeTokens>(defaultTenant.theme);

  useEffect(() => {
    const override = readThemeOverride(defaultTenant.slug);
    if (override) {
      setThemeState({ ...defaultTenant.theme, ...override });
    }
  }, [defaultTenant]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const data = e.data as { type?: string; theme?: ThemeTokens } | undefined;
      if (!data || data.type !== "bioshop:theme" || !data.theme) return;
      setThemeState(data.theme);
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key !== themeKey(defaultTenant.slug)) return;
      if (!e.newValue) {
        setThemeState(defaultTenant.theme);
        return;
      }
      try {
        const parsed = JSON.parse(e.newValue) as Partial<ThemeTokens>;
        setThemeState({ ...defaultTenant.theme, ...parsed });
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("message", onMessage);
    window.addEventListener("storage", onStorage);
    if (window.parent && window.parent !== window) {
      try {
        window.parent.postMessage(
          { type: "bioshop:preview-ready", tenant: defaultTenant.slug },
          "*",
        );
      } catch {
        /* ignore */
      }
    }
    return () => {
      window.removeEventListener("message", onMessage);
      window.removeEventListener("storage", onStorage);
    };
  }, [defaultTenant]);

  const setToken = useCallback(
    (key: keyof ThemeTokens, value: string) => {
      setThemeState((prev) => {
        const next = { ...prev, [key]: value };
        const diff: Partial<ThemeTokens> = {};
        (Object.keys(next) as (keyof ThemeTokens)[]).forEach((k) => {
          if (next[k] !== defaultTenant.theme[k]) diff[k] = next[k];
        });
        if (Object.keys(diff).length === 0) {
          removeKey(themeKey(defaultTenant.slug));
        } else {
          writeJSON(themeKey(defaultTenant.slug), diff);
        }
        return next;
      });
    },
    [defaultTenant],
  );

  const setTheme = useCallback(
    (next: ThemeTokens) => {
      setThemeState(next);
      const diff: Partial<ThemeTokens> = {};
      (Object.keys(next) as (keyof ThemeTokens)[]).forEach((k) => {
        if (next[k] !== defaultTenant.theme[k]) diff[k] = next[k];
      });
      if (Object.keys(diff).length === 0) {
        removeKey(themeKey(defaultTenant.slug));
      } else {
        writeJSON(themeKey(defaultTenant.slug), diff);
      }
    },
    [defaultTenant],
  );

  const resetTheme = useCallback(() => {
    setThemeState(defaultTenant.theme);
    removeKey(themeKey(defaultTenant.slug));
  }, [defaultTenant]);

  const content = useMemo(() => getContent(defaultTenant), [defaultTenant]);

  const value = useMemo<TenantState>(
    () => ({
      tenant: defaultTenant,
      theme,
      content,
      isPreview,
      t: (path: string) => tenantHref(defaultTenant, path),
      setToken,
      setTheme,
      resetTheme,
    }),
    [defaultTenant, theme, content, isPreview, setToken, setTheme, resetTheme],
  );

  return (
    <TenantContext.Provider value={value}>
      <div
        data-tenant={defaultTenant.slug}
        style={themeToStyle(theme)}
        className="contents"
      >
        {children}
      </div>
    </TenantContext.Provider>
  );
};

export const useTenant = (): TenantState => {
  const ctx = useContext(TenantContext);
  if (!ctx) throw new Error("useTenant must be used within TenantProvider");
  return ctx;
};

export const useOptionalTenant = (): TenantState | null =>
  useContext(TenantContext);

export const tenantThemeStyle = themeToStyle;
