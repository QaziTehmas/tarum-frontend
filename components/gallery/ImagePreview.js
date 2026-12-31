"use client";

import { useEffect } from "react";
import Image from "next/image";
import {
  X,
  Download,
  Heart,
  Copy,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
} from "lucide-react";
import { useState } from "react";

export default function ImagePreview({
  item,
  batch,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  onToggleLike,
  onDownload,
  onRemix,
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
      if (e.key === "ArrowRight" && hasNext) onNext();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!item || !batch) return null;

  const isVideo = item.type === "video";

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(batch.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Media preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Navigation Chevrons */}
      {hasPrev && (
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous item"
          className="hidden sm:inline-flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center bg-white/15 text-white hover:bg-white/25 transition-colors backdrop-blur-md"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}
      {hasNext && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Next item"
          className="hidden sm:inline-flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full items-center justify-center bg-white/15 text-white hover:bg-white/25 transition-colors backdrop-blur-md"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      <div className="relative w-full max-w-5xl max-h-[92vh] grid grid-cols-1 md:grid-cols-[1fr_320px] bg-fomi-canvas border border-fomi-border rounded-3xl overflow-hidden shadow-modal animate-modal-in">
        {/* Media Viewport */}
        <div className="relative bg-black/95 flex items-center justify-center min-h-[300px] sm:min-h-[460px] max-h-[60vh] md:max-h-[90vh] overflow-hidden">
          {isVideo ? (
            <video
              src={item.videoUrl}
              poster={item.posterUrl}
              controls
              autoPlay
              loop
              playsInline
              className="w-full h-full max-h-[60vh] md:max-h-[88vh] object-contain"
            />
          ) : (
            <div className="relative w-full h-full min-h-[340px] md:min-h-[540px]">
              <Image
                src={item.imageUrl}
                alt={item.prompt || batch.prompt}
                fill
                sizes="(max-width: 768px) 95vw, 65vw"
                className="object-contain"
                priority
              />
            </div>
          )}

          {/* Close button on mobile overlay */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="md:hidden absolute top-3 right-3 w-9 h-9 rounded-full inline-flex items-center justify-center bg-black/60 text-white backdrop-blur-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Metadata Sidebar */}
        <div className="flex flex-col justify-between p-5 bg-fomi-canvas overflow-y-auto fomi-scroll">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-fomi-blush text-[11px] font-semibold text-fomi-ink">
                <Sparkles className="w-3 h-3 text-fomi-accent" />
                {batch.modelName || batch.model}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="hidden md:inline-flex w-8 h-8 rounded-full items-center justify-center bg-fomi-blush text-fomi-ink-secondary hover:text-fomi-ink transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h3 className="text-[11px] font-bold uppercase tracking-wider text-fomi-ink-muted mb-1.5">
              Prompt
            </h3>
            <p className="text-[12.5px] leading-[1.55] text-fomi-ink-secondary bg-fomi-blush/70 rounded-2xl p-3.5">
              {batch.prompt}
            </p>

            <div className="grid grid-cols-2 gap-2.5 mt-4">
              <div className="rounded-xl bg-fomi-card border border-fomi-border/70 p-2.5">
                <p className="text-[10px] text-fomi-ink-muted">Aspect Ratio</p>
                <p className="text-[12.5px] font-semibold text-fomi-ink mt-0.5">
                  {batch.aspectRatio || "3:4"}
                </p>
              </div>
              <div className="rounded-xl bg-fomi-card border border-fomi-border/70 p-2.5">
                <p className="text-[10px] text-fomi-ink-muted">Style Preset</p>
                <p className="text-[12.5px] font-semibold text-fomi-ink mt-0.5">
                  {batch.style || "Natural"}
                </p>
              </div>
              <div className="rounded-xl bg-fomi-card border border-fomi-border/70 p-2.5">
                <p className="text-[10px] text-fomi-ink-muted">Seed</p>
                <p className="text-[12.5px] font-semibold text-fomi-ink tabular-nums mt-0.5">
                  {batch.seed || 482910}
                </p>
              </div>
              <div className="rounded-xl bg-fomi-card border border-fomi-border/70 p-2.5">
                <p className="text-[10px] text-fomi-ink-muted">Guidance</p>
                <p className="text-[12.5px] font-semibold text-fomi-ink tabular-nums mt-0.5">
                  {batch.guidance || 7.5}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-5 pt-4 border-t border-fomi-border/70">
            <button
              type="button"
              onClick={() => {
                onRemix(batch);
                onClose();
              }}
              className="w-full py-2.5 px-4 rounded-full bg-fomi-accent hover:bg-fomi-accent-hover text-white text-[12.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Remix This Prompt
            </button>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onToggleLike(batch.id, item.id)}
                className={`py-2 rounded-full text-[11.5px] font-medium inline-flex items-center justify-center gap-1 border transition-colors ${
                  item.liked
                    ? "bg-fomi-blush border-fomi-accent text-fomi-ink"
                    : "bg-fomi-card border-fomi-border text-fomi-ink-secondary hover:text-fomi-ink"
                }`}
              >
                <Heart className={`w-3.5 h-3.5 ${item.liked ? "fill-[#e09f87] text-[#e09f87]" : ""}`} />
                {item.liked ? "Saved" : "Save"}
              </button>

              <button
                type="button"
                onClick={handleCopyPrompt}
                className="py-2 rounded-full text-[11.5px] font-medium inline-flex items-center justify-center gap-1 bg-fomi-card border border-fomi-border text-fomi-ink-secondary hover:text-fomi-ink transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>

              <button
                type="button"
                onClick={() => onDownload(item)}
                className="py-2 rounded-full text-[11.5px] font-medium inline-flex items-center justify-center gap-1 bg-fomi-card border border-fomi-border text-fomi-ink-secondary hover:text-fomi-ink transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Save File
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
