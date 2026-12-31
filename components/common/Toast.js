"use client";

import { useEffect } from "react";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const Icon =
    toast.type === "error"
      ? AlertCircle
      : toast.type === "info"
      ? Info
      : CheckCircle2;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[120] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-fomi-ink text-fomi-canvas text-[12.5px] font-medium shadow-modal animate-fade-slide max-w-[92vw]"
    >
      <Icon className="w-4 h-4 text-fomi-accent shrink-0" />
      <span className="truncate">{toast.message}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-1 opacity-70 hover:opacity-100 transition-opacity"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
