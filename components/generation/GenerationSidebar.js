"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  ChevronDown,
  Dices,
  Loader2,
  X,
  Check,
  Wand2,
} from "lucide-react";
import Dropdown from "@/components/common/Dropdown";
import {
  AI_MODELS,
  VIDEO_MODELS,
  ASPECT_RATIOS,
  IMAGE_COUNTS,
  STYLE_PRESETS,
} from "@/lib/mockData";

export default function GenerationSidebar({
  mode,
  onModeChange,
  prompt,
  onPromptChange,
  count,
  onCountChange,
  aspectRatio,
  onAspectRatioChange,
  modelId,
  onModelChange,
  styleId,
  onStyleChange,
  negativePrompt,
  onNegativePromptChange,
  seed,
  onSeedChange,
  guidance,
  onGuidanceChange,
  isGenerating,
  onGenerate,
  onEnhancePrompt,
  isMobileOpen,
  onCloseMobile,
}) {
  const [advanceOpen, setAdvanceOpen] = useState(false);
  const [stylesOpen, setStylesOpen] = useState(false);

  const models = mode === "video" ? VIDEO_MODELS : AI_MODELS;
  const activeModel = models.find((m) => m.id === modelId) || models[0];
  const activeStyle = STYLE_PRESETS.find((s) => s.id === styleId) || STYLE_PRESETS[0];

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (prompt.trim() && !isGenerating) {
        onGenerate();
      }
    }
  };

  const handleRandomSeed = () => {
    onSeedChange(String(Math.floor(Math.random() * 900000 + 100000)));
  };

  const sidebarBody = (
    <div className="w-full h-full flex flex-col gap-3 bg-fomi-blush rounded-[20px] p-3.5 transition-colors duration-300">
      {/* Mobile Drawer Header */}
      <div className="flex lg:hidden items-center justify-between pb-1">
        <span className="text-[13px] font-bold text-fomi-ink">Generation Settings</span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close settings panel"
          className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-fomi-card text-fomi-ink-secondary hover:text-fomi-ink"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mode Switcher: Image / Video pill matching reference */}
      <div
        role="tablist"
        aria-label="Generation mode"
        className="w-full bg-fomi-card rounded-full p-1 flex items-center gap-1 shadow-pill"
      >
        {["image", "video"].map((tab) => {
          const isActive = mode === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onModeChange(tab)}
              className={`flex-1 py-1.5 rounded-full text-[11.5px] font-medium capitalize transition-all duration-200 ${
                isActive
                  ? "bg-fomi-blush text-fomi-ink font-semibold shadow-sm"
                  : "text-fomi-ink-muted hover:text-fomi-ink"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Prompt Box with crisp thin dark border and embedded bottom-right Generate button */}
      <div className="relative w-full bg-fomi-card border border-fomi-prompt-border rounded-[15px] p-3 pb-14 transition-shadow duration-200 focus-within:ring-2 focus-within:ring-fomi-accent/40 focus-within:border-fomi-accent">
        <label htmlFor="fomi-prompt-input" className="sr-only">
          Describe your imagination to generate
        </label>
        <textarea
          id="fomi-prompt-input"
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={6}
          maxLength={600}
          placeholder={
            mode === "video"
              ? "Describe the scene motion you want to bring to life..."
              : "Describe you imaginations to be converted to piece of art ..."
          }
          className="w-full resize-none bg-transparent text-[12.5px] leading-[1.5] text-fomi-ink placeholder:text-fomi-ink-secondary/80 focus:outline-none fomi-scroll min-h-[126px]"
        />

        {/* Quick subtle Enhance button bottom-left when typing */}
        {prompt.trim().length > 0 && (
          <button
            type="button"
            onClick={onEnhancePrompt}
            title="Enhance prompt with photography cues"
            aria-label="Enhance prompt"
            className="absolute bottom-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium text-fomi-ink-muted hover:text-fomi-ink hover:bg-fomi-blush transition-colors"
          >
            <Wand2 className="w-3 h-3" />
            <span className="hidden sm:inline">Enhance</span>
          </button>
        )}

        {/* Terracotta Salmon Generate Pill Button inside bottom-right */}
        <button
          type="button"
          onClick={onGenerate}
          disabled={isGenerating || !prompt.trim()}
          className={`absolute bottom-2.5 right-2.5 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-medium text-white transition-all duration-200 shadow-sm ${
            isGenerating
              ? "bg-fomi-accent/90 cursor-wait"
              : !prompt.trim()
              ? "bg-fomi-accent hover:bg-fomi-accent-hover opacity-95 cursor-not-allowed"
              : "bg-fomi-accent hover:bg-fomi-accent-hover hover:shadow-md active:scale-[0.97]"
          }`}
          title={!prompt.trim() ? "Enter a prompt to generate" : "Generate (Ctrl+Enter)"}
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>Creating…</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 fill-white/90 text-white" strokeWidth={1.8} />
              <span>Generate</span>
            </>
          )}
        </button>
      </div>

      {/* Compact 3-pill Settings Row: # Images | Aspect | Model */}
      <div className="flex items-center justify-between gap-1.5">
        <Dropdown
          label="# Images"
          ariaLabel="Number of outputs"
          value={count}
          onChange={(val) => onCountChange(Number(val))}
          options={IMAGE_COUNTS.map((c) => ({
            value: c,
            label: `${c} ${mode === "video" ? "Vid" : "Img"}`,
            optionLabel: `${c} ${c === 1 ? "output" : "outputs"}`,
          }))}
          renderTrigger={() => (
            <>
              <span className="text-[10.5px] font-medium text-fomi-ink">
                {count === 4 ? "# Images" : `${count} ${mode === "video" ? "Vid" : "Img"}`}
              </span>
              <ChevronDown className="w-3 h-3 text-fomi-ink-muted shrink-0" strokeWidth={2} />
            </>
          )}
          buttonClassName="px-2 py-1.5 gap-0.5"
        />

        <Dropdown
          label={aspectRatio}
          ariaLabel="Aspect ratio"
          value={aspectRatio}
          onChange={onAspectRatioChange}
          options={ASPECT_RATIOS.map((r) => ({
            value: r.id,
            label: r.label,
            hint: `${r.desc} · ${r.width}×${r.height}`,
          }))}
          buttonClassName="px-2 py-1.5 gap-0.5"
        />

        <Dropdown
          label="Model"
          ariaLabel="AI Model"
          value={activeModel.id}
          onChange={onModelChange}
          align="right"
          className="min-w-0 flex-1"
          buttonClassName="w-full px-2 py-1.5 gap-0.5"
          options={models.map((m) => ({
            value: m.id,
            label: m.name,
            hint: `${m.tag} · ${m.speed} · ${m.credits} cr`,
          }))}
          renderTrigger={() => (
            <span className="inline-flex items-center justify-between w-full gap-0.5 min-w-0">
              <span className="truncate text-[10.5px]">
                <span className="text-fomi-ink-secondary font-normal">Model: </span>
                <span className="text-fomi-ink font-semibold">{activeModel.short}</span>
              </span>
              <ChevronDown className="w-3 h-3 text-fomi-ink-muted shrink-0" strokeWidth={2} />
            </span>
          )}
        />
      </div>

      {/* Advance Collapsible Pill Card */}
      <div className="w-full bg-fomi-card rounded-[20px] shadow-pill overflow-hidden transition-all duration-300">
        <button
          type="button"
          onClick={() => setAdvanceOpen((prev) => !prev)}
          aria-expanded={advanceOpen}
          className="w-full relative flex items-center justify-center px-4 py-2.5 text-[12.5px] font-medium text-fomi-ink hover:bg-fomi-blush/35 transition-colors"
        >
          <span>Advance</span>
          <ChevronDown
            className={`absolute right-3.5 w-3.5 h-3.5 text-fomi-ink-muted transition-transform duration-200 ${
              advanceOpen ? "rotate-180" : ""
            }`}
            strokeWidth={2}
          />
        </button>

        {advanceOpen && (
          <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-3 border-t border-fomi-border/60 animate-fade-slide">
            <div>
              <label
                htmlFor="negative-prompt"
                className="block text-[10.5px] font-semibold text-fomi-ink-secondary mb-1"
              >
                Negative Prompt
              </label>
              <input
                id="negative-prompt"
                type="text"
                value={negativePrompt}
                onChange={(e) => onNegativePromptChange(e.target.value)}
                placeholder="blurry, watermark, low contrast..."
                className="w-full rounded-xl bg-fomi-canvas border border-fomi-border px-2.5 py-1.5 text-[11.5px] text-fomi-ink placeholder:text-fomi-ink-muted focus:outline-none focus:border-fomi-accent"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="seed-input"
                  className="text-[10.5px] font-semibold text-fomi-ink-secondary"
                >
                  Seed
                </label>
                <button
                  type="button"
                  onClick={handleRandomSeed}
                  className="inline-flex items-center gap-1 text-[10px] font-medium text-fomi-accent hover:text-fomi-accent-hover transition-colors"
                >
                  <Dices className="w-3 h-3" />
                  Random
                </button>
              </div>
              <input
                id="seed-input"
                type="number"
                value={seed}
                onChange={(e) => onSeedChange(e.target.value)}
                placeholder="Auto"
                className="w-full rounded-xl bg-fomi-canvas border border-fomi-border px-2.5 py-1.5 text-[11.5px] text-fomi-ink placeholder:text-fomi-ink-muted focus:outline-none focus:border-fomi-accent"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="guidance-slider"
                  className="text-[10.5px] font-semibold text-fomi-ink-secondary"
                >
                  Guidance Scale
                </label>
                <span className="text-[10.5px] font-bold text-fomi-ink tabular-nums">
                  {Number(guidance).toFixed(1)}
                </span>
              </div>
              <input
                id="guidance-slider"
                type="range"
                min="1"
                max="15"
                step="0.5"
                value={guidance}
                onChange={(e) => onGuidanceChange(Number(e.target.value))}
                className="w-full accent-[#e09f87] cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>

      {/* Styles Collapsible Pill Card */}
      <div className="w-full bg-fomi-card rounded-[20px] shadow-pill overflow-hidden transition-all duration-300">
        <button
          type="button"
          onClick={() => setStylesOpen((prev) => !prev)}
          aria-expanded={stylesOpen}
          className="w-full relative flex items-center justify-center px-4 py-2.5 text-[12.5px] font-medium text-fomi-ink hover:bg-fomi-blush/35 transition-colors"
        >
          <span className="flex items-center gap-1.5">
            Styles
            {activeStyle.id !== "none" && (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-fomi-blush text-fomi-ink">
                {activeStyle.name}
              </span>
            )}
          </span>
          <ChevronDown
            className={`absolute right-3.5 w-3.5 h-3.5 text-fomi-ink-muted transition-transform duration-200 ${
              stylesOpen ? "rotate-180" : ""
            }`}
            strokeWidth={2}
          />
        </button>

        {stylesOpen && (
          <div className="px-3 pb-3 pt-2 border-t border-fomi-border/60 grid grid-cols-2 gap-2 animate-fade-slide">
            {STYLE_PRESETS.map((style) => {
              const isSelected = style.id === styleId;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => onStyleChange(style.id)}
                  className={`group relative flex flex-col rounded-xl overflow-hidden border text-left transition-all duration-200 ${
                    isSelected
                      ? "border-fomi-accent ring-1 ring-fomi-accent bg-fomi-blush/50"
                      : "border-fomi-border hover:border-fomi-accent/60 bg-fomi-canvas"
                  }`}
                >
                  <div className="relative w-full aspect-[16/10] overflow-hidden">
                    <Image
                      src={style.thumbnail}
                      alt={style.name}
                      fill
                      sizes="110px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {isSelected && (
                      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-fomi-accent text-white flex items-center justify-center shadow-sm">
                        <Check className="w-2.5 h-2.5" strokeWidth={3} />
                      </span>
                    )}
                  </div>
                  <div className="px-2 py-1.5">
                    <p className="text-[11px] font-semibold text-fomi-ink truncate">
                      {style.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Subtle negative space spacer at bottom matching reference blush sidebar height */}
      <div className="flex-1 min-h-[48px] hidden lg:block" />
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside
        aria-label="Generation controls"
        className="hidden lg:block w-[258px] xl:w-[272px] shrink-0 lg:sticky lg:top-[88px] lg:max-h-[calc(100vh-104px)] overflow-y-auto no-scrollbar"
      >
        {sidebarBody}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Generation controls"
        >
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-[300px] max-w-[88vw] h-full overflow-y-auto fomi-scroll bg-fomi-canvas p-3 shadow-modal animate-fade-slide">
            {sidebarBody}
          </div>
        </div>
      )}
    </>
  );
}
