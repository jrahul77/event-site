"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, MapPin, Palette, Utensils, Users, ArrowRight } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<"packages" | "venues" | "themes">("packages");

  const packages: any[] = erp.packages || [];
  const venues: any[] = erp.venues || [];
  const themes: any[] = erp.themes || [];
  const menus: any[] = erp.catering_menus || [];

  return (
    <div className="space-y-8">
      {/* Neon Pill Filter Tabs */}
      <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-white/[0.04] border border-white/10 p-1.5 backdrop-blur-xl">
        {[
          { id: "packages", label: "Turnkey Packages", icon: Sparkles },
          { id: "venues", label: "Signature Venues", icon: MapPin },
          { id: "themes", label: "Decor & Catering", icon: Palette },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-[0_0_24px_rgba(236,72,153,0.35)]"
                  : "text-zinc-400 hover:text-[#FAFAFA] hover:bg-white/[0.06]"
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? "text-white" : "text-fuchsia-400"}`} />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Turnkey Packages Tab */}
      {tab === "packages" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="group relative rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-fuchsia-400/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between gap-6 overflow-hidden backdrop-blur-md"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-fuchsia-500/15 text-fuchsia-300 border border-fuchsia-500/30 shadow-[0_0_16px_rgba(236,72,153,0.18)]">
                    {pkg.package_type || "Turnkey"}
                  </span>
                  <span className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-violet-400" /> Up to {pkg.guest_count_included} Guests
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#FAFAFA] tracking-tight">
                  {pkg.name}
                </h3>
                <p className="text-sm text-zinc-400 mt-2.5 leading-relaxed">
                  {pkg.description}
                </p>

                {pkg.features && (
                  <div className="mt-5 pt-4 border-t border-white/10 text-xs text-zinc-400 leading-relaxed">
                    <strong className="text-zinc-200 uppercase tracking-wider text-[10px] block mb-1.5">
                      Included Production
                    </strong>
                    {pkg.features}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
                    Starting From
                  </div>
                  <div className="font-display text-2xl font-extrabold bg-gradient-to-r from-violet-300 via-fuchsia-300 to-pink-300 bg-clip-text text-transparent">
                    ₹{Number(pkg.base_price || 0).toLocaleString("en-IN")}
                  </div>
                </div>
                <Link
                  href={`/contact?type=wedding&subject=${encodeURIComponent(`Proposal Request: ${pkg.name}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white text-xs font-semibold shadow-[0_0_18px_rgba(168,85,247,0.35)] transition"
                >
                  Get Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Signature Venues Tab */}
      {tab === "venues" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {venues.map((v) => (
            <div
              key={v.id}
              className="group relative rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-violet-400/40 p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between gap-5 overflow-hidden backdrop-blur-md"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-400/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-4">
                  <span className="font-semibold text-violet-300 bg-violet-500/15 border border-violet-500/30 px-3 py-1 rounded-full">
                    {v.type}
                  </span>
                  <span className="text-zinc-400 font-medium">
                    {v.city}, {v.state}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#FAFAFA] tracking-tight">
                  {v.name}
                </h3>
                <div className="text-xs text-zinc-400 mt-2">
                  Capacity: <strong className="text-[#FAFAFA]">{v.capacity} Guests</strong>
                </div>
                {v.amenities && (
                  <p className="text-xs text-zinc-400 mt-3.5 leading-relaxed">
                    {v.amenities}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="font-display text-lg font-extrabold text-fuchsia-300">
                  ₹{Number(v.rental_cost_per_day || 0).toLocaleString("en-IN")}
                  <span className="font-sans text-xs font-normal text-zinc-500">/day</span>
                </div>
                <Link
                  href={`/contact?type=venue_booking&subject=${encodeURIComponent(`Venue Availability: ${v.name}`)}`}
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-white/[0.05] hover:bg-fuchsia-500/20 border border-white/10 hover:border-fuchsia-400/40 text-xs font-semibold text-fuchsia-300 hover:text-white transition"
                >
                  Check Dates &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Decor & Catering Tab */}
      {tab === "themes" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-display font-bold text-[#FAFAFA] text-base flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/30 flex items-center justify-center">
                <Palette className="w-4 h-4 text-fuchsia-400" />
              </span>
              Signature Decor Concepts
            </h4>
            {themes.map((th) => (
              <div
                key={th.id}
                className="rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-fuchsia-400/40 p-5 transition-all"
              >
                <div className="font-display font-bold text-[#FAFAFA] text-base">
                  {th.theme_name}
                </div>
                <div className="inline-block text-[11px] text-violet-300 bg-violet-500/15 border border-violet-500/25 px-2.5 py-0.5 rounded-full font-medium mt-2">
                  Palette: {th.color_palette}
                </div>
                <p className="text-xs text-zinc-400 mt-3 leading-relaxed">
                  {th.lighting_concept}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h4 className="font-display font-bold text-[#FAFAFA] text-base flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-violet-500/15 border border-violet-500/30 flex items-center justify-center">
                <Utensils className="w-4 h-4 text-violet-400" />
              </span>
              Curated Catering Menus
            </h4>
            {menus.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-violet-400/40 p-5 flex items-center justify-between gap-4 transition-all"
              >
                <div>
                  <div className="font-display font-bold text-[#FAFAFA] text-base">
                    {m.menu_name}
                  </div>
                  <div className="text-xs text-zinc-400 mt-1">{m.meal_type}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-display text-lg font-extrabold bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                    ₹{Number(m.per_plate_cost || 0).toLocaleString("en-IN")}
                  </div>
                  <span className="block text-[10px] uppercase tracking-wider font-medium text-zinc-500">
                    per plate
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
