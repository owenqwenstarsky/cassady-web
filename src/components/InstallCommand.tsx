import { useState } from "react";
import { Check, Copy } from "lucide-react";

import { cn } from "@/lib/utils";

interface InstallCommandProps {
  command: string;
  label: string;
  className?: string;
}

export function InstallCommand({ command, label, className }: InstallCommandProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // noop
    }
  };

  return (
    <div className={cn("group", className)}>
      <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-fg-dim)]">
        <span className="text-[var(--color-accent)]">$</span>
        <span>{label}</span>
      </div>
      <button
        onClick={copy}
        className="flex w-full items-center justify-between gap-3 border border-[var(--color-line)] bg-[var(--color-bg-soft)]/70 px-4 py-3 font-mono text-sm text-[var(--color-fg)] transition-all duration-200 hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-bg-elev)]/70"
        aria-label={`Copy ${command}`}
      >
        <span className="flex items-center gap-2 overflow-hidden">
          <span className="text-[var(--color-accent)]">▸</span>
          <span className="truncate">{command}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 text-[var(--color-fg-dim)] transition-colors group-hover:text-[var(--color-fg-muted)]">
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" />
              <span className="text-xs text-[var(--color-accent)]">copied</span>
            </>
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
        </span>
      </button>
    </div>
  );
}
