import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-x-clip">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="relative py-16 overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[40rem] h-[20rem] rounded-full bg-violet-600/20 blur-[130px]" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-fuchsia-300 mb-3">
              <Shield className="w-4 h-4 text-violet-400" /> Legal & Privacy Governance
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#FAFAFA] tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-zinc-400 mt-3 text-sm">
              {cms.site_name} · Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-10 backdrop-blur-md">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
