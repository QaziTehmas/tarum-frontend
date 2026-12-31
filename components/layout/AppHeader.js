"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Images,
  Headphones,
  Moon,
  Sun,
  Sparkles,
  Settings,
  Keyboard,
  RotateCcw,
  SlidersHorizontal,
  ExternalLink,
} from "lucide-react";
import FomiLogo from "@/components/common/FomiLogo";

/* Dedicated paired outline (unfocused) & filled (focused) icons for crisp visual states */
function NavIcon({ id, active, className = "w-[19px] h-[19px]" }) {
  if (id === "home") {
    return active ? (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12.71 2.29a1 1 0 0 0-1.42 0l-9 9a1 1 0 0 0 1.42 1.42L4 12.41V20a2 2 0 0 0 2 2h3.5a1 1 0 0 0 1-1v-5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v5a1 1 0 0 0 1 1H18a2 2 0 0 0 2-2v-7.59l.29.3a1 1 0 0 0 1.42-1.42l-9-9Z" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V21h4a1 1 0 0 0 1-1V9.5" />
      </svg>
    );
  }

  if (id === "image") {
    return active ? (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M5 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5Zm3.5 4a1.75 1.75 0 1 1 0 3.5A1.75 1.75 0 0 1 8.5 7Zm10.5 11H5l4.2-5.4a.8.8 0 0 1 1.26-.02l2.12 2.66 2.86-3.72a.8.8 0 0 1 1.28.02L19 18Z" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="m21 15-4.5-4.5L6 21" />
      </svg>
    );
  }

  if (id === "video") {
    return active ? (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M4 6a2.5 2.5 0 0 0-2.5 2.5v7A2.5 2.5 0 0 0 4 18h10a2.5 2.5 0 0 0 2.5-2.5v-1.76l4.18 2.48A1.2 1.2 0 0 0 22.5 15.2V8.8a1.2 1.2 0 0 0-1.82-1.02L16.5 10.26V8.5A2.5 2.5 0 0 0 14 6H4Z" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="6" width="13.5" height="12" rx="2.5" />
        <path d="m16 10.5 5-3v9l-5-3v-3Z" />
      </svg>
    );
  }

  if (id === "tools") {
    return active ? (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M19.53 3.47a1.6 1.6 0 0 0-2.26 0L3.47 17.27a1.6 1.6 0 0 0 0 2.26l1 1a1.6 1.6 0 0 0 2.26 0l13.8-13.8a1.6 1.6 0 0 0 0-2.26l-1-1ZM15.5 6.8l1.7 1.7-1.9 1.9-1.7-1.7 1.9-1.9Z" />
        <path d="M7.5 3.2 8.2 5l1.8.7-1.8.7-.7 1.8-.7-1.8L5 5.7 6.8 5l.7-1.8ZM19 14l.6 1.4 1.4.6-1.4.6L19 18l-.6-1.4-1.4-.6 1.4-.6L19 14ZM4.5 9.5l.45 1.05L6 11l-1.05.45L4.5 12.5l-.45-1.05L3 11l1.05-.45L4.5 9.5Z" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 4V2m0 14v-2M8 9h2m10 0h2m-4.2 2.8L19 13m-4-4L3.6 20.4a1.2 1.2 0 0 0 0 1.7l.3.3a1.2 1.2 0 0 0 1.7 0L17 11l-2-2Z" />
        <path d="m12.8 6.2 1.4-1.4M17.8 11.2l1.4-1.4" />
      </svg>
    );
  }

  // projects / folder
  return active ? (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M4 4.5A2.5 2.5 0 0 0 1.5 7v10A2.5 2.5 0 0 0 4 19.5h16a2.5 2.5 0 0 0 2.5-2.5V9.5A2.5 2.5 0 0 0 20 7h-7.8l-1.6-1.76A2.5 2.5 0 0 0 8.75 4.5H4Z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7a2 2 0 0 1 2-2h4.2a2 2 0 0 1 1.5.68L12.3 7.5H19a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  );
}

export default function AppHeader({
  activeNav,
  onSelectNav,
  isGenerating,
  creditsUsed,
  totalCredits,
  isDark,
  onToggleTheme,
  onOpenGallery,
  onOpenSupport,
  onOpenTools,
  onOpenProjects,
  onToggleMobileSidebar,
  onOpenShortcuts,
  onResetDemo,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    function handleEsc(e) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const navItems = [
    { id: "home", label: "Home workspace", onClick: () => onSelectNav("home") },
    { id: "image", label: "Image generator", onClick: () => onSelectNav("image") },
    { id: "video", label: "Video generator", onClick: () => onSelectNav("video") },
    { id: "tools", label: "AI Enhance & Tools", onClick: () => onOpenTools() },
    { id: "projects", label: "Projects & Saved Assets", onClick: () => onOpenProjects() },
  ];

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeNav)
  );
  const creditPercent = Math.min(Math.max((creditsUsed / totalCredits) * 100, 10), 100);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-fomi-canvas/95 backdrop-blur-md border-b border-fomi-border/40 transition-colors duration-300">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-7 pt-3 pb-2">
        <div className="flex items-center justify-between gap-3">
          {/* Left: Stylized F Logo + Mobile Sidebar Button */}
          <div className="flex items-center gap-2 shrink-0 min-w-[70px] sm:min-w-[140px] lg:min-w-[210px]">
            <button
              type="button"
              onClick={() => onSelectNav("home")}
              aria-label="Fomi Home"
              className="group inline-flex items-center justify-center p-1 rounded-xl text-fomi-ink hover:opacity-80 transition-opacity"
            >
              <FomiLogo className="w-6 h-7 sm:w-[26px] sm:h-[31px] transition-transform duration-200 group-hover:scale-105" />
            </button>

            <button
              type="button"
              onClick={onToggleMobileSidebar}
              aria-label="Toggle generation settings"
              className="lg:hidden inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-fomi-card border border-fomi-border text-fomi-ink text-[11px] font-medium shadow-pill hover:bg-fomi-blush transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-fomi-accent" />
              <span className="hidden sm:inline">Create</span>
            </button>
          </div>

          {/* Center: Sliding Active Indicator Bar + 5 Paired Outline/Filled Nav Icons */}
          <div className="hidden md:flex flex-col items-center flex-1 max-w-[440px]">
            {/* Horizontal track with sliding orange/terracotta highlight directly over active item */}
            <div
              className="w-full h-[10px] rounded-full bg-fomi-track overflow-hidden relative"
              aria-hidden="true"
            >
              <div
                className={`absolute top-0 left-0 h-full w-1/5 rounded-full bg-fomi-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isGenerating ? "animate-pulse-soft" : ""
                }`}
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
              />
            </div>

            {/* 5 evenly spaced grid columns aligned 1-to-1 with the 20% bar segments */}
            <nav
              aria-label="Primary workspace navigation"
              className="w-full grid grid-cols-5 mt-2"
            >
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    aria-label={item.label}
                    aria-current={isActive ? "page" : undefined}
                    title={item.label}
                    className={`group relative mx-auto inline-flex items-center justify-center w-10 h-8 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "text-fomi-ink"
                        : "text-fomi-ink/60 hover:text-fomi-ink hover:bg-fomi-blush/70"
                    }`}
                  >
                    <NavIcon
                      id={item.id}
                      active={isActive}
                      className="w-[19px] h-[19px] transition-transform duration-200 group-hover:scale-110"
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Gallery pill, Support pill, Dark mode toggle, Avatar */}
          <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0 min-w-0 sm:min-w-[140px] lg:min-w-[210px]">
            <button
              type="button"
              onClick={onOpenGallery}
              aria-label="Open Gallery"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-fomi-card border border-fomi-border/70 text-fomi-ink text-[11.5px] font-medium shadow-pill hover:bg-fomi-blush hover:border-fomi-accent/50 transition-all duration-200"
            >
              <Images className="w-3.5 h-3.5 text-fomi-ink shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">Gallery</span>
            </button>

            <button
              type="button"
              onClick={onOpenSupport}
              aria-label="Open Support"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-fomi-card border border-fomi-border/70 text-fomi-ink text-[11.5px] font-medium shadow-pill hover:bg-fomi-blush hover:border-fomi-accent/50 transition-all duration-200"
            >
              <Headphones className="w-3.5 h-3.5 text-fomi-ink shrink-0" strokeWidth={2} />
              <span className="hidden sm:inline">Support</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              title={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-fomi-ink-muted hover:text-fomi-ink hover:bg-fomi-blush/80 transition-all duration-200"
            >
              {isDark ? (
                <Sun className="w-[17px] h-[17px]" strokeWidth={1.9} />
              ) : (
                <Moon className="w-[17px] h-[17px]" strokeWidth={1.7} />
              )}
            </button>

            {/* Avatar Dropdown */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Open account menu"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-fomi-card shadow-pill hover:ring-fomi-accent transition-all duration-200 block"
              >
                <Image
                  src="/images/avatar-user.jpg"
                  alt="Fomi creator profile"
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </button>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2.5 w-64 rounded-2xl bg-fomi-card border border-fomi-border shadow-modal p-2 z-50 animate-modal-in"
                >
                  <div className="flex items-center gap-3 px-2.5 py-2.5 border-b border-fomi-border/70 mb-1.5">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 ring-1 ring-fomi-border">
                      <Image
                        src="/images/avatar-user.jpg"
                        alt="Creator avatar"
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-fomi-ink truncate">
                        Amina Tariq
                      </p>
                      <p className="text-[11px] text-fomi-ink-muted truncate">
                        Fomi Beta · {totalCredits - creditsUsed} credits left
                      </p>
                    </div>
                  </div>

                  {/* Credit Meter inside profile menu */}
                  <div className="px-2.5 py-1.5 mb-1">
                    <div className="flex items-center justify-between text-[10.5px] text-fomi-ink-muted mb-1">
                      <span>Generation quota</span>
                      <span className="font-semibold text-fomi-ink">
                        {creditsUsed}/{totalCredits}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-fomi-track overflow-hidden">
                      <div
                        className="h-full rounded-full bg-fomi-accent transition-all duration-300"
                        style={{ width: `${creditPercent}%` }}
                      />
                    </div>
                  </div>

                  <Link
                    href="/creative"
                    onClick={() => setMenuOpen(false)}
                    className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-[12.5px] font-semibold bg-fomi-blush text-fomi-ink hover:bg-fomi-blush-hover transition-colors my-1"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-fomi-accent" />
                      Creative Studio (V2)
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-fomi-ink-muted" />
                  </Link>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenProjects();
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] text-fomi-ink-secondary hover:bg-fomi-blush/60 hover:text-fomi-ink transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Workspace & Assets
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenShortcuts();
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] text-fomi-ink-secondary hover:bg-fomi-blush/60 hover:text-fomi-ink transition-colors"
                  >
                    <Keyboard className="w-4 h-4" />
                    Keyboard Shortcuts
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onToggleTheme();
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] text-fomi-ink-secondary hover:bg-fomi-blush/60 hover:text-fomi-ink transition-colors"
                  >
                    {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {isDark ? "Light Appearance" : "Dark Appearance"}
                  </button>

                  <div className="border-t border-fomi-border/70 mt-1 pt-1">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        onResetDemo();
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[12.5px] text-fomi-ink-muted hover:bg-fomi-blush/60 hover:text-fomi-ink transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset Demo Feed
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile compact nav icons + sliding orange indicator bar */}
        <div className="md:hidden mt-2.5 flex flex-col gap-1.5">
          <div className="w-full h-1.5 rounded-full bg-fomi-track overflow-hidden relative" aria-hidden="true">
            <div
              className={`absolute top-0 left-0 h-full w-1/5 rounded-full bg-fomi-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isGenerating ? "animate-pulse-soft" : ""
              }`}
              style={{ transform: `translateX(${activeIndex * 100}%)` }}
            />
          </div>
          <nav
            aria-label="Mobile workspace navigation"
            className="grid grid-cols-5 py-0.5"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`mx-auto inline-flex items-center justify-center w-10 h-8 rounded-xl transition-colors ${
                    isActive
                      ? "text-fomi-ink"
                      : "text-fomi-ink-muted hover:text-fomi-ink"
                  }`}
                >
                  <NavIcon id={item.id} active={isActive} className="w-[17px] h-[17px]" />
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
