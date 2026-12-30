import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

const RAW_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function measurementId() {
  const id = typeof RAW_ID === "string" ? RAW_ID.trim() : "";
  return /^G-[A-Z0-9]+$/i.test(id) ? id : "";
}

export function GoogleAnalytics() {
  const id = measurementId();
  const path = useRouterState({
    select: (state) => state.location.pathname + state.location.searchStr,
  });

  useEffect(() => {
    if (!id || document.getElementById("ga4-src")) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer?.push(arguments);
    };
    window.gtag("js", new Date());
    const script = document.createElement("script");
    script.id = "ga4-src";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  }, [id]);

  useEffect(() => {
    if (!id || typeof window.gtag !== "function") return;
    window.gtag("config", id, { page_path: path });
  }, [id, path]);

  return null;
}
