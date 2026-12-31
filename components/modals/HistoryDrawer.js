"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import Modal from "@/components/common/Modal";

export default function HistoryDrawer({ open, onClose, items, activeId, onSelect }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Generation History"
      subtitle="Select any previous prompt to reload its settings and jump to results"
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelect(item);
                onClose();
              }}
              className={`flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all ${
                isActive
                  ? "bg-fomi-blush border-fomi-accent"
                  : "bg-fomi-card border-fomi-border hover:border-fomi-accent/60 hover:bg-fomi-blush/40"
              }`}
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                {item.type === "video" && (
                  <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-black/60 flex items-center justify-center">
                    <Play className="w-2.5 h-2.5 text-white fill-white ml-0.5" />
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[12.5px] font-bold text-fomi-ink truncate">{item.title}</p>
                  <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-md bg-fomi-blush text-fomi-ink-secondary shrink-0">
                    {item.aspectRatio}
                  </span>
                </div>
                <p className="text-[11px] text-fomi-ink-muted line-clamp-2 mt-0.5 leading-snug">
                  {item.prompt}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
