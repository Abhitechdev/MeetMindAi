import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { Check, ShieldCheck, CreditCard } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing | MeetMind AI",
  description:
    "Simple, transparent pricing for MeetMind AI. Start free with 3 meetings or upgrade once via Razorpay for 100 meetings, unlimited AI chat, and priority processing.",
  openGraph: {
    title: "Pricing | MeetMind AI",
    description:
      "Simple, transparent pricing for MeetMind AI with no recurring subscription traps.",
    url: "https://www.meetmindai.co.in/pricing",
    siteName: "MeetMind AI",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/pricing",
  },
};

const comparisonRows = [
  {
    feature: "Meeting Processing Allowance",
    free: "3 Meetings",
    pro: "100 Meetings",
  },
  {
    feature: "Maximum File Size per Upload",
    free: "100 MB (MP3, WAV, M4A, MP4, WEBM, MOV, AVI)",
    pro: "100 MB (MP3, WAV, M4A, MP4, WEBM, MOV, AVI)",
  },
  {
    feature: "Fast Mode Transcription (Whisper Large v3 Turbo)",
    free: "Included",
    pro: "Included with Priority Queue",
  },
  {
    feature: "Speaker Detection Mode (Deepgram Nova-3 Diarization)",
    free: "Included",
    pro: "Included with Priority Queue",
  },
  {
    feature: "Executive Summary, Decisions & Action Items",
    free: "Included (Llama 3.3 70B)",
    pro: "Included (Llama 3.3 70B)",
  },
  {
    feature: "AI Meeting Chat & Cross-Meeting Memory",
    free: "Standard Access",
    pro: "Unlimited AI Chat",
  },
  {
    feature: "Markdown (.md) & Text (.txt) Export",
    free: "Included",
    pro: "Included",
  },
  {
    feature: "Billing Model",
    free: "₹0 — No card required",
    pro: "₹299 one-time payment via Razorpay",
  },
];

const pricingFaqs = [
  {
    q: "Is the Pro plan a recurring monthly subscription?",
    a: "No. MeetMind AI Pro is a single one-time payment of ₹299 processed securely through Razorpay. You receive an allowance of 100 meeting transcriptions and summaries without automatic recurring charges.",
  },
  {
    q: "What payment methods does Razorpay support?",
    a: "Razorpay supports UPI (Google Pay, PhonePe, Paytm, BHIM), credit and debit cards (Visa, Mastercard, RuPay), and major Indian netbanking providers. MeetMind AI never stores your card numbers or UPI credentials.",
  },
  {
    q: "What happens after I use my 3 free meetings?",
    a: "Your existing transcripts, executive summaries, action items, and decision logs remain accessible in your history. You can upgrade to the Pro plan at any time from the navigation bar or pricing modal to unlock 100 meetings.",
  },
  {
    q: "What is your refund policy?",
    a: "Refund requests are reviewed case by case within 7 days of purchase. If you experience a technical billing issue or duplicate charge, email meetmindai.help@zohomail.in with your Razorpay order ID or payment ID.",
  },
];

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MeetMind AI Pro Plan",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "100 AI meeting transcriptions, summaries, and action item extraction.",
    url: "https://www.meetmindai.co.in/pricing",
    publisher: {
      "@type": "Organization",
      name: "MeetMind AI",
    },
    offers: {
      "@type": "Offer",
      url: "https://www.meetmindai.co.in/pricing",
      priceCurrency: "INR",
      price: "299.00",
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Script
        id="pricing-schema"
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
                    Pricing
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Test MeetMind AI free with zero credit card required, or unlock 100
            meetings with a straightforward one-time Razorpay upgrade. Every
            plan includes Whisper speech-to-text, speaker diarization, and
            structured AI summaries.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {/* Free Plan */}
          <div className="rounded-3xl border border-card-border bg-surface p-8 xl:p-10 flex flex-col">
            <div>
              <h2 className="text-xl font-bold text-foreground">Free</h2>
              <p className="text-muted mt-2">
                Ideal for individuals evaluating automated meeting transcripts
                and summaries.
              </p>
            </div>
            <div className="mt-6 mb-8">
              <span className="text-5xl font-bold tracking-tight text-foreground">
                &#8377;0
              </span>
              <span className="text-muted block mt-1">
                no credit card required
              </span>
            </div>
            <Link
              href="/login"
              className="mt-4 mb-8 block w-full rounded-xl bg-white/5 hover:bg-white/10 px-3 py-3 text-center text-sm font-semibold text-foreground transition-colors border border-white/10"
            >
              Get Started Free
            </Link>
            <ul className="space-y-4 flex-1">
              <li className="flex gap-3 text-sm text-muted">
                <Check className="h-5 w-5 flex-shrink-0 text-foreground" />
                <span>3 Meetings limit (up to 100MB per file)</span>
              </li>
              <li className="flex gap-3 text-sm text-muted">
                <Check className="h-5 w-5 flex-shrink-0 text-foreground" />
                <span>Full Meeting History &amp; Search</span>
              </li>
              <li className="flex gap-3 text-sm text-muted">
                <Check className="h-5 w-5 flex-shrink-0 text-foreground" />
                <span>Executive AI Summary &amp; Decisions</span>
              </li>
              <li className="flex gap-3 text-sm text-muted">
                <Check className="h-5 w-5 flex-shrink-0 text-foreground" />
                <span>Action Items &amp; Markdown Export</span>
              </li>
            </ul>
          </div>

          {/* Pro Plan */}
          <div className="rounded-3xl border border-purple-500/30 bg-surface/50 p-8 xl:p-10 flex flex-col relative overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.1)]">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-accent-purple to-accent-blue px-4 py-1 text-xs font-bold text-white rounded-bl-lg">
              MOST POPULAR
            </div>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground">Pro</h2>
              <p className="text-muted mt-2">
                Built for professionals, researchers, and teams running regular
                calls.
              </p>
            </div>
            <div className="mb-6">
              <span className="text-5xl font-bold tracking-tight text-foreground">
                &#8377;299
              </span>
              <span className="text-muted block mt-1">
                one-time payment &middot; no recurring fees
              </span>
            </div>
            <Link
              href="/login"
              className="mt-4 mb-8 block w-full rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue hover:scale-[1.02] px-3 py-3 text-center text-sm font-semibold text-white transition-all shadow-sm"
            >
              Upgrade to Pro
            </Link>
            <ul className="space-y-4 flex-1">
              <li className="flex gap-3 text-sm text-foreground">
                <Check className="h-5 w-5 flex-shrink-0 text-accent-purple" />
                <span>
                  <strong>100</strong> Meetings allowance
                </span>
              </li>
              <li className="flex gap-3 text-sm text-foreground">
                <Check className="h-5 w-5 flex-shrink-0 text-accent-purple" />
                <span>Unlimited AI Meeting Chat &amp; Memory Queries</span>
              </li>
              <li className="flex gap-3 text-sm text-foreground">
                <Check className="h-5 w-5 flex-shrink-0 text-accent-purple" />
                <span>Priority Processing &amp; Speaker Diarization</span>
              </li>
              <li className="flex gap-3 text-sm text-foreground">
                <Check className="h-5 w-5 flex-shrink-0 text-accent-purple" />
                <span>Access to New Export &amp; Workflow Updates</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Plan Comparison Table */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Detailed Plan Comparison
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-card-border bg-surface">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-card-border bg-surface/60">
                  <th className="py-4 px-5 font-semibold text-foreground">
                    Capability
                  </th>
                  <th className="py-4 px-5 font-semibold text-foreground">
                    Free Plan
                  </th>
                  <th className="py-4 px-5 font-semibold text-foreground">
                    Pro Plan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border text-muted">
                {comparisonRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-foreground/[0.02]">
                    <td className="py-4 px-5 font-medium text-foreground">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5">{row.free}</td>
                    <td className="py-4 px-5 text-foreground/90">{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Billing & Security Assurance */}
        <section className="grid md:grid-cols-2 gap-6 mb-20">
          <div className="rounded-2xl border border-card-border bg-surface p-6">
            <div className="flex items-center gap-3 mb-3">
              <CreditCard className="h-5 w-5 text-accent-purple" />
              <h2 className="text-lg font-bold text-foreground">
                Secure Checkout via Razorpay
              </h2>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Payments are processed directly by Razorpay with cryptographic
              HMAC-SHA256 signature verification on our backend. MeetMind AI
              never sees or stores your debit/credit card numbers or banking
              credentials. See our{" "}
              <Link
                href="/legal/privacy"
                className="text-accent-blue underline hover:text-foreground"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/legal/terms"
                className="text-accent-blue underline hover:text-foreground"
              >
                Terms of Service
              </Link>{" "}
              for full billing details.
            </p>
          </div>
          <div className="rounded-2xl border border-card-border bg-surface p-6">
            <div className="flex items-center gap-3 mb-3">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-foreground">
                Privacy-First Media Processing
              </h2>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Both Free and Pro accounts receive identical privacy protections:
              raw uploaded audio and video files are deleted from temporary
              server disk immediately after transcription finishes, and private
              transcripts are never used to train AI models. Learn more on our{" "}
              <Link
                href="/security"
                className="text-accent-blue underline hover:text-foreground"
              >
                Security page
              </Link>
              .
            </p>
          </div>
        </section>

        {/* Pricing FAQ */}
        <section className="mb-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Billing &amp; Plan Questions
          </h2>
          <div className="space-y-4">
            {pricingFaqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-card-border bg-surface p-6"
              >
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {item.q}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Ready to save time in your meetings?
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
