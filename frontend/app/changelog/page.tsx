import type { Metadata } from "next";
import Link from "next/link";
import { GitCommit } from "lucide-react";

export const metadata: Metadata = {
  title: "Changelog & Product Updates | MeetMind AI",
  description:
    "Track the latest features, transcription pipeline upgrades, security hardening, and software updates released for MeetMind AI.",
  openGraph: {
    title: "Changelog & Product Updates | MeetMind AI",
    description:
      "Track the latest features, performance benchmarks, and software updates released for MeetMind AI.",
    url: "https://www.meetmindai.co.in/changelog",
    siteName: "MeetMind AI",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/changelog",
  },
};

const changelog = [
  {
    date: "December 2026",
    version: "v2.2.0",
    title: "Crawler Accessibility, Legal Transparency & Documentation Expansion",
    summary:
      "Hardened public-page indexing, clarified data retention disclosures, and expanded technical documentation across all product and legal routes.",
    changes: [
      "Updated Privacy Policy and Cookies Policy with explicit disclosures covering ephemeral audio/video cleanup, Whisper/Deepgram transcription retention, Razorpay billing verification data, and Google AdSense advertising cookie opt-out links.",
      "Optimized Next.js Edge middleware matchers so public marketing pages, blog articles, sitemap.xml, robots.txt, and ads.txt serve directly without unnecessary session overhead.",
      "Expanded API Reference, Help Center, Integrations, Security, Accessibility, and FAQ documentation with verified architecture specifications grounded in the active codebase.",
    ],
    type: "improvement",
  },
  {
    date: "August 2026",
    version: "v2.1.0",
    title: "Hardware Accelerated Compositing & Editorial Verification",
    summary:
      "Improved Core Web Vitals (LCP and INP) across landing and blog routes while formalizing publisher transparency.",
    changes: [
      "Optimized GPU compositing layers for background gradients and glassmorphism elements, eliminating paint flickering on mobile viewports.",
      "Moved hero and language marquee components to pure server-rendered HTML and CSS keyframes, cutting main-thread JavaScript blocking time.",
      "Added founder biography, editorial standards, and accessibility statement aligned with WCAG 2.1 AA targets.",
      "Introduced an interactive sample output viewer on the homepage for previewing transcript, summary, decision, and action item schemas prior to sign-up.",
    ],
    type: "improvement",
  },
  {
    date: "July 2026",
    version: "v2.0.0",
    title: "Whisper Pipeline Optimization, Speaker Diarization & Cross-Meeting Memory",
    summary:
      "Major architecture upgrade introducing dual-mode speech recognition and multi-meeting semantic search.",
    changes: [
      "Upgraded Fast Mode speech-to-text to Groq-hosted Whisper-large-v3-turbo after FFmpeg 16kHz mono preprocessing, reducing transcription turnaround for long calls.",
      "Introduced Speaker Detection Mode powered by Deepgram Nova-3 for multi-speaker diarization in interviews, standups, and panel discussions.",
      "Added Cross-Meeting Memory querying via Llama 3.3 70B so users can ask follow-up questions across stored meeting transcripts and decisions.",
      "Resolved an edge case where very short recordings (under 30 seconds) produced incomplete structured JSON summaries.",
    ],
    type: "feature",
  },
  {
    date: "June 2026",
    version: "v1.1.0",
    title: "Expanded Media Format Support & Markdown Exporting",
    summary:
      "Broadened container compatibility for Zoom, Google Meet, and Microsoft Teams recordings alongside one-click exports.",
    changes: [
      "Added support for MP3, WAV, M4A, MP4, WEBM, MOV, and AVI uploads up to 100MB per file with upfront client-side and server-side validation.",
      "Implemented single-click export options to cleanly formatted Markdown (.md) and plain text (.txt) files for Notion, Slack, Jira, and Linear.",
      "Refined mobile navigation drawer accessibility, focus outlines, and dark/light theme contrast ratios.",
    ],
    type: "improvement",
  },
  {
    date: "May 2026",
    version: "v1.0.0",
    title: "Public Launch of MeetMind AI",
    summary:
      "Initial public release delivering private post-meeting transcription, structured AI summaries, and Razorpay Pro upgrades.",
    changes: [
      "Launched the MeetMind AI web application with 3 complimentary meeting credits per account and zero credit card required.",
      "Integrated Google OAuth via Supabase Auth and enforced PostgreSQL Row-Level Security (RLS) so each user can only query their own meeting records.",
      "Added one-time ₹299 Pro plan upgrades via Razorpay with server-side HMAC signature verification.",
    ],
    type: "launch",
  },
];

export default function ChangelogPage() {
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
                  <span className="mx-2 text-muted">/</span>
                  <span className="text-foreground font-medium" aria-current="page">
                    Changelog
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Changelog &amp; Product History
          </h1>
          <p className="text-lg text-muted leading-relaxed">
            A chronological engineering log of every major feature release,
            speech-to-text pipeline optimization, security improvement, and
            documentation update shipped on MeetMind AI.
          </p>
        </div>

        <div className="space-y-12 mb-20 border-l border-card-border pl-6 ml-4 relative">
          {changelog.map((release) => (
            <article key={release.version} className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full border-2 border-background bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>

              <div className="mb-2 flex items-baseline gap-4">
                <time className="text-sm font-medium text-muted">
                  {release.date}
                </time>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-foreground border border-card-border">
                  <GitCommit className="h-3 w-3 text-purple-400" />
                  {release.version}
                </span>
              </div>

              <h2 className="text-2xl font-bold text-foreground mb-2">
                {release.title}
              </h2>
              <p className="text-sm text-foreground/80 mb-4 leading-relaxed">
                {release.summary}
              </p>

              <ul className="space-y-3">
                {release.changes.map((change, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-muted leading-relaxed text-sm"
                  >
                    <span className="text-purple-400 mt-1" aria-hidden="true">
                      &bull;
                    </span>
                    <span>{change}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Helpful links */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <Link
            href="/features"
            className="glass-card p-5 block hover:bg-foreground/5 transition-colors rounded-xl"
          >
            <h3 className="font-semibold text-foreground mb-1">
              Explore Product Features &rarr;
            </h3>
            <p className="text-xs text-muted">
              Review our current transcription, summary, and chat capabilities.
            </p>
          </Link>
          <Link
            href="/blog"
            className="glass-card p-5 block hover:bg-foreground/5 transition-colors rounded-xl"
          >
            <h3 className="font-semibold text-foreground mb-1">
              Engineering Blog &rarr;
            </h3>
            <p className="text-xs text-muted">
              Read technical deep dives on Whisper, Deepgram, and VAD pipelines.
            </p>
          </Link>
        </div>

        {/* CTA Section */}
        <div className="text-center glass-card p-8 sm:p-12 mt-12 border-purple-500/20 bg-purple-500/5">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Experience MeetMind AI
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto text-sm">
            Try our Whisper transcription and AI executive summary generator
            with 3 free meetings today.
          </p>
          <Link
            href="/meeting/new"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue px-8 py-4 text-base font-semibold text-white shadow-sm hover:scale-[1.03] transition-all"
          >
            Try MeetMind AI Free
          </Link>
        </div>
      </div>
    </div>
  );
}
