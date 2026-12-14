import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";

export const metadata: Metadata = {
  title: "FAQ | MeetMind AI",
  description:
    "Frequently asked questions about MeetMind AI. Learn how our AI meeting assistant transcribes audio, protects privacy, processes Razorpay billing, and extracts action items.",
  openGraph: {
    title: "FAQ | MeetMind AI",
    description: "Frequently asked questions about MeetMind AI.",
    url: "https://www.meetmindai.co.in/faq",
    siteName: "MeetMind AI",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/faq",
  },
};

const faqs = [
  {
    question: "How accurate is the AI transcription?",
    answer:
      "Our transcription pipeline uses Groq-hosted Whisper-large-v3-turbo in Fast Mode and Deepgram Nova-3 in Speaker Detection Mode, delivering high word-level accuracy on clear recordings. Output fidelity is highest with minimal cross-talk and clean microphone input; heavy background noise or overlapping speakers can introduce occasional word errors, so we recommend reviewing critical quotes.",
  },
  {
    question: "Do you use my meeting data to train your AI?",
    answer:
      "No. MeetMind AI does not use your meeting data, transcripts, or uploaded audio to train or fine-tune AI models. Uploaded audio and video files are stored only temporarily in ephemeral server storage during preprocessing and deleted immediately after transcription finishes. Transcript text is sent to Groq or NVIDIA NIM under commercial API terms solely to generate your summaries, action items, and chat replies.",
  },
  {
    question: "Which languages does MeetMind AI support?",
    answer:
      "Our Whisper transcription engine supports over 40 languages including English, Spanish, French, German, Portuguese, Italian, Dutch, Japanese, Korean, Chinese, Hindi, Tamil, Telugu, Marathi, Bengali, Arabic, and Russian with automatic language detection. You can also select your preferred output language for generated summaries and translate transcripts directly inside the viewer.",
  },
  {
    question: "Can I use MeetMind AI with Zoom, Google Meet, and Teams?",
    answer:
      "Yes. MeetMind AI works with any video conferencing platform without sending an intrusive meeting bot into your live call. Simply record locally or via your platform (MP3, WAV, M4A, MP4, WEBM, MOV, or AVI up to 100MB) and upload the file whenever you are ready.",
  },
  {
    question: "What is the difference between Fast Mode and Speaker Detection Mode?",
    answer:
      "Fast Mode uses Whisper-large-v3-turbo for rapid, low-latency transcription ideal for single-speaker voice memos, lectures, and quick syncs. Speaker Detection Mode routes audio through Deepgram Nova-3 to perform speaker diarization, labeling distinct speakers across multi-person meetings and interviews.",
  },
  {
    question: "How long are uploaded audio files and transcripts retained?",
    answer:
      "Original audio and video files are deleted from our temporary processing server immediately after transcription completes. Your generated transcripts, executive summaries, decisions, and action items remain encrypted in your Supabase account so you can search and export them until you delete a meeting or close your account.",
  },
  {
    question: "What happens if I delete a meeting?",
    answer:
      "When you delete a meeting from your history—or use the Delete All option—those transcript, summary, decision, and action item rows are permanently removed from our active PostgreSQL database. We do not retain hidden soft-deleted copies of your meeting notes.",
  },
  {
    question: "How do the Free plan and Pro plan work?",
    answer:
      "Every new account receives 3 complimentary meetings with full access to transcription, summaries, action items, and exports—no credit card required. Upgrading to Pro is a one-time ₹299 payment via Razorpay that unlocks 100 meetings, unlimited AI meeting chat, and priority processing without recurring subscription charges.",
  },
  {
    question: "How is payment data handled with Razorpay?",
    answer:
      "All Pro plan checkouts are processed inside Razorpay's PCI-DSS compliant gateway supporting UPI, cards, and netbanking. MeetMind AI never collects or stores your card numbers or UPI PINs; we only store your Razorpay order ID, payment ID, and cryptographic signature verification status.",
  },
  {
    question: "Can I export my meeting notes to Notion, Slack, or Jira?",
    answer:
      "Yes. Every processed meeting can be exported with one click as structured Markdown (.md) or plain text (.txt), and individual summaries or action-item checklists can be copied cleanly into Slack channels, Notion pages, or Jira/Linear sprint boards.",
  },
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background">
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
                    FAQ
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Everything you need to know about how MeetMind AI transcribes
            recordings, handles privacy and Razorpay billing, and integrates
            with your workflow.
          </p>
        </div>

        <div className="space-y-6 mb-16">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-card-border bg-surface p-6 sm:p-8"
            >
              <h2 className="text-xl font-semibold text-foreground mb-3">
                {faq.question}
              </h2>
              <p className="text-muted leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-16">
          <Link
            href="/help-center"
            className="rounded-xl border border-card-border bg-surface p-5 hover:bg-foreground/5 transition-colors"
          >
            <h3 className="font-semibold text-foreground mb-1 text-sm">
              Help Center &rarr;
            </h3>
            <p className="text-xs text-muted">
              File limits, formats, and troubleshooting steps.
            </p>
          </Link>
          <Link
            href="/security"
            className="rounded-xl border border-card-border bg-surface p-5 hover:bg-foreground/5 transition-colors"
          >
            <h3 className="font-semibold text-foreground mb-1 text-sm">
              Security Architecture &rarr;
            </h3>
            <p className="text-xs text-muted">
              TLS, AES-256, RLS policies, and data deletion.
            </p>
          </Link>
          <Link
            href="/legal/privacy"
            className="rounded-xl border border-card-border bg-surface p-5 hover:bg-foreground/5 transition-colors"
          >
            <h3 className="font-semibold text-foreground mb-1 text-sm">
              Privacy Policy &rarr;
            </h3>
            <p className="text-xs text-muted">
              Full disclosures on data retention and cookies.
            </p>
          </Link>
        </div>

        {/* CTA Section */}
        <div className="text-center rounded-2xl border border-card-border bg-gradient-to-br from-surface to-surface/50 p-8 sm:p-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Ready to save time in your meetings?
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Stop taking manual notes and let AI handle transcription,
            decisions, and action items.
          </p>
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
