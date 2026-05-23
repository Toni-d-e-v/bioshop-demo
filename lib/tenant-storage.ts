import type { ThemeTokens } from "@/data/tenants";

export const themeKey = (slug: string) => `bioshop:tenant:${slug}:theme`;
export const cartKey = (slug: string) => `bioshop:tenant:${slug}:cart:v1`;
export const lastOrderKey = (slug: string) =>
  `bioshop:tenant:${slug}:last-order`;
export const codeKey = (file: string) => `bioshop:code:${file}`;

export const readJSON = <T>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const writeJSON = (key: string, value: unknown): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota */
  }
};

export const removeKey = (key: string): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
};

export const readThemeOverride = (
  slug: string,
): Partial<ThemeTokens> | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(themeKey(slug));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
};

export const resetAllDemoStorage = (): void => {
  if (typeof window === "undefined") return;
  try {
    const remove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith("bioshop:")) remove.push(k);
    }
    remove.forEach((k) => window.localStorage.removeItem(k));
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const k = window.sessionStorage.key(i);
      if (k && k.startsWith("bioshop:")) {
        window.sessionStorage.removeItem(k);
        i--;
      }
    }
  } catch {
    /* ignore */
  }
};
