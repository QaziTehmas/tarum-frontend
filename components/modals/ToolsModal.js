"use client";

import Image from "next/image";
import { ArrowRight, Wand2 } from "lucide-react";
import Modal from "@/components/common/Modal";
import { AI_TOOLS } from "@/lib/mockData";

export default function ToolsModal({ open, onClose, onApplyTool }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="AI Creative Tools"
      subtitle="Enhance, upscale, relight, or stylize your concepts with one click"
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {AI_TOOLS.map((tool) => (
          <div
            key={tool.id}
            className="group rounded-2xl bg-fomi-card border border-fomi-border overflow-hidden flex flex-col hover:border-fomi-accent/70 transition-all shadow-pill"
          >
            <div className="relative h-36 w-full overflow-hidden">
              <Image
                src={tool.preview}
                alt={tool.name}
                fill
                sizes="340px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-fomi-card/90 text-fomi-ink text-[10px] font-semibold backdrop-blur-sm">
                {tool.badge}
              </span>
            </div>
            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <div>
                <h3 className="text-[14px] font-bold text-fomi-ink flex items-center gap-1.5">
                  <Wand2 className="w-3.5 h-3.5 text-fomi-accent" />
                  {tool.name}
                </h3>
                <p className="text-[12px] text-fomi-ink-muted mt-1 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onApplyTool(tool);
                  onClose();
                }}
                className="w-full py-2 px-3 rounded-full bg-fomi-blush hover:bg-fomi-accent hover:text-white text-fomi-ink text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                Load into Studio
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
}
