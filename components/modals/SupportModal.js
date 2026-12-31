"use client";

import { useState } from "react";
import { ChevronDown, Send, MapPin, Globe, CheckCircle2 } from "lucide-react";
import Modal from "@/components/common/Modal";
import { FAQ_ITEMS } from "@/lib/mockData";

export default function SupportModal({ open, onClose, onSubmitted }) {
  const [openIdx, setOpenIdx] = useState(0);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setSent(true);
    onSubmitted?.("Support message received! Our team will reply shortly.");
    setTimeout(() => {
      setSubject("");
      setMessage("");
      setSent(false);
      onClose();
    }, 1200);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Support & Help Center"
      subtitle="Fomi by Tarum · National Science & Technology Park (NSTP), Islamabad"
      maxWidth="max-w-2xl"
    >
      <div className="flex flex-wrap items-center gap-3 mb-5 text-[11.5px] text-fomi-ink-secondary">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fomi-blush">
          <MapPin className="w-3.5 h-3.5 text-fomi-accent" />
          NSTP, Islamabad
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-fomi-blush">
          <Globe className="w-3.5 h-3.5 text-fomi-accent" />
          Fomi.art (Beta)
        </span>
      </div>

      {/* FAQ Accordion */}
      <div className="flex flex-col gap-2 mb-6">
        <h3 className="text-[12px] font-bold uppercase tracking-wider text-fomi-ink-muted mb-1">
          Frequently Asked Questions
        </h3>
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl bg-fomi-card border border-fomi-border overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-[12.5px] font-semibold text-fomi-ink hover:bg-fomi-blush/40 transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-fomi-ink-muted shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <p className="px-4 pb-3.5 text-[12px] leading-relaxed text-fomi-ink-secondary">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-2xl bg-fomi-blush/60 p-4 border border-fomi-border">
        <h3 className="text-[13px] font-bold text-fomi-ink">Send Feedback or Report an Issue</h3>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Subject"
          required
          className="w-full rounded-xl bg-fomi-card border border-fomi-border px-3 py-2 text-[12.5px] text-fomi-ink placeholder:text-fomi-ink-muted focus:outline-none focus:border-fomi-accent"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our team help you?"
          rows={3}
          required
          className="w-full rounded-xl bg-fomi-card border border-fomi-border px-3 py-2 text-[12.5px] text-fomi-ink placeholder:text-fomi-ink-muted resize-none focus:outline-none focus:border-fomi-accent"
        />
        <button
          type="submit"
          disabled={sent}
          className="self-end inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-fomi-accent hover:bg-fomi-accent-hover text-white text-[12.5px] font-semibold transition-colors"
        >
          {sent ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5" />
              Sent!
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5" />
              Send Message
            </>
          )}
        </button>
      </form>
    </Modal>
  );
}
