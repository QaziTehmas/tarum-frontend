"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowUpRight } from "lucide-react";
import AppHeader from "@/components/layout/AppHeader";
import HistoryStrip from "@/components/gallery/HistoryStrip";
import GenerationSidebar from "@/components/generation/GenerationSidebar";
import ImageGallery from "@/components/gallery/ImageGallery";
import ImagePreview from "@/components/gallery/ImagePreview";
import GalleryModal from "@/components/modals/GalleryModal";
import ToolsModal from "@/components/modals/ToolsModal";
import ProjectsModal from "@/components/modals/ProjectsModal";
import SupportModal from "@/components/modals/SupportModal";
import HistoryDrawer from "@/components/modals/HistoryDrawer";
import Modal from "@/components/common/Modal";
import Toast from "@/components/common/Toast";
import {
  AI_MODELS,
  VIDEO_MODELS,
  HISTORY_ITEMS,
  INITIAL_GENERATIONS,
  STYLE_PRESETS,
} from "@/lib/mockData";

export default function ReferenceStudio() {
  const [activeNav, setActiveNav] = useState("home");
  const [mode, setMode] = useState("image");
  const [prompt, setPrompt] = useState("");
  const [count, setCount] = useState(4);
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [modelId, setModelId] = useState("flux-pro");
  const [styleId, setStyleId] = useState("none");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [seed, setSeed] = useState("");
  const [guidance, setGuidance] = useState(7.5);

  const [generations, setGenerations] = useState(INITIAL_GENERATIONS);
  const [historyItems, setHistoryItems] = useState(HISTORY_ITEMS);
  const [activeHistoryId, setActiveHistoryId] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const [feedFilter, setFeedFilter] = useState("all");

  const [isGenerating, setIsGenerating] = useState(false);
  const [pendingMeta, setPendingMeta] = useState(null);
  const [creditsUsed, setCreditsUsed] = useState(18);
  const totalCredits = 100;

  const [isDark, setIsDark] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Modals
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [previousNav, setPreviousNav] = useState("home");

  const [previewState, setPreviewState] = useState(null); // { item, batch }
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type, id: Date.now() });
  }, []);

  // Load saved theme preference
  useEffect(() => {
    const saved = localStorage.getItem("fomi-theme");
    const prefersDark =
      saved === "dark" ||
      (!saved && window.matchMedia?.("(prefers-color-scheme: dark)").matches);
    // Default to exact reference light theme unless user explicitly chose dark
    const useDark = saved === "dark";
    if (saved) {
      setIsDark(useDark);
      document.documentElement.classList.toggle("dark", useDark);
    } else if (prefersDark) {
      // Keep light as default on first load for exact 1-to-1 reference match
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("fomi-theme", next ? "dark" : "light");
      showToast(next ? "Dark mode enabled" : "Warm light mode enabled", "info");
      return next;
    });
  }, [showToast]);

  // Sync with dummy API on mount
  useEffect(() => {
    let active = true;
    fetch("/api/generations")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (active && payload?.success && Array.isArray(payload.data) && payload.data.length > 0) {
          setGenerations(payload.data);
        }
      })
      .catch(() => {
        // Keep initial seeded data if API fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  // Switch model defaults cleanly when switching Image <-> Video
  const handleModeChange = useCallback(
    (nextMode) => {
      setMode(nextMode);
      setActiveNav(nextMode === "video" ? "video" : "image");
      setFeedFilter(nextMode === "video" ? "video" : "all");
      const list = nextMode === "video" ? VIDEO_MODELS : AI_MODELS;
      setModelId((prev) => (list.some((m) => m.id === prev) ? prev : list[0].id));
    },
    []
  );

  // Navbar icon routing / filtering
  const handleSelectNav = useCallback(
    (navId) => {
      setActiveNav(navId);
      if (navId === "home") {
        setFeedFilter("all");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else if (navId === "image") {
        setMode("image");
        setFeedFilter("image");
        if (!AI_MODELS.some((m) => m.id === modelId)) setModelId(AI_MODELS[0].id);
        showToast("Showing image generations", "info");
      } else if (navId === "video") {
        setMode("video");
        setFeedFilter("video");
        if (!VIDEO_MODELS.some((m) => m.id === modelId)) setModelId(VIDEO_MODELS[0].id);
        showToast("Video Studio mode — hover or preview clips to play MP4", "info");
      }
    },
    [modelId, showToast]
  );

  const visibleGenerations = useMemo(() => {
    if (feedFilter === "image") return generations.filter((g) => g.type === "image");
    if (feedFilter === "video") return generations.filter((g) => g.type === "video");
    return generations;
  }, [generations, feedFilter]);

  const flatVisibleItems = useMemo(() => {
    return visibleGenerations.flatMap((batch) =>
      batch.items.map((item) => ({ item, batch }))
    );
  }, [visibleGenerations]);

  const handleGenerate = useCallback(async () => {
    const trimmed = prompt.trim();
    if (!trimmed || isGenerating) {
      if (!trimmed) showToast("Please describe what you want to create.", "error");
      return;
    }

    const models = mode === "video" ? VIDEO_MODELS : AI_MODELS;
    const selectedModel = models.find((m) => m.id === modelId) || models[0];
    const selectedStyle = STYLE_PRESETS.find((s) => s.id === styleId) || STYLE_PRESETS[0];
    const composedPrompt = `${trimmed}${selectedStyle.promptSuffix || ""}`;

    setIsGenerating(true);
    setMobileSidebarOpen(false);
    setPendingMeta({
      prompt: composedPrompt,
      count,
      model: selectedModel.name,
    });

    try {
      const response = await fetch("/api/generations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: composedPrompt,
          type: mode,
          count,
          aspectRatio,
          model: selectedModel.name,
          modelShort: selectedModel.short === "Name" ? "Model" : selectedModel.short,
          style: selectedStyle.name,
          negativePrompt,
          seed,
          guidance,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Generation failed");
      }

      const newBatch = result.data;
      setGenerations((prev) => [newBatch, ...prev]);
      setFeedFilter("all");
      setActiveNav(mode === "video" ? "video" : "home");
      setCreditsUsed((prev) => Math.min(prev + selectedModel.credits, totalCredits));

      // Push leading output to History Strip
      const firstItem = newBatch.items[0];
      if (firstItem) {
        const histEntry = {
          id: `hist-${newBatch.id}`,
          title: trimmed.split(" ").slice(0, 2).join(" "),
          type: newBatch.type,
          thumbnail: firstItem.posterUrl || firstItem.imageUrl,
          prompt: newBatch.prompt,
          model: newBatch.modelName,
          aspectRatio: newBatch.aspectRatio,
          generationId: newBatch.id,
        };
        setHistoryItems((prev) => [histEntry, ...prev]);
        setActiveHistoryId(histEntry.id);
      }

      setHighlightedId(newBatch.id);
      setTimeout(() => setHighlightedId(null), 2200);
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(
        `Generated ${newBatch.items.length} ${newBatch.type === "video" ? "video" : "image"}${
          newBatch.items.length > 1 ? "s" : ""
        } with ${selectedModel.name}`
      );
    } catch (err) {
      showToast(err.message || "Something went wrong while generating.", "error");
    } finally {
      setIsGenerating(false);
      setPendingMeta(null);
    }
  }, [
    prompt,
    isGenerating,
    mode,
    count,
    aspectRatio,
    modelId,
    styleId,
    negativePrompt,
    seed,
    guidance,
    showToast,
  ]);

  const handleEnhancePrompt = useCallback(() => {
    const base = prompt.trim();
    if (!base) return;
    const enhancement =
      "soft directional natural daylight, subtle film grain, balanced editorial composition, ultra-detailed textures, 85mm shallow depth of field";
    if (!base.toLowerCase().includes("85mm")) {
      setPrompt(`${base}, ${enhancement}`);
      showToast("Prompt enhanced with editorial lighting & lens cues", "info");
    }
  }, [prompt, showToast]);

  const handleSelectHistory = useCallback(
    (item) => {
      setActiveHistoryId(item.id);
      setPrompt(item.prompt);
      setMode(item.type === "video" ? "video" : "image");
      setFeedFilter("all");
      if (item.aspectRatio) setAspectRatio(item.aspectRatio);

      const targetId = item.generationId;
      if (targetId) {
        setHighlightedId(targetId);
        setTimeout(() => {
          const el = document.getElementById(`batch-${targetId}`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
        setTimeout(() => setHighlightedId(null), 2200);
      }
      showToast(`Loaded "${item.title}" prompt into sidebar`, "info");
    },
    [showToast]
  );

  const handleToggleLike = useCallback((batchId, itemId) => {
    setGenerations((prev) =>
      prev.map((batch) =>
        batch.id !== batchId
          ? batch
          : {
              ...batch,
              items: batch.items.map((item) =>
                item.id === itemId ? { ...item, liked: !item.liked } : item
              ),
            }
      )
    );
    setPreviewState((prev) => {
      if (!prev || prev.item.id !== itemId) return prev;
      return { ...prev, item: { ...prev.item, liked: !prev.item.liked } };
    });
  }, []);

  const handleDownload = useCallback(
    (item) => {
      const url = item.type === "video" ? item.videoUrl : item.imageUrl;
      if (!url) return;
      const link = document.createElement("a");
      link.href = url;
      link.download = `fomi-${item.id}.${item.type === "video" ? "mp4" : "jpg"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(`Downloading ${item.type === "video" ? "MP4 video" : "image"}…`);
    },
    [showToast]
  );

  const handleUsePrompt = useCallback(
    (batch) => {
      setPrompt(batch.prompt);
      setMode(batch.type === "video" ? "video" : "image");
      if (batch.aspectRatio) setAspectRatio(batch.aspectRatio);
      if (batch.seed) setSeed(String(batch.seed));
      if (batch.guidance) setGuidance(Number(batch.guidance));
      setMobileSidebarOpen(true);
      showToast("Prompt & settings loaded into sidebar", "info");
    },
    [showToast]
  );

  const handleApplyTool = useCallback(
    (tool) => {
      setMode("image");
      setPrompt(tool.samplePrompt);
      setMobileSidebarOpen(true);
      showToast(`Loaded ${tool.name} preset`, "info");
    },
    [showToast]
  );

  const handleResetDemo = useCallback(() => {
    setGenerations(INITIAL_GENERATIONS);
    setHistoryItems(HISTORY_ITEMS);
    setFeedFilter("all");
    setActiveNav("home");
    setCreditsUsed(18);
    setPrompt("");
    setActiveHistoryId(null);
    showToast("Workspace reset to default showcase", "info");
  }, [showToast]);

  // Preview navigation
  const currentPreviewIdx = previewState
    ? flatVisibleItems.findIndex((entry) => entry.item.id === previewState.item.id)
    : -1;

  const handlePrevPreview = useCallback(() => {
    if (currentPreviewIdx > 0) {
      setPreviewState(flatVisibleItems[currentPreviewIdx - 1]);
    }
  }, [currentPreviewIdx, flatVisibleItems]);

  const handleNextPreview = useCallback(() => {
    if (currentPreviewIdx >= 0 && currentPreviewIdx < flatVisibleItems.length - 1) {
      setPreviewState(flatVisibleItems[currentPreviewIdx + 1]);
    }
  }, [currentPreviewIdx, flatVisibleItems]);

  return (
    <div className="min-h-screen flex flex-col bg-fomi-canvas text-fomi-ink transition-colors duration-300">
      {/* Exact 1-to-1 Top Navbar */}
      <AppHeader
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        progress={isGenerating ? Math.min(creditsUsed + 28, 92) : creditsUsed}
        isGenerating={isGenerating}
        creditsUsed={creditsUsed}
        totalCredits={totalCredits}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onOpenGallery={() => setGalleryOpen(true)}
        onOpenSupport={() => setSupportOpen(true)}
        onOpenTools={() => {
          setPreviousNav(activeNav);
          setActiveNav("tools");
          setToolsOpen(true);
        }}
        onOpenProjects={() => {
          setPreviousNav(activeNav);
          setActiveNav("projects");
          setProjectsOpen(true);
        }}
        onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        onResetDemo={handleResetDemo}
      />

      {/* Main Content Shell (offset for fixed navbar) */}
      <main className="flex-1 w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-7 pt-[112px] md:pt-[86px] pb-8 flex flex-col gap-4 sm:gap-5">
        {/* Floating White History Strip */}
        <HistoryStrip
          items={historyItems}
          activeId={activeHistoryId}
          onSelect={handleSelectHistory}
          onViewAll={() => setHistoryOpen(true)}
        />

        {/* Workspace Two-Region Layout: Blush Sidebar + Gallery Feed */}
        <div className="flex items-start gap-4 sm:gap-5 w-full">
          <GenerationSidebar
            mode={mode}
            onModeChange={handleModeChange}
            prompt={prompt}
            onPromptChange={setPrompt}
            count={count}
            onCountChange={setCount}
            aspectRatio={aspectRatio}
            onAspectRatioChange={setAspectRatio}
            modelId={modelId}
            onModelChange={setModelId}
            styleId={styleId}
            onStyleChange={setStyleId}
            negativePrompt={negativePrompt}
            onNegativePromptChange={setNegativePrompt}
            seed={seed}
            onSeedChange={setSeed}
            guidance={guidance}
            onGuidanceChange={setGuidance}
            isGenerating={isGenerating}
            onGenerate={handleGenerate}
            onEnhancePrompt={handleEnhancePrompt}
            isMobileOpen={mobileSidebarOpen}
            onCloseMobile={() => setMobileSidebarOpen(false)}
          />

          <div className="flex-1 min-w-0 flex flex-col gap-4">
            {/* Active filter indicator only when filtered via navbar */}
            {feedFilter !== "all" && (
              <div className="flex items-center justify-between px-4 py-2 rounded-2xl bg-fomi-blush/80 border border-fomi-border animate-fade-slide">
                <p className="text-[12px] font-medium text-fomi-ink">
                  Viewing <span className="font-bold capitalize">{feedFilter}</span> generations ({visibleGenerations.length})
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFeedFilter("all");
                    setActiveNav("home");
                  }}
                  className="text-[11.5px] font-semibold text-fomi-accent hover:text-fomi-accent-hover transition-colors"
                >
                  Show All
                </button>
              </div>
            )}

            <ImageGallery
              generations={visibleGenerations}
              isGenerating={isGenerating}
              pendingPrompt={pendingMeta?.prompt}
              pendingCount={pendingMeta?.count}
              pendingModel={pendingMeta?.model}
              highlightedId={highlightedId}
              onPreview={(item, batch) => setPreviewState({ item, batch })}
              onToggleLike={handleToggleLike}
              onDownload={handleDownload}
              onUsePrompt={handleUsePrompt}
            />

            {/* Subtle Footer below the scroll fold with Bonus Creative Studio Link */}
            <footer className="mt-4 pt-5 border-t border-fomi-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11.5px] text-fomi-ink-muted">
              <p>
                Fomi by <span className="font-semibold text-fomi-ink">Tarum</span> · NSTP Islamabad · Assessment Reference Build
              </p>
              <Link
                href="/creative"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-fomi-blush text-fomi-ink font-semibold hover:bg-fomi-accent hover:text-white transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Open Creative Studio (Submission 2)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </footer>
          </div>
        </div>
      </main>

      {/* Modals & Drawers */}
      <GalleryModal
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        generations={generations}
        onPreview={(item, batch) => setPreviewState({ item, batch })}
        onToggleLike={handleToggleLike}
        onDownload={handleDownload}
      />

      <ToolsModal
        open={toolsOpen}
        onClose={() => {
          setToolsOpen(false);
          setActiveNav(previousNav);
        }}
        onApplyTool={handleApplyTool}
      />

      <ProjectsModal
        open={projectsOpen}
        onClose={() => {
          setProjectsOpen(false);
          setActiveNav(previousNav);
        }}
        generations={generations}
      />

      <SupportModal
        open={supportOpen}
        onClose={() => setSupportOpen(false)}
        onSubmitted={(msg) => showToast(msg)}
      />

      <HistoryDrawer
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        items={historyItems}
        activeId={activeHistoryId}
        onSelect={handleSelectHistory}
      />

      <Modal
        open={shortcutsOpen}
        onClose={() => setShortcutsOpen(false)}
        title="Keyboard Shortcuts"
        subtitle="Move faster inside the Fomi studio"
        maxWidth="max-w-md"
      >
        <div className="flex flex-col gap-2.5 text-[12.5px]">
          {[
            { keys: "Ctrl / ⌘ + Enter", desc: "Generate from prompt box" },
            { keys: "Esc", desc: "Close open modal or preview" },
            { keys: "← / →", desc: "Navigate images inside preview" },
          ].map((row) => (
            <div
              key={row.keys}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-fomi-card border border-fomi-border"
            >
              <span className="text-fomi-ink-secondary">{row.desc}</span>
              <kbd className="px-2 py-1 rounded-lg bg-fomi-blush text-[11px] font-bold text-fomi-ink shrink-0">
                {row.keys}
              </kbd>
            </div>
          ))}
        </div>
      </Modal>

      {/* Media Lightbox Preview */}
      <ImagePreview
        item={previewState?.item}
        batch={previewState?.batch}
        onClose={() => setPreviewState(null)}
        onPrev={handlePrevPreview}
        onNext={handleNextPreview}
        hasPrev={currentPreviewIdx > 0}
        hasNext={currentPreviewIdx >= 0 && currentPreviewIdx < flatVisibleItems.length - 1}
        onToggleLike={handleToggleLike}
        onDownload={handleDownload}
        onRemix={handleUsePrompt}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
