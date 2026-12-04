import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight, Sparkles } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-x-clip">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Dark Stage Header */}
        <section className="relative py-20 lg:py-24 overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[48rem] h-[24rem] rounded-full bg-violet-600/25 blur-[130px]" />
          <div className="pointer-events-none absolute top-10 right-1/4 w-[28rem] h-[18rem] rounded-full bg-fuchsia-500/15 blur-[120px]" />

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/[0.05] text-fuchsia-300 border border-white/15 mb-5">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" /> About {cms.site_name}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-[#FAFAFA]">
              {cms.about_title}
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 mt-5 leading-relaxed max-w-3xl mx-auto">
              {cms.about_subtitle}
            </p>
          </div>
        </section>

        {/* Story + Mission/Vision */}
        <section className="py-20 bg-[#09090B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-[#FAFAFA] tracking-tight">
                Our Story
              </h2>
              <p className="text-zinc-400 leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-white/10 p-4 bg-white/[0.03] backdrop-blur-md"
                  >
                    <div className="font-display text-2xl font-extrabold bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                      {s.value}
                      {s.suffix || ""}
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="relative rounded-3xl border border-white/10 p-7 bg-white/[0.03] backdrop-blur-md overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/70 to-transparent" />
                <div className="flex items-center gap-2.5 font-display font-bold text-[#FAFAFA] text-lg mb-3">
                  <Target className="w-5 h-5 text-violet-400" /> Our Mission
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{cms.mission}</p>
              </div>

              <div className="relative rounded-3xl border border-white/10 p-7 bg-white/[0.03] backdrop-blur-md overflow-hidden">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-500/70 to-transparent" />
                <div className="flex items-center gap-2.5 font-display font-bold text-[#FAFAFA] text-lg mb-3">
                  <Eye className="w-5 h-5 text-fuchsia-400" /> Our Vision
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-20 border-y border-white/10 bg-[#09090B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-fuchsia-300 mb-3">
                <HeartHandshake className="w-4 h-4 text-violet-400" /> Guiding Principles
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FAFAFA] mb-10 tracking-tight">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="rounded-3xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-fuchsia-400/40 p-7 transition-all"
                  >
                    <h3 className="font-display font-bold text-[#FAFAFA] text-xl">
                      {v.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-20 bg-[#09090B]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-300 mb-3">
                <Users className="w-4 h-4 text-fuchsia-400" /> Leadership
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#FAFAFA] mb-10 tracking-tight">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-white/10 hover:border-violet-400/40 p-7 bg-white/[0.03] hover:bg-white/[0.06] transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white font-display font-extrabold text-sm shadow-[0_0_20px_rgba(168,85,247,0.4)] mb-5">
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-display font-bold text-[#FAFAFA] text-lg">
                      {member.name}
                    </h3>
                    <div className="text-xs font-semibold text-fuchsia-300 mt-1">
                      {member.role}
                    </div>
                    <p className="text-sm text-zinc-400 mt-3.5 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-14 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 shadow-[0_0_28px_rgba(168,85,247,0.45)] transition-all"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
