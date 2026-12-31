"use client";

import Image from "next/image";
import { Play } from "lucide-react";

export default function HistoryStrip({
  items,
  activeId,
  onSelect,
  onViewAll,
}) {
  return (
    <section
      aria-label="Generation history"
      className="relative w-full bg-fomi-card rounded-[16px] shadow-history px-3.5 sm:px-4 py-1.5 flex items-center gap-3 overflow-hidden transition-colors duration-300"
    >
      {/* Left pinned History label */}
      <button
        type="button"
        onClick={onViewAll}
        className="shrink-0 flex flex-col items-center justify-center px-1.5 sm:px-2.5 py-1 rounded-xl hover:bg-fomi-blush/60 transition-colors text-center"
      >
        <span className="text-[13px] sm:text-[14px] font-bold text-fomi-ink leading-tight tracking-tight">
          History
        </span>
        <span className="text-[10px] font-medium text-fomi-ink-muted mt-0.5 leading-tight">
          View All
        </span>
      </button>

      {/* Hairline vertical divider */}
      <div className="w-px h-10 bg-fomi-border shrink-0" aria-hidden="true" />

      {/* Scrollable thumbnail strip with generous vertical/left padding so active orange ring is NEVER clipped */}
      <div className="relative flex-1 min-w-0">
        <div
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar px-2 py-2.5 -ml-1 pr-14 scroll-smooth"
          role="list"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                onClick={() => onSelect(item)}
                title={`${item.title} — ${item.model}`}
                aria-label={`Select history item: ${item.title}`}
                aria-pressed={isActive}
                className={`group relative w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] lg:w-[62px] lg:h-[62px] shrink-0 rounded-[10px] overflow-hidden transition-all duration-200 focus-visible:outline-none ${
                  isActive
                    ? "ring-[2.5px] ring-fomi-accent ring-offset-2 ring-offset-fomi-card shadow-md"
                    : "hover:scale-[1.03] hover:shadow-md ring-1 ring-black/5 dark:ring-white/10"
                }`}
              >
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {item.type === "video" && (
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Soft right-edge fade mask matching reference screenshot */}
        <div
          className="pointer-events-none absolute top-0 right-0 bottom-0 w-16 sm:w-24 history-fade-mask"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
