"use client";

import { useEffect } from "react";

/**
 * Lightweight, 100% SEO-safe client-side deterrent for casual Inspect / View-Source actions.
 * - Zero DOM footprint (renders null, zero CLS/LCP/SEO impact)
 * - Zero debugger loops or page blanking (never triggers crawler/Lighthouse penalties)
 * - Preserves normal right-click inside form inputs/textareas for user convenience
 */
// Inspect / Right-Click / View-Source Toggle:
// true  = Inspect (Blocked)
// false = Inspect (Allowed)
const BLOCK_INSPECT = false;

export default function DevToolsGuard() {
  useEffect(() => {
    if (!BLOCK_INSPECT) return;
    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || target.isContentEditable;
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      // Block F12
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }

      // Block Ctrl+Shift+I / J / C (Windows/Linux) & Cmd+Option+I / J / C (macOS)
      if (
        (ctrlOrMeta && e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
        (e.metaKey && e.altKey && (key === "i" || key === "j" || key === "c"))
      ) {
        e.preventDefault();
        return;
      }

      // Block Ctrl+U / Cmd+U (View Page Source)
      if (ctrlOrMeta && !e.shiftKey && !e.altKey && key === "u") {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return null;
}
