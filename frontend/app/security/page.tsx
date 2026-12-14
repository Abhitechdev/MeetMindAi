import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Lock,
  FileX,
  Database,
  Server,
  CheckCircle,
  KeyRound,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Security & Data Protection | MeetMind AI",
  description:
    "Learn about MeetMind AI's privacy-first architecture, TLS/AES-256 encryption, Supabase Row-Level Security, immediate audio cleanup, and third-party subprocessor policies.",
  openGraph: {
    title: "Security & Data Protection | MeetMind AI",
    description:
      "Learn about MeetMind AI's privacy-first architecture, data retention policies, and encryption.",
    url: "https://www.meetmindai.co.in/security",
    siteName: "MeetMind AI",
    images: [
      {
        url: "https://www.meetmindai.co.in/images/og-card.png",
        width: 1200,
        height: 630,
        alt: "MeetMind AI Security",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/security",
  },
};

const subprocessors = [
  {
    provider: "Supabase (PostgreSQL & Auth)",
    role: "Authentication, database storage, and Row-Level Security (RLS)",
    dataScope: "Account email, meeting transcripts, summaries, action items, decisions, and plan status.",
  },
  {
    provider: "Groq (Whisper Large v3 Turbo & Llama 3.3 70B)",
    role: "Fast Mode speech-to-text and LLM summary/action extraction",
    dataScope: "Preprocessed audio for transcription; transcript text for summarization and chat.",
  },
  {
    provider: "Deepgram (Nova-3)",
    role: "Speaker Detection Mode multi-speaker diarization",
    dataScope: "Preprocessed audio when Speaker Detection Mode is selected.",
  },
  {
    provider: "NVIDIA NIM (Llama 3.3 70B)",
    role: "Secondary/fallback LLM inference for summarization & chat",
    dataScope: "Transcript text only (never raw audio).",
  },
  {
    provider: "Razorpay",
    role: "PCI-DSS compliant checkout for one-time Pro upgrades",
    dataScope: "Order ID, payment ID, and payment method processed directly by Razorpay.",
  },
];

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumbs */}
      <div className="border-b border-white/5 bg-surface/30">
        <div className="mx-auto max-w-5xl px-6 py-4 sm:px-8 lg:px-8">
          <nav className="flex text-sm text-muted" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="mx-2 text-muted-foreground">&rsaquo;</span>
                  <span className="text-foreground font-medium" aria-current="page">
                    Security
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-6">
            Privacy-First Security Architecture
          </h1>
          <p className="text-lg leading-8 text-muted">
            Your meeting recordings contain sensitive product plans, customer
            discussions, and internal decisions. MeetMind AI is engineered with
            ephemeral media handling, strict database tenant isolation, and
            transparent third-party disclosures.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-16">
          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Encryption in Transit and at Rest
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              All traffic between your browser, our Next.js frontend, our
              FastAPI audio pipeline, and Supabase is encrypted using TLS 1.2+.
              Stored transcripts, executive summaries, decisions, and action
              items are encrypted at rest with AES-256 on Supabase-managed
              PostgreSQL volumes.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Database className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Row-Level Security &amp; Tenant Isolation
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              Every API call authenticates with a signed Supabase JWT Bearer
              token. PostgreSQL Row-Level Security (RLS) policies bind every
              meeting, transcript, action item, and decision row to the
              authenticated <code className="text-foreground">user_id</code>,
              preventing cross-account data access at the database layer.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <FileX className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Ephemeral Audio Storage &amp; Immediate Deletion
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              Uploaded audio and video files are written temporarily to local
              processing disk solely for FFmpeg 16kHz mono conversion and
              streaming to transcription APIs. Our backend deletes the temporary
              media file immediately after transcription completes (or fails).
              Deleting a meeting in your History permanently removes its
              transcript and summary rows from our database.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
              <Shield className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              No Model Training &amp; Bot-Free Capture
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              MeetMind AI never sends third-party bots into your live Zoom,
              Meet, or Teams calls, and never uses your private recordings or
              transcripts to train or fine-tune AI models. You can export your
              notes anytime in Markdown or TXT format or request full account
              removal within 30 days.
            </p>
          </div>
        </div>

        {/* Subprocessors Table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Infrastructure &amp; AI Subprocessors
          </h2>
          <p className="text-sm text-muted mb-6 leading-relaxed">
            MeetMind AI relies on specialized commercial providers for speech
            recognition, LLM inference, database hosting, and payments. Deleting
            local temporary files or database records removes data from MeetMind
            AI, while transient API logs at subprocessors remain subject to
            their respective commercial policies.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-card-border bg-surface">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-card-border bg-surface/60">
                  <th className="py-3.5 px-4 font-semibold text-foreground">
                    Provider
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-foreground">
                    Purpose
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-foreground">
                    Data Processed
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border text-muted">
                {subprocessors.map((sp) => (
                  <tr key={sp.provider}>
                    <td className="py-3.5 px-4 font-medium text-foreground align-top">
                      {sp.provider}
                    </td>
                    <td className="py-3.5 px-4 align-top">{sp.role}</td>
                    <td className="py-3.5 px-4 align-top">{sp.dataScope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Application Security & Disclosure */}
        <div className="rounded-2xl border border-card-border bg-gradient-to-br from-surface to-surface/50 p-8 sm:p-12 text-center mb-12">
          <Server className="mx-auto h-12 w-12 text-muted mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Browser Hardening &amp; Responsible Disclosure
          </h2>
          <p className="text-muted max-w-2xl mx-auto mb-6 text-sm leading-relaxed">
            MeetMind AI enforces strict HTTP security headers including Content
            Security Policy (CSP), HSTS preload, X-Content-Type-Options, and
            cryptographic Razorpay payment signature verification. If you
            discover a security vulnerability, please email{" "}
            <a
              href="mailto:meetmindai.help@zohomail.in"
              className="text-accent-blue underline hover:text-foreground"
            >
              meetmindai.help@zohomail.in
            </a>{" "}
            before public disclosure.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-foreground/80">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" /> TLS 1.2+ &amp; AES-256
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" /> Row-Level Security
            </div>
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-green-500" /> Immediate Audio Cleanup
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Ready to save time in your meetings securely?
          </h2>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue px-8 py-4 text-base font-semibold text-white shadow-sm hover:scale-[1.03] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-purple"
          >
            Try MeetMind AI for free
          </Link>
        </div>
      </div>
    </div>
  );
}
