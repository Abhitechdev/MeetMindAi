import type { Metadata } from "next";
import Link from "next/link";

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
      "Names, dates and numbers are worth checking against the recording. Background noise, accents and overlapping voices can change what appears in the transcript.",
  },
  {
    question: "Do you use my meeting data to train your AI?",
    answer:
      "MeetMind does not train its own models on your meetings. External providers process media and text to produce the transcript, notes and chat replies. Their terms and account settings govern how they handle requests.",
  },
  {
    question: "Which languages does MeetMind AI support?",
    answer:
      "The transcription service detects the spoken language. Choose English Output or Original Language Output for the summary. If the language code is unrecognized, the app defaults to English. The viewer can also request an English translation of a non-English transcript.",
  },
  {
    question: "Can I use MeetMind AI with Zoom, Google Meet, and Teams?",
    answer:
      "Yes. MeetMind AI works with any video conferencing platform without sending an intrusive meeting bot into your live call. Simply record locally or via your platform (MP3, WAV, M4A, MP4, WEBM, MOV, or AVI up to 100MB) and upload the file whenever you are ready.",
  },
  {
    question: "What is the difference between Fast Mode and Speaker Detection Mode?",
    answer:
      "Fast mode starts with Groq Whisper. Speaker detection starts with Deepgram Nova-3 and requests numbered speaker labels. An error may trigger a retry with the other provider. Open the saved transcript in History with timestamps visible to check available labels.",
  },
  {
    question: "How long are uploaded audio files and transcripts retained?",
    answer:
      "The server attempts to remove temporary recordings when processing ends. Transcripts, summaries and related notes are saved separately in Supabase. You can delete saved meetings from History.",
  },
  {
    question: "What happens if I delete a meeting?",
    answer:
      "Deleting a meeting removes the saved meeting record. The app cannot remove copies you downloaded or shared. Provider logs and payment records have separate retention policies.",
  },
  {
    question: "How do the Free plan and Pro plan work?",
    answer:
      "Free accounts have a limit of three saved meetings. A one-time ₹299 Pro upgrade increases that limit to 100, including existing meetings. The same upload and chat rate limits apply on both plans.",
  },
  {
    question: "How is payment data handled with Razorpay?",
    answer:
      "Razorpay handles checkout. The server verifies the payment and records the order ID, payment ID, amount, plan, account, date and status. Use the order or payment ID for billing questions.",
  },
  {
    question: "Can I export my meeting notes to Notion, Slack, or Jira?",
    answer:
      "You can download Markdown or plain text and copy reviewed excerpts into your own tools. Both formats contain the transcript. Check the file before sharing it. MeetMind does not automatically create tickets or post to channels.",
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
      <script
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
              File processing, access controls and deletion.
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
