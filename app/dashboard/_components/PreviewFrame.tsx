"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { ThemeTokens } from "@/data/tenants";

export type PreviewFrameHandle = {
  postTheme: (theme: ThemeTokens) => void;
  navigate: (href: string) => void;
  reload: () => void;
};

type Props = {
  tenantSlug: string;
  initialPath?: string;
  className?: string;
  style?: CSSProperties;
  onReady?: () => void;
};

export const PreviewFrame = forwardRef<PreviewFrameHandle, Props>(function PreviewFrame(
  { tenantSlug, initialPath = "/", className, style, onReady },
  ref,
) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const path = initialPath === "/" ? "" : initialPath;
  const src = `/sites/${tenantSlug}${path}${path.includes("?") ? "&" : "?"}preview=1`;

  useImperativeHandle(
    ref,
    () => ({
      postTheme: (theme) => {
        iframeRef.current?.contentWindow?.postMessage(
          { type: "bioshop:theme", theme },
          "*",
        );
      },
      navigate: (href) => {
        iframeRef.current?.contentWindow?.postMessage(
          { type: "bioshop:navigate", href },
          "*",
        );
      },
      reload: () => {
        if (!iframeRef.current) return;
        // eslint-disable-next-line no-self-assign
        iframeRef.current.src = iframeRef.current.src;
      },
    }),
    [],
  );

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const data = e.data as { type?: string; tenant?: string } | undefined;
      if (data?.type === "bioshop:preview-ready" && data.tenant === tenantSlug) {
        setReady(true);
        onReady?.();
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [tenantSlug, onReady]);

  return (
    <div
      className={className ?? "w-full h-full"}
      style={{ ...style, position: "relative" }}
    >
      {!ready && (
        <div className="absolute inset-0 grid place-items-center text-xs text-slate-400 bg-slate-50">
          <div className="flex flex-col items-center gap-2">
            <span className="w-5 h-5 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin" />
            Vorschau wird geladen…
          </div>
        </div>
      )}
      <iframe
        ref={iframeRef}
        src={src}
        className="w-full h-full border-0 bg-white"
        title={`${tenantSlug} preview`}
      />
    </div>
  );
});
