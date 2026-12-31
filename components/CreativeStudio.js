"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Sparkles,
  Image as ImageIcon,
  Video,
  History,
  Heart,
  Sliders,
  ArrowLeft,
  Search,
  Play,
  Download,
  Maximize2,
  Plus,
  Minus,
  Loader2,
  X,
  Menu,
  Wand2,
} from "lucide-react";
import FomiLogo from "@/components/common/FomiLogo";
import Toast from "@/components/common/Toast";
import {
  CREATIVE_SHOWCASE,
  AI_MODELS,
  VIDEO_MODELS,
  ASPECT_RATIOS,
} from "@/lib/mockData";

export default function CreativeStudio() {
  const [nav, setNav] = useState("create");
  const [mode, setMode] = useState("image");
  const [prompt, setPrompt] = useState("");
  const [modelId, setModelId] = useState("soul-cinema");
  const [aspectRatio, setAspectRatio] = useState("3:4");
  const [count, setCount] = useState(4);
  const [search, setSearch] = useState("");
  const [items, setItems] = useState(
    CREATIVE_SHOWCASE.map((x) => ({ ...x, liked: x.id === "cs-1" || x.id === "cs-4" }))
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [previewItem, setPreviewItem] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [credits, setCredits] = useState(500);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const models = mode === "video" ? VIDEO_MODELS : AI_MODELS;
  const activeModel = models.find((m) => m.id === modelId) || models[0];

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (nav === "image" && item.type !== "image") return false;
      if (nav === "video" && item.type !== "video") return false;
      if (nav === "favorites" && !item.liked) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.prompt.toLowerCase().includes(q) ||
          item.model.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [items, nav, search]);

  const handleGenerate = async () => {
    const clean = prompt.trim();
    if (!clean || isGenerating) {
      if (!clean) showToast("Describe a scene to generate.", "error");
      return;
    }

    setIsGenerating(true);
    try {
      const res = await fetch("/api/generations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: clean,
          type: mode,
          count,
          aspectRatio,
          model: activeModel.name,
          modelShort: activeModel.short,
          style: "Cinematic",
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || "Failed");

      const created = json.data.items.map((it, idx) => ({
        id: it.id,
        imageUrl: it.posterUrl || it.imageUrl,
        videoUrl: it.videoUrl,
        title: clean.split(" ").slice(0, 3).join(" "),
        model: activeModel.name,
        aspectRatio,
        prompt: clean,
        tags: [mode === "video" ? "Video" : "New", activeModel.tag],
        type: it.type,
        duration: it.duration,
        liked: false,
        isNew: idx === 0,
      }));

      setItems((prev) => [...created, ...prev]);
      setCredits((prev) => Math.max(prev - activeModel.credits, 0));
      setNav(mode === "video" ? "video" : "create");
      setPrompt("");
      showToast(`Created ${created.length} ${mode} output${created.length > 1 ? "s" : ""}`);
    } catch (e) {
      showToast(e.message || "Generation failed", "error");
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleLike = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, liked: !it.liked } : it)));
    setPreviewItem((prev) => (prev && prev.id === id ? { ...prev, liked: !prev.liked } : prev));
  };

  const handleDownload = (item) => {
    const url = item.type === "video" ? item.videoUrl : item.imageUrl;
    if (!url) return;
    const link = document.createElement("a");
    link.href = url;
    link.download = `fomi-studio-${item.id}.${item.type === "video" ? "mp4" : "jpg"}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Saving ${item.title}…`);
  };

  const sideLinks = [
    { id: "explore", label: "Explore", icon: Compass },
    { id: "create", label: "Create", icon: Sparkles },
    { id: "image", label: "Image", icon: ImageIcon },
    { id: "video", label: "Video", icon: Video },
    { id: "history", label: "History", icon: History },
    { id: "favorites", label: "Favorites", icon: Heart },
  ];

  const railContent = (
    <div className="h-full flex flex-col justify-between p-4 bg-[#0B0C0F] border-r border-white/[0.08]">
      <div>
        <div className="flex items-center justify-between mb-7 px-1">
          <Link href="/creative" className="flex items-center gap-2.5 text-white">
            <div className="w-8 h-8 rounded-xl bg-[#D4FF3F] text-[#09090B] flex items-center justify-center">
              <FomiLogo className="w-4 h-5" />
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-[15px] tracking-tight">Fomi Studio</p>
              <p className="text-[10px] text-zinc-500 font-medium">Creative V2</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close navigation"
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Creative studio navigation">
          {sideLinks.map((item) => {
            const Icon = item.icon;
            const active = nav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setNav(item.id);
                  if (item.id === "image") setMode("image");
                  if (item.id === "video") setMode("video");
                  setMobileNavOpen(false);
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                  active
                    ? "bg-white/[0.09] text-white"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${active ? "text-[#D4FF3F]" : "text-zinc-500"}`}
                  strokeWidth={active ? 2.3 : 1.9}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2.5 pt-4 border-t border-white/[0.08]">
        <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.06]">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="text-zinc-400">Studio Credits</span>
            <span className="text-[#D4FF3F] font-bold tabular-nums">{credits}</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#D4FF3F] transition-all duration-300"
              style={{ width: `${Math.min((credits / 500) * 100, 100)}%` }}
            />
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 text-[12px] font-medium transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#D4FF3F]" />
          Reference View (V1)
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#07080A] text-white flex font-sans selection:bg-[#D4FF3F] selection:text-[#07080A]">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:block w-[228px] shrink-0 h-screen sticky top-0">
        {railContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
          <div className="relative z-10 w-[250px] h-full">{railContent}</div>
        </div>
      )}

      {/* Main Canvas */}
      <div className="flex-1 min-w-0 flex flex-col relative pb-44">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 sm:px-7 py-3.5 bg-[#07080A]/85 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl bg-white/[0.06] text-zinc-200"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-[17px] sm:text-[19px] font-bold tracking-tight capitalize truncate">
                {nav === "create" ? "AI Creative Canvas" : nav}
              </h1>
              <p className="hidden sm:block text-[11.5px] text-zinc-500">
                High-contrast workspace · Inspired by Higgsfield, Krea, OpenArt & Magnific
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative hidden sm:block w-52 md:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search creations..."
                aria-label="Search studio creations"
                className="w-full pl-8 pr-3 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[12px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#D4FF3F]/60"
              />
            </div>

            <Link
              href="/"
              className="lg:hidden px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/[0.1] text-[11.5px] font-medium text-zinc-200 hover:text-white"
            >
              V1 View
            </Link>

            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-[#D4FF3F]/60 shrink-0">
              <Image
                src="/images/avatar-user.jpg"
                alt="Creator"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
          </div>
        </header>

        {/* Adaptive Edge-to-Edge Showcase Grid */}
        <main className="flex-1 px-4 sm:px-7 pt-6">
          {/* Quick Mode Pills */}
          <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
            <div className="flex items-center gap-2">
              {["all", "image", "video"].map((tab) => {
                const active =
                  (tab === "all" && !["image", "video"].includes(nav)) ||
                  nav === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setNav(tab === "all" ? "create" : tab);
                      if (tab !== "all") setMode(tab);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium capitalize transition-colors ${
                      active
                        ? "bg-white text-[#07080A] font-semibold"
                        : "bg-white/[0.06] text-zinc-400 hover:text-white"
                    }`}
                  >
                    {tab === "all" ? "All Outputs" : `${tab}s`}
                  </button>
                );
              })}
            </div>
            <span className="text-[11.5px] text-zinc-500 tabular-nums">
              {filteredItems.length} results
            </span>
          </div>

          {isGenerating && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
              {Array.from({ length: count }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-[3/4] rounded-2xl bg-white/[0.05] border border-white/[0.08] flex flex-col items-center justify-center gap-2 animate-pulse"
                >
                  <Loader2 className="w-6 h-6 text-[#D4FF3F] animate-spin" />
                  <span className="text-[11px] text-zinc-400">Synthesizing…</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
            {filteredItems.map((item, idx) => {
              const isVideo = item.type === "video";
              return (
                <article
                  key={item.id}
                  onClick={() => setPreviewItem(item)}
                  className={`group relative rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.07] cursor-pointer transition-all duration-300 hover:border-[#D4FF3F]/50 ${
                    idx === 0 ? "aspect-[3/4]" : "aspect-[3/4]"
                  }`}
                >
                  {isVideo && item.videoUrl ? (
                    <video
                      src={item.videoUrl}
                      poster={item.imageUrl}
                      muted
                      loop
                      playsInline
                      onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                      onMouseLeave={(e) => {
                        e.currentTarget.pause();
                        e.currentTarget.currentTime = 0;
                      }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    {isVideo && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-semibold text-white border border-white/10">
                        <Play className="w-2.5 h-2.5 fill-[#D4FF3F] text-[#D4FF3F]" />
                        {item.duration || "0:05"}
                      </span>
                    )}
                    {item.isNew && (
                      <span className="px-2 py-0.5 rounded-full bg-[#D4FF3F] text-[#07080A] text-[10px] font-bold">
                        NEW
                      </span>
                    )}
                  </div>

                  {/* Hover Action Rail (inspired by Higgsfield) */}
                  <div
                    className="absolute top-3 right-3 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-200"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => toggleLike(item.id)}
                      aria-label="Favorite"
                      className={`w-8 h-8 rounded-full inline-flex items-center justify-center backdrop-blur-md border transition-colors ${
                        item.liked
                          ? "bg-[#D4FF3F] border-[#D4FF3F] text-[#07080A]"
                          : "bg-black/55 border-white/15 text-white hover:bg-black/80"
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${item.liked ? "fill-[#07080A]" : ""}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      aria-label="Download"
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-black/55 border border-white/15 text-white backdrop-blur-md hover:bg-black/80 transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPrompt(item.prompt);
                        setMode(item.type);
                        showToast("Prompt loaded into dock", "info");
                      }}
                      aria-label="Remix prompt"
                      className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-black/55 border border-white/15 text-white backdrop-blur-md hover:bg-black/80 transition-colors"
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Bottom Meta Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-black/85 via-black/40 to-transparent">
                    <div className="flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-white truncate">
                          {item.title}
                        </p>
                        <p className="text-[10.5px] text-zinc-300 truncate">{item.model}</p>
                      </div>
                      <Maximize2 className="w-3.5 h-3.5 text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>

        {/* Floating Bottom Command Dock (Higgsfield / Krea Inspired) */}
        <div className="fixed bottom-4 inset-x-0 z-40 px-3 sm:px-6 lg:pl-[256px] pointer-events-none">
          <div className="pointer-events-auto max-w-4xl mx-auto rounded-3xl bg-[#111318]/95 backdrop-blur-2xl border border-white/[0.14] shadow-[0_24px_70px_rgba(0,0,0,0.75)] p-3 sm:p-3.5">
            <div className="flex flex-col sm:flex-row sm:items-end gap-3">
              <div className="flex-1 min-w-0">
                <textarea
                  rows={2}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
                      e.preventDefault();
                      handleGenerate();
                    }
                  }}
                  placeholder="Describe the scene you imagine..."
                  aria-label="Creative studio prompt"
                  className="w-full resize-none bg-transparent text-[13.5px] text-white placeholder:text-zinc-500 focus:outline-none px-1.5 leading-relaxed"
                />

                {/* Compact Control Pills */}
                <div className="flex items-center gap-1.5 flex-wrap mt-2">
                  {/* Mode Switch */}
                  <div className="inline-flex rounded-full bg-white/[0.06] p-0.5 border border-white/[0.08]">
                    {["image", "video"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setMode(t);
                          const list = t === "video" ? VIDEO_MODELS : AI_MODELS;
                          if (!list.some((m) => m.id === modelId)) setModelId(list[0].id);
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize transition-colors ${
                          mode === t ? "bg-white text-[#09090B]" : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  {/* Model Select */}
                  <select
                    value={activeModel.id}
                    onChange={(e) => setModelId(e.target.value)}
                    aria-label="Select AI model"
                    className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] font-medium text-zinc-200 focus:outline-none focus:border-[#D4FF3F]/60 cursor-pointer"
                  >
                    {models.map((m) => (
                      <option key={m.id} value={m.id} className="bg-[#111318] text-white">
                        {m.name}
                      </option>
                    ))}
                  </select>

                  {/* Ratio Select */}
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    aria-label="Select aspect ratio"
                    className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] font-medium text-zinc-200 focus:outline-none focus:border-[#D4FF3F]/60 cursor-pointer"
                  >
                    {ASPECT_RATIOS.map((r) => (
                      <option key={r.id} value={r.id} className="bg-[#111318] text-white">
                        {r.label}
                      </option>
                    ))}
                  </select>

                  {/* Output Count Stepper */}
                  <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-white/[0.06] border border-white/[0.08] text-[11px] text-zinc-200">
                    <button
                      type="button"
                      onClick={() => setCount((c) => Math.max(1, c - 1))}
                      aria-label="Decrease count"
                      className="hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="tabular-nums font-semibold w-5 text-center">
                      {count}/4
                    </span>
                    <button
                      type="button"
                      onClick={() => setCount((c) => Math.min(4, c + 1))}
                      aria-label="Increase count"
                      className="hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] text-[10.5px] text-zinc-400">
                    <Sliders className="w-3 h-3" />
                    {activeModel.tag}
                  </span>
                </div>
              </div>

              {/* Signature Lime Generate Button */}
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="shrink-0 inline-flex flex-col items-center justify-center rounded-2xl bg-[#D4FF3F] hover:bg-[#e1ff73] disabled:opacity-60 text-[#07080A] px-6 py-3 font-display font-bold text-[14px] leading-tight transition-all active:scale-[0.98] shadow-[0_0_24px_rgba(212,255,63,0.22)]"
              >
                <span className="flex items-center gap-1.5">
                  {isGenerating ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Sparkles className="w-4 h-4" />
                  )}
                  {isGenerating ? "Creating…" : "Generate"}
                </span>
                <span className="text-[10px] font-medium opacity-75 mt-0.5 tabular-nums">
                  {credits} credits left
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewItem(null);
          }}
        >
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-[1fr_300px] rounded-3xl overflow-hidden bg-[#111318] border border-white/10 shadow-2xl animate-modal-in">
            <div className="relative bg-black min-h-[320px] max-h-[65vh] md:max-h-[82vh] flex items-center justify-center">
              {previewItem.type === "video" && previewItem.videoUrl ? (
                <video
                  src={previewItem.videoUrl}
                  poster={previewItem.imageUrl}
                  controls
                  autoPlay
                  loop
                  className="w-full h-full max-h-[80vh] object-contain"
                />
              ) : (
                <div className="relative w-full h-full min-h-[360px] md:min-h-[520px]">
                  <Image
                    src={previewItem.imageUrl}
                    alt={previewItem.title}
                    fill
                    sizes="70vw"
                    className="object-contain"
                  />
                </div>
              )}
            </div>
            <div className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-[#D4FF3F]/15 text-[#D4FF3F] text-[11px] font-bold">
                    {previewItem.model}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    aria-label="Close preview"
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h2 className="font-display text-[18px] font-bold text-white mb-2">
                  {previewItem.title}
                </h2>
                <p className="text-[12.5px] leading-relaxed text-zinc-400">
                  {previewItem.prompt}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPrompt(previewItem.prompt);
                    setMode(previewItem.type);
                    setPreviewItem(null);
                    showToast("Loaded prompt into composer", "info");
                  }}
                  className="w-full py-2.5 rounded-full bg-[#D4FF3F] text-[#07080A] font-bold text-[12.5px]"
                >
                  Use Prompt
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => toggleLike(previewItem.id)}
                    className="py-2 rounded-full bg-white/10 text-white text-[12px] font-medium inline-flex items-center justify-center gap-1.5"
                  >
                    <Heart className={`w-3.5 h-3.5 ${previewItem.liked ? "fill-[#D4FF3F] text-[#D4FF3F]" : ""}`} />
                    {previewItem.liked ? "Saved" : "Save"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(previewItem)}
                    className="py-2 rounded-full bg-white/10 text-white text-[12px] font-medium inline-flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
