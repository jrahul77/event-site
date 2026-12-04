import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck, Sparkles } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA] overflow-x-clip">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Stage Header */}
        <section className="relative py-16 lg:py-20 overflow-hidden border-b border-white/10">
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[44rem] h-[22rem] rounded-full bg-violet-600/25 blur-[130px]" />
          <div className="pointer-events-none absolute top-6 right-1/4 w-[24rem] h-[16rem] rounded-full bg-fuchsia-500/15 blur-[120px]" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/[0.05] text-fuchsia-300 border border-white/15 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" /> Direct ERP Contact Desk
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FAFAFA]">
              Contact {cms.site_name}
            </h1>
            <p className="text-zinc-400 mt-3.5 max-w-2xl text-base leading-relaxed">
              Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        {/* Contact Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-7 backdrop-blur-md space-y-6">
                <h2 className="font-display text-xl font-bold text-[#FAFAFA]">
                  Reach Us Directly
                </h2>
                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-violet-400" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#FAFAFA] hover:text-fuchsia-300 transition"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-violet-500/15 border border-violet-500/25 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-violet-400" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        Phone
                      </div>
                      <div className="font-semibold text-[#FAFAFA]">{cms.contact_phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/25 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-fuchsia-400" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        Address
                      </div>
                      <div className="text-zinc-300 mt-0.5">{cms.contact_address}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-fuchsia-500/15 border border-fuchsia-500/25 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-fuchsia-400" />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">
                        Operating Hours
                      </div>
                      <div className="text-zinc-300 mt-0.5">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 backdrop-blur-md space-y-2.5">
                <div className="flex items-center gap-2 font-display font-bold text-[#FAFAFA] text-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> Admin Panel Integration
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-white/[0.06] border border-white/10 px-2 py-0.5 rounded-md font-mono text-violet-300">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#FAFAFA]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-3xl bg-white/[0.03] border border-white/10 p-8 text-sm text-zinc-400">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
