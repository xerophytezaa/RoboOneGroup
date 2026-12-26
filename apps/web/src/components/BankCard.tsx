"use client";

import { useState } from "react";
import { Check, Copy, Landmark } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

export function BankCard({
  settings,
  compact = false,
}: {
  settings: SiteSettings;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(settings.bank_account_number);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
      const el = document.createElement("textarea");
      el.value = settings.bank_account_number;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div
      className={`rounded-2xl border-2 border-carbon bg-surface ${
        compact ? "p-4" : "p-6"
      } shadow-[5px_5px_0_0_#0F1419]`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-signal">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Rekening Resmi Pembayaran
            </p>
            <p className="font-display text-lg font-bold text-carbon">
              {settings.bank_name}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 border-carbon bg-canvas px-3 py-1.5 font-mono text-xs font-semibold text-carbon transition hover:bg-signal hover:border-signal hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Disalin
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Salin
            </>
          )}
        </button>
      </div>
      <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-canvas px-4 py-3">
        <p className="font-mono text-2xl font-bold tracking-wider text-carbon sm:text-3xl">
          {settings.bank_account_number}
        </p>
        <p className="mt-1 text-sm text-slate-600">
          a.n.{" "}
          <span className="font-semibold text-carbon">
            {settings.bank_account_holder}
          </span>
        </p>
      </div>
    </div>
  );
}
