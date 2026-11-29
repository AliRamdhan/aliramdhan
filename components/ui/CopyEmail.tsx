"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";

/** Copies the email to the clipboard and shows a daisyUI toast. Falls back to mailto. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <>
      <button type="button" onClick={copy} className="btn btn-ghost glass-panel rounded-full px-6">
        {copied ? <LuCheck className="size-4" aria-hidden /> : <LuCopy className="size-4" aria-hidden />}
        {copied ? "Copied" : "Copy email"}
      </button>

      <div className="toast toast-end toast-bottom z-50" role="status" aria-live="polite">
        <AnimatePresence>
          {copied ? (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="alert border-base-content/15 bg-base-content text-base-100 shadow-lg"
            >
              <LuCheck className="size-5" aria-hidden />
              <span>Email copied to clipboard</span>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
