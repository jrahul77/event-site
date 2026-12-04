"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border backdrop-blur-md transition-all duration-200 overflow-hidden ${
              isOpen
                ? "bg-white/[0.05] border-fuchsia-500/45 shadow-[0_0_28px_rgba(236,72,153,0.12)]"
                : "bg-white/[0.03] border-white/10 hover:border-white/20 hover:bg-white/[0.04]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="flex items-center gap-3.5">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                    isOpen
                      ? "bg-fuchsia-400 shadow-[0_0_12px_rgba(236,72,153,0.9)]"
                      : "bg-zinc-600"
                  }`}
                />
                <span className="font-display font-semibold text-[#FAFAFA] text-sm sm:text-base">
                  {item.question}
                </span>
              </span>
              <ChevronDown
                className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-fuchsia-400" : "text-zinc-500"
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pl-11.5 text-sm text-zinc-400 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
