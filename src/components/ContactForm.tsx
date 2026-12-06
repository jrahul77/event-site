"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(
    APP_CONFIG.inquiryTypes[0]?.value || "general"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    const qType = searchParams.get("type");
    const qSubject = searchParams.get("subject");
    if (qType) setInquiryType(qType);
    if (qSubject) setSubject(qSubject);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const cleanMetadata: Record<string, string> = {};
    for (const [k, v] of Object.entries(extra)) {
      if (v.trim()) cleanMetadata[k] = v.trim();
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          inquiry_type: inquiryType,
          subject,
          message,
          metadata: Object.keys(cleanMetadata).length > 0 ? cleanMetadata : undefined,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setResult({
          type: "success",
          message:
            json.message ||
            "Your message has been delivered to our Laravel ERP Admin Panel!",
          ref: json.data?.reference_code,
        });
        setName("");
        setEmail("");
        setPhone("");
        setOrganization("");
        setSubject("");
        setMessage("");
        setExtra({});
      } else {
        setResult({
          type: "error",
          message:
            json.message ||
            "Please check your form details or verify the Laravel backend server is running.",
        });
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while sending inquiry to the ERP backend.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl bg-zinc-950/70 border border-white/10 px-4 py-3 text-sm text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-fuchsia-400/70 focus:ring-2 focus:ring-violet-500/25 transition";

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] space-y-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />

      <div>
        <h2 className="font-display text-2xl font-bold text-[#FAFAFA] tracking-tight">
          Send Us an Inquiry
        </h2>
        <p className="text-sm text-zinc-400 mt-1.5">
          Every submission is logged immediately in the {APP_CONFIG.brand} Laravel Admin Panel under Contact Inquiries.
        </p>
      </div>

      {result && (
        <div
          className={`rounded-2xl p-4 border flex items-start gap-3 text-sm backdrop-blur-md ${
            result.type === "success"
              ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-200"
              : "bg-rose-500/10 border-rose-400/30 text-rose-200"
          }`}
        >
          {result.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-semibold">{result.message}</div>
            {result.ref && (
              <div className="text-xs mt-1.5 font-mono bg-black/40 inline-block px-2.5 py-1 rounded-lg border border-emerald-400/30 text-emerald-300">
                Reference ID: {result.ref}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (310) 555-0194"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-zinc-300 mb-2">
            Organization / Affiliation
          </label>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company, family, or institute name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-zinc-300 mb-2">
            Inquiry Category
          </label>
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className={inputClass}
          >
            {APP_CONFIG.inquiryTypes.map((t) => (
              <option key={t.value} value={t.value} className="bg-zinc-950 text-[#FAFAFA]">
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {APP_CONFIG.extraFields.map((field) => (
          <div key={field.key}>
            <label className="block text-xs font-semibold text-zinc-300 mb-2">
              {field.label}
            </label>
            <input
              type="text"
              value={extra[field.key] || ""}
              onChange={(e) =>
                setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-300 mb-2">
          Subject *
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can our team assist you?"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-zinc-300 mb-2">
          Message *
        </label>
        <textarea
          required
          rows={5}
          minLength={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share relevant details, preferred dates, or questions..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 shadow-[0_0_24px_rgba(168,85,247,0.45)] hover:shadow-[0_0_32px_rgba(236,72,153,0.55)] transition-all disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting to ERP...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" /> Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}
