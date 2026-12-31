"use client";

import Image from "next/image";
import {
  Heart,
  Download,
  Maximize2,
  Play,
  Copy,
  Sparkles,
  Loader2,
} from "lucide-react";

function MediaTile({
  item,
  batch,
  onPreview,
  onToggleLike,
  onDownload,
  onUsePrompt,
}) {
  const isVideo = item.type === "video";
  const src = isVideo ? item.posterUrl || item.videoUrl : item.imageUrl;

  return (
    <article
      className="group relative w-full aspect-[3/4] rounded-[14px] overflow-hidden bg-fomi-blush shadow-sm transition-all duration-300 hover:shadow-lg cursor-pointer"
      onClick={() => onPreview(item, batch)}
    >
      {isVideo ? (
        <video
          src={item.videoUrl}
          poster={item.posterUrl}
          muted
          loop
          playsInline
          onMouseEnter={(e) => {
            e.currentTarget.play().catch(() => {});
          }}
          onMouseLeave={(e) => {
            e.currentTarget.pause();
            e.currentTarget.currentTime = 0;
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <Image
          src={src}
          alt={item.prompt || batch.prompt}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 220px"
          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
        />
      )}

      {/* Video Badge */}
      {isVideo && (
        <div className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-white text-[10px] font-semibold">
          <Play className="w-2.5 h-2.5 fill-white" />
          <span>{item.duration || "0:05"}</span>
        </div>
      )}

      {/* Hover Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-250 pointer-events-none" />

      {/* Top-Right Quick Actions on Hover */}
      <div
        className="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onToggleLike(batch.id, item.id)}
          aria-label={item.liked ? "Remove from favorites" : "Add to favorites"}
          className={`w-7 h-7 rounded-full inline-flex items-center justify-center backdrop-blur-md transition-all ${
            item.liked
              ? "bg-[#e09f87] text-white"
              : "bg-black/45 text-white hover:bg-black/70"
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${item.liked ? "fill-white" : ""}`} />
        </button>

        <button
          type="button"
          onClick={() => onDownload(item)}
          aria-label="Download media"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-black/45 text-white backdrop-blur-md hover:bg-black/70 transition-colors"
        >
          <Download className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Bottom Hover Action Bar */}
      <div
        className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onUsePrompt(batch)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 text-[#1a1614] text-[10.5px] font-semibold hover:bg-white transition-colors shadow-sm"
        >
          <Copy className="w-2.5 h-2.5" />
          Reuse
        </button>
        <button
          type="button"
          onClick={() => onPreview(item, batch)}
          aria-label="Preview full size"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-white/90 text-[#1a1614] hover:bg-white transition-colors shadow-sm"
        >
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>
    </article>
  );
}

export default function ImageGallery({
  generations,
  isGenerating,
  pendingPrompt,
  pendingCount,
  pendingModel,
  highlightedId,
  onPreview,
  onToggleLike,
  onDownload,
  onUsePrompt,
}) {
  return (
    <section
      aria-label="Generated image gallery"
      className="flex-1 min-w-0 flex flex-col gap-5 sm:gap-6 pb-10"
    >
      {/* Loading Skeleton Row while POST /api/generations resolves */}
      {isGenerating && (
        <div className="flex flex-col xl:flex-row gap-3.5 animate-fade-slide">
          <div className="xl:w-[238px] 2xl:w-[258px] shrink-0 bg-fomi-blush rounded-[18px] p-4 flex flex-col justify-between min-h-[150px]">
            <p className="text-[11.5px] leading-[1.48] text-fomi-ink-secondary line-clamp-5">
              {pendingPrompt}
            </p>
            <div className="flex items-center justify-between mt-3">
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-fomi-accent">
                <Loader2 className="w-3 h-3 animate-spin" />
                Rendering…
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-fomi-card text-[11px] font-medium text-fomi-ink shadow-pill">
                {pendingModel}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {Array.from({ length: Math.min(pendingCount || 4, 4) }).map((_, idx) => (
              <div
                key={`skel-${idx}`}
                className="w-full aspect-[3/4] rounded-[14px] skeleton-shimmer flex items-center justify-center"
              >
                <Sparkles className="w-5 h-5 text-fomi-accent/60 animate-pulse" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Generation Rows */}
      {generations.map((batch) => {
        const isHighlighted = highlightedId === batch.id;
        return (
          <div
            key={batch.id}
            id={`batch-${batch.id}`}
            className={`flex flex-col xl:flex-row gap-3 sm:gap-3.5 rounded-[22px] transition-all duration-300 animate-fade-slide ${
              isHighlighted
                ? "ring-2 ring-fomi-accent ring-offset-4 ring-offset-fomi-canvas"
                : ""
            }`}
          >
            {/* Left Blush Prompt Card matching reference screenshot */}
            <div className="xl:w-[238px] 2xl:w-[258px] shrink-0 bg-fomi-blush rounded-[18px] p-4 flex flex-col justify-between transition-colors duration-300 self-stretch xl:self-start xl:min-h-[250px]">
              <p className="text-[11.5px] leading-[1.45] text-fomi-ink-secondary font-normal">
                {batch.prompt}
              </p>

              <div className="flex items-end justify-between gap-2 mt-4">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {batch.type === "video" && (
                    <span className="text-[9.5px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded-md bg-fomi-accent/20 text-fomi-ink">
                      Video
                    </span>
                  )}
                  {batch.style && batch.style !== "Natural" && (
                    <span className="text-[9.5px] font-medium px-1.5 py-0.5 rounded-md bg-fomi-card/60 text-fomi-ink-muted">
                      {batch.style}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onUsePrompt(batch)}
                  title={`Click to reuse prompt with ${batch.modelName || batch.model}`}
                  className="px-2.5 py-1 rounded-[8px] bg-fomi-card text-[11px] font-medium text-fomi-ink shadow-pill hover:bg-fomi-blush-hover transition-colors shrink-0"
                >
                  {batch.model}
                </button>
              </div>
            </div>

            {/* Right 4-Column Portrait Grid */}
            <div
              className={`flex-1 min-w-0 grid gap-3 ${
                batch.items.length === 1
                  ? "grid-cols-1 max-w-[340px]"
                  : batch.items.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 sm:grid-cols-4"
              }`}
            >
              {batch.items.map((item) => (
                <MediaTile
                  key={item.id}
                  item={item}
                  batch={batch}
                  onPreview={onPreview}
                  onToggleLike={onToggleLike}
                  onDownload={onDownload}
                  onUsePrompt={onUsePrompt}
                />
              ))}
            </div>
          </div>
        );
      })}

      {generations.length === 0 && !isGenerating && (
        <div className="w-full py-16 rounded-3xl bg-fomi-blush/60 border border-dashed border-fomi-border text-center px-6">
          <Sparkles className="w-8 h-8 text-fomi-accent mx-auto mb-3" />
          <h3 className="text-[16px] font-bold text-fomi-ink">No generations yet</h3>
          <p className="text-[12.5px] text-fomi-ink-muted mt-1 max-w-md mx-auto">
            Describe your imagination in the prompt box on the left and click Generate to create your first batch.
          </p>
        </div>
      )}
    </section>
  );
}
