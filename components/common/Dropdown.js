"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function Dropdown({
  label,
  value,
  options = [],
  onChange,
  align = "left",
  className = "",
  buttonClassName = "",
  renderTrigger,
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const selected = options.find((opt) => String(opt.value) === String(value));

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel || label}
        onClick={() => setOpen((prev) => !prev)}
        className={`inline-flex items-center justify-between gap-1 bg-fomi-card text-fomi-ink border border-fomi-border/80 rounded-full px-2.5 py-1.5 text-[11px] font-medium shadow-pill hover:border-fomi-accent/70 transition-all duration-200 whitespace-nowrap ${buttonClassName}`}
      >
        {renderTrigger ? (
          renderTrigger(selected, open)
        ) : (
          <>
            <span className="truncate">
              {selected ? selected.label : label}
            </span>
            <ChevronDown
              className={`w-3 h-3 text-fomi-ink-muted shrink-0 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
              strokeWidth={2}
            />
          </>
        )}
      </button>

      {open && (
        <ul
          role="listbox"
          className={`absolute z-50 mt-1.5 min-w-[140px] max-h-60 overflow-y-auto fomi-scroll rounded-2xl bg-fomi-card border border-fomi-border shadow-modal p-1.5 animate-modal-in ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {options.map((opt) => {
            const isActive = String(opt.value) === String(value);
            return (
              <li key={opt.value} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-[12px] transition-colors ${
                    isActive
                      ? "bg-fomi-blush text-fomi-ink font-semibold"
                      : "text-fomi-ink-secondary hover:bg-fomi-blush/60 hover:text-fomi-ink"
                  }`}
                >
                  <div className="flex flex-col min-w-0">
                    <span className="truncate">{opt.optionLabel || opt.label}</span>
                    {opt.hint && (
                      <span className="text-[10px] text-fomi-ink-muted font-normal truncate">
                        {opt.hint}
                      </span>
                    )}
                  </div>
                  {isActive && <Check className="w-3.5 h-3.5 text-fomi-accent shrink-0" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
