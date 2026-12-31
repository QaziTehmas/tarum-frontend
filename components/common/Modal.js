"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = "max-w-4xl",
}) {
  useEffect(() => {
    if (!open) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidth} max-h-[90vh] flex flex-col bg-fomi-canvas border border-fomi-border rounded-3xl shadow-modal overflow-hidden animate-modal-in`}
      >
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-fomi-border bg-fomi-card/70">
          <div className="min-w-0">
            <h2 className="text-[17px] sm:text-[18px] font-bold tracking-tight text-fomi-ink truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[12px] text-fomi-ink-muted mt-0.5">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-fomi-blush text-fomi-ink-secondary hover:bg-fomi-blush-hover hover:text-fomi-ink transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto fomi-scroll p-5 sm:p-6">
          {children}
        </div>
      </div>
    </div>
  );
}
