"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable — fall back to the mailto link below.
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      onClick={copy}
      className="group inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-line-strong px-4 py-3 text-small font-medium text-fg transition-colors hover:bg-surface-2 sm:rounded-full sm:px-6"
      aria-live="polite"
    >
      <span className="min-w-0 break-all font-mono text-accent-bright">
        {email}
      </span>
      <span className="text-faint transition-colors group-hover:text-fg">
        {copied ? "✓ copied" : "copy"}
      </span>
    </button>
  );
}
