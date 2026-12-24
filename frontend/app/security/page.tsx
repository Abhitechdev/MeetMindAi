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
    "See what happens to your recording, where meeting notes are saved and which providers process files, text and payments.",
  openGraph: {
    title: "Security & Data Protection | MeetMind AI",
    description:
      "How MeetMind handles meeting uploads, access to saved notes and third-party processing.",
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
    provider: "Groq",
    role: "Whisper Large v3 Turbo transcription and text analysis",
    dataScope: "Original or converted media for transcription. Meeting text and prompts for analysis when configured.",
  },
  {
    provider: "Deepgram (Nova-3)",
    role: "Speaker Detection Mode multi-speaker diarization",
    dataScope: "Original or converted media for speaker detection or a retry after a Groq transcription error.",
  },
  {
    provider: "NVIDIA NIM",
    role: "Text analysis when configured instead of Groq",
    dataScope: "Meeting text and questions for summaries, translation and chat.",
  },
  {
    provider: "Razorpay",
    role: "Checkout for one-time Pro upgrades",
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
            How MeetMind handles meeting data
          </h1>
          <p className="text-lg leading-8 text-muted">
            Before uploading a recording, check that you can share it with the services
            listed below. Your recording, the text we save and any copies you download
            have different lifetimes.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-16">
          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Sending a recording
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              Our transcription requests use HTTPS. Some recordings go to the provider
              unchanged, including small MP4 files that may contain video. If you only
              want to share audio, extract it before uploading.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
              <Database className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Access to saved meetings
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              The meeting API verifies your Supabase session. It uses your access token
              for database requests and relies on PostgreSQL row-level security policies.
              The History view requests meetings associated with your account.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              <FileX className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Temporary files and saved notes
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              The server writes your upload to a temporary file. When conversion is
              needed, it tries to create a mono MP3. It attempts to remove the converted
              copy after transcription and the original upload when processing ends.
              Transcripts and summaries are saved separately in Supabase.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-green-400">
              <Shield className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-3">
              Recording and sharing
            </h2>
            <p className="text-muted leading-relaxed text-sm">
              MeetMind works with files you upload after a call. No bot joins the
              conversation. Both Markdown and plain-text downloads include the transcript.
              Deleting a meeting from History cannot recall an attachment you sent to
              someone else.
            </p>
          </div>
        </div>

        {/* Subprocessors Table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Infrastructure &amp; AI Subprocessors
          </h2>
          <p className="text-sm text-muted mb-6 leading-relaxed">
            Fast mode tries Groq first. Speaker detection tries Deepgram first. If the
            initial transcription fails, the server can send the recording to the other
            provider. Each provider has its own data handling and retention terms.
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
            MeetMind sets a Content Security Policy and HTTP Strict Transport
            Security headers. The backend checks Razorpay signatures before
            applying an upgrade. If you find a security issue, please email{" "}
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
              <CheckCircle className="h-4 w-4 text-green-500" /> HTTPS requests
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-green-500" /> Row-Level Security
            </div>
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-green-500" /> Session checks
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
