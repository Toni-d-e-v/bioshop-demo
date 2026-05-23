"use client";

import { useSearchParams } from "next/navigation";
import { PreviewBridge } from "@/components/PreviewBridge";

export const PreviewBridgeMount = () => {
  const params = useSearchParams();
  const enabled = params.get("preview") === "1";
  if (!enabled) return null;
  return <PreviewBridge />;
};
