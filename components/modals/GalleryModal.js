"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search, Heart, Play, Download } from "lucide-react";
import Modal from "@/components/common/Modal";

export default function GalleryModal({
  open,
  onClose,
  generations,
  onPreview,
  onToggleLike,
  onDownload,
}) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const flatItems = useMemo(() => {
    return generations.flatMap((batch) =>
      batch.items.map((item) => ({ item, batch }))
    );
  }, [generations]);

  const filtered = useMemo(() => {
    return flatItems.filter(({ item, batch }) => {
      if (filter === "images" && item.type !== "image") return false;
      if (filter === "videos" && item.type !== "video") return false;
      if (filter === "favorites" && !item.liked) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          (item.prompt || "").toLowerCase().includes(q) ||
          (batch.prompt || "").toLowerCase().includes(q) ||
          (batch.modelName || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [flatItems, filter, query]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Gallery"
      subtitle={`${filtered.length} generated images & videos in your workspace`}
      maxWidth="max-w-5xl"
    >
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-1.5 flex-wrap">
          {[
            { id: "all", label: "All" },
            { id: "images", label: "Images" },
            { id: "videos", label: "Videos" },
            { id: "favorites", label: "Favorites" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors ${
                filter === tab.id
                  ? "bg-fomi-accent text-white"
                  : "bg-fomi-blush text-fomi-ink-secondary hover:text-fomi-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-fomi-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts or models..."
            aria-label="Search gallery"
            className="w-full pl-8 pr-3 py-1.5 rounded-full bg-fomi-card border border-fomi-border text-[12px] text-fomi-ink placeholder:text-fomi-ink-muted focus:outline-none focus:border-fomi-accent"
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="py-14 text-center rounded-2xl bg-fomi-blush/50">
          <p className="text-[13px] font-semibold text-fomi-ink">No matching creations found</p>
          <p className="text-[12px] text-fomi-ink-muted mt-1">Try switching filters or clearing your search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {filtered.map(({ item, batch }) => (
            <div
              key={item.id}
              onClick={() => {
                onClose();
                onPreview(item, batch);
              }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-fomi-blush cursor-pointer shadow-sm hover:shadow-md transition-all"
            >
              <Image
                src={item.type === "video" ? item.posterUrl : item.imageUrl}
                alt={item.prompt || batch.prompt}
                fill
                sizes="(max-width: 640px) 45vw, 22vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {item.type === "video" && (
                <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/55 text-white text-[10px] font-semibold">
                  <Play className="w-2.5 h-2.5 fill-white" />
                  {item.duration || "0:05"}
                </span>
              )}
              <div
                className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onToggleLike(batch.id, item.id)}
                  aria-label="Toggle favorite"
                  className={`w-7 h-7 rounded-full inline-flex items-center justify-center backdrop-blur-md ${
                    item.liked ? "bg-[#e09f87] text-white" : "bg-black/50 text-white"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${item.liked ? "fill-white" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={() => onDownload(item)}
                  aria-label="Download"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-black/50 text-white backdrop-blur-md"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10.5px] text-white/95 line-clamp-2 leading-snug">
                  {item.prompt || batch.prompt}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
