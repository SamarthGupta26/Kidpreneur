"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";

interface SideDrawerProps {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function SideDrawer({ open, title, onClose, children }: SideDrawerProps) {
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Manage focus trap and restore focus on close
  useEffect(() => {
    if (open) {
      previouslyFocused.current = (document.activeElement as HTMLElement) || null;
      // Move focus into drawer
      const focusable = drawerRef.current?.querySelector<HTMLElement>("button, a, input, textarea, select, [tabindex]:not([tabindex='-1'])");
      focusable?.focus();
    } else {
      previouslyFocused.current?.focus?.();
    }
  }, [open]);

  // Simple focus trap
  function onKeyDownCapture(e: React.KeyboardEvent) {
    if (e.key !== "Tab") return;
    const focusables = drawerRef.current?.querySelectorAll<HTMLElement>("button, a, input, textarea, select, [tabindex]:not([tabindex='-1'])");
    if (!focusables || focusables.length === 0) return;
    const list = Array.from(focusables).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        last.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-glass" onClick={onClose} />
          <motion.aside
            className="absolute right-0 top-0 h-full w-full max-w-md glass p-6 rounded-none border-l border-glass-stroke"
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            ref={(n) => {
              drawerRef.current = (n as unknown as HTMLDivElement) || null;
            }}
            onKeyDownCapture={onKeyDownCapture}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-display text-xl font-semibold">{title}</h3>
              <button className="text-text-secondary hover:text-text-primary focus-ring" onClick={onClose} aria-label="Close">Close</button>
            </div>
            <div className="overflow-auto h-[calc(100%-56px)] pr-1 scrollbar-hide">
              {children}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


