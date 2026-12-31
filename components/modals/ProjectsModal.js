"use client";

import Link from "next/link";
import Image from "next/image";
import { Folder, Heart, Sparkles, ArrowUpRight, Film } from "lucide-react";
import Modal from "@/components/common/Modal";

export default function ProjectsModal({ open, onClose, generations }) {
  const totalItems = generations.reduce((sum, g) => sum + g.items.length, 0);
  const favorites = generations.flatMap((g) =>
    g.items.filter((i) => i.liked).map((i) => ({ item: i, batch: g }))
  );
  const videos = generations.filter((g) => g.type === "video");

  const collections = [
    {
      name: "Redhead Editorial Shoot",
      count: generations[0]?.items.length || 4,
      cover: "/images/portrait-1.jpg",
      icon: Folder,
    },
    {
      name: "Saved Favorites",
      count: favorites.length,
      cover: favorites[0]?.item.posterUrl || favorites[0]?.item.imageUrl || "/images/hist-01-cinema.jpg",
      icon: Heart,
    },
    {
      name: "Motion & Video Loops",
      count: videos.reduce((sum, v) => sum + v.items.length, 0),
      cover: "/images/creative-01-stairs.jpg",
      icon: Film,
    },
  ];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Projects & Saved Assets"
      subtitle={`${totalItems} total generated assets across ${generations.length} batches`}
      maxWidth="max-w-3xl"
    >
      {/* Featured Bonus Submission 2 Banner */}
      <Link
        href="/creative"
        onClick={onClose}
        className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#0e0f12] text-white overflow-hidden mb-5 border border-white/10 hover:border-[#c8f542]/60 transition-colors"
      >
        <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#c8f542]/15 blur-2xl pointer-events-none" />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#c8f542] text-[#0e0f12] mb-2">
            <Sparkles className="w-2.5 h-2.5" />
            Bonus Submission 2
          </span>
          <h3 className="text-[16px] font-bold tracking-tight">
            Explore Fomi Creative Studio V2
          </h3>
          <p className="text-[12px] text-white/70 mt-0.5 max-w-md">
            Our original dark-mode creative workspace inspired by Higgsfield, Krea, OpenArt, and Magnific.
          </p>
        </div>
        <span className="relative z-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0e0f12] text-[12px] font-bold shrink-0 group-hover:bg-[#c8f542] transition-colors">
          Launch Studio
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </Link>

      {/* Collection Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {collections.map((col) => {
          const Icon = col.icon;
          return (
            <div
              key={col.name}
              className="rounded-2xl bg-fomi-card border border-fomi-border overflow-hidden hover:border-fomi-accent/60 transition-colors"
            >
              <div className="relative h-28 w-full">
                <Image
                  src={col.cover}
                  alt={col.name}
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <div className="flex items-center gap-1.5 text-fomi-ink font-semibold text-[12.5px]">
                  <Icon className="w-3.5 h-3.5 text-fomi-accent" />
                  <span className="truncate">{col.name}</span>
                </div>
                <p className="text-[11px] text-fomi-ink-muted mt-0.5">
                  {col.count} assets
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
