"use client";

import { useRef, type ReactNode } from "react";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

/**
 * Sends one GA4 `calculator_used` event the first time a visitor changes an input or taps a control in the calculator.
 * Only the calculator slug is sent, never the numbers entered (zero user financial data leaves the browser).
 * The interaction also marks the GA4 session as engaged, which single-page calculator visits otherwise rarely are.
 */
export function CalculatorUsageTracker({ slug, children }: { slug: string; children: ReactNode }) {
  const sent = useRef(false);

  function track() {
    if (sent.current) return;
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    if (typeof gtag !== "function") return;
    sent.current = true;
    gtag("event", "calculator_used", { calculator: slug });
  }

  return (
    <div onInputCapture={track} onChangeCapture={track} onClickCapture={track}>
      {children}
    </div>
  );
}
