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
      <div className="inline-flex flex-wrap rounded-xl bg-purple-100/70 p-1">
        {[
          { id: "packages", label: "Turnkey Packages", icon: Sparkles },
          { id: "venues", label: "Signature Venues", icon: MapPin },
          { id: "themes", label: "Decor & Catering", icon: Palette },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                tab === t.id ? "bg-white text-purple-950 shadow-xs" : "text-purple-900/70 hover:text-purple-950"
              }`}
            >
              <Icon className="w-4 h-4 text-rose-600" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "packages" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div key={pkg.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                    {pkg.package_type || "Turnkey"}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> Up to {pkg.guest_count_included} Guests
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{pkg.name}</h3>
                <p className="text-sm text-slate-600 mt-2">{pkg.description}</p>
                {pkg.features && (
                  <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800 block mb-1">Included Production:</strong>
                    {pkg.features}
                  </div>
                )}
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400 uppercase font-semibold">Starting From</div>
                  <div className="text-xl font-extrabold text-purple-950">
                    ₹{Number(pkg.base_price || 0).toLocaleString("en-IN")}
                  </div>
                </div>
                <Link
                  href={`/contact?type=wedding&subject=${encodeURIComponent(`Proposal Request: ${pkg.name}`)}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition"
                >
                  Get Quote <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "venues" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {venues.map((v) => (
            <div key={v.id} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-purple-800 bg-purple-50 px-2.5 py-0.5 rounded-full">{v.type}</span>
                  <span className="text-slate-500 font-semibold">{v.city}, {v.state}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{v.name}</h3>
                <div className="text-xs text-slate-500 mt-1">Capacity: <strong>{v.capacity} Guests</strong></div>
                {v.amenities && <p className="text-xs text-slate-600 mt-3">{v.amenities}</p>}
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div className="text-sm font-extrabold text-purple-950">
                  ₹{Number(v.rental_cost_per_day || 0).toLocaleString("en-IN")}<span className="text-xs font-normal text-slate-500">/day</span>
                </div>
                <Link
                  href={`/contact?type=venue_booking&subject=${encodeURIComponent(`Venue Availability: ${v.name}`)}`}
                  className="text-xs font-bold text-rose-600 hover:underline"
                >
                  Check Dates &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "themes" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 flex items-center gap-2"><Palette className="w-4 h-4 text-rose-600" /> Signature Decor Concepts</h4>
            {themes.map((th) => (
              <div key={th.id} className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="font-bold text-slate-900">{th.theme_name}</div>
                <div className="text-xs text-purple-700 font-medium mt-1">Palette: {th.color_palette}</div>
                <p className="text-xs text-slate-600 mt-2">{th.lighting_concept}</p>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 flex items-center gap-2"><Utensils className="w-4 h-4 text-rose-600" /> Curated Catering Menus</h4>
            {menus.map((m) => (
              <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-slate-900">{m.menu_name}</div>
                  <div className="text-xs text-slate-500 mt-1">{m.meal_type}</div>
                </div>
                <div className="text-right shrink-0 font-extrabold text-purple-950">
                  ₹{Number(m.per_plate_cost || 0).toLocaleString("en-IN")}<span className="block text-[10px] font-normal text-slate-500">per plate</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
