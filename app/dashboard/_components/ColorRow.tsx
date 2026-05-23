"use client";

import { useEffect, useState } from "react";
import type { ThemeTokens } from "@/data/tenants";

const LABEL: Record<keyof ThemeTokens, string> = {
  primary: "Primary",
  primaryDark: "Primary · Dark",
  primarySoft: "Primary · Soft",
  accent: "Accent",
  accentDark: "Accent · Dark",
  cream: "Cream",
  cream2: "Cream · 2",
  mint: "Mint",
  mintSoft: "Mint · Soft",
  ink: "Ink",
  muted: "Muted",
  line: "Line",
};

const VAR: Record<keyof ThemeTokens, string> = {
  primary: "--color-primary",
  primaryDark: "--color-primary-dark",
  primarySoft: "--color-primary-soft",
  accent: "--color-accent",
  accentDark: "--color-accent-dark",
  cream: "--color-cream",
  cream2: "--color-cream-2",
  mint: "--color-mint",
  mintSoft: "--color-mint-soft",
  ink: "--color-ink",
  muted: "--color-muted",
  line: "--color-line",
};

const isHex = (s: string) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s);

export const ColorRow = ({
  tokenKey,
  value,
  defaultValue,
  onChange,
  onReset,
}: {
  tokenKey: keyof ThemeTokens;
  value: string;
  defaultValue: string;
  onChange: (v: string) => void;
  onReset: () => void;
}) => {
  const [text, setText] = useState(value);
  useEffect(() => {
    setText(value);
  }, [value]);

  const dirty = value !== defaultValue;

  return (
    <div className="group flex items-center gap-2.5">
      <label className="relative shrink-0">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
          aria-label={LABEL[tokenKey]}
        />
        <span
          className="block w-9 h-9 rounded-lg ring-1 ring-slate-200 cursor-pointer"
          style={{ background: value }}
        />
      </label>
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-slate-700">
            {LABEL[tokenKey]}
          </span>
          <code className="text-[10px] text-slate-400 font-mono shrink-0">
            {VAR[tokenKey]}
          </code>
        </div>
        <div className="mt-1 flex items-center gap-1">
          <input
            value={text}
            onChange={(e) => {
              const v = e.target.value;
              setText(v);
              if (isHex(v)) onChange(v);
            }}
            onBlur={() => {
              if (!isHex(text)) setText(value);
            }}
            className="flex-1 px-2 py-1 rounded-md border border-slate-200 bg-white text-xs font-mono focus:outline-none focus:border-emerald-500 transition"
          />
          <button
            type="button"
            onClick={onReset}
            disabled={!dirty}
            title="Zurücksetzen"
            className="w-7 h-7 grid place-items-center rounded-md text-xs text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ↺
          </button>
        </div>
      </div>
    </div>
  );
};
