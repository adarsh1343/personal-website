"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon, CopyIcon } from "@/components/ui/icons";
import { tick } from "@/lib/haptics";
import { cn } from "@/lib/cn";

/**
 * Copies the email address and confirms it in place, so the visitor knows it
 * worked without leaving the page. If the clipboard is unavailable, it falls
 * back to opening the mail app.
 */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      tick();
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "pressable inline-flex h-11 items-center justify-center gap-2 rounded-full bg-fill px-4 text-callout font-medium text-fg hover:bg-fill-hover",
        className,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ type: "spring", bounce: 0, duration: 0.3 }}
          className="inline-flex items-center gap-2"
        >
          {copied ? <CheckIcon className="size-4 text-[var(--focus)]" /> : <CopyIcon className="size-4" />}
          {copied ? "Copied" : "Copy email"}
        </motion.span>
      </AnimatePresence>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
