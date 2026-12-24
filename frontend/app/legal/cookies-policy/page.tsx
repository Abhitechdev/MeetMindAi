import type { Metadata } from "next";
import Link from "next/link";
import { Cookie, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description:
    "Learn how MeetMind AI uses cookies for authentication, session management, Google Analytics, Razorpay checkout, and Google AdSense personalized advertising.",
  openGraph: {
    title: "Cookies Policy | MeetMind AI",
    description:
      "Learn how MeetMind AI uses cookies and how to opt out of personalized advertising.",
    url: "https://www.meetmindai.co.in/legal/cookies-policy",
    siteName: "MeetMind AI",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/legal/cookies-policy",
  },
};

export default function CookiesPolicyPage() {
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
                  <span className="text-muted-foreground">Legal</span>
                </div>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="mx-2 text-muted-foreground">&rsaquo;</span>
                  <span className="text-foreground font-medium" aria-current="page">
                    Cookies Policy
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-12 w-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <Cookie className="h-6 w-6" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Cookies Policy
          </h1>
        </div>
        <p className="text-sm text-muted mb-8">
          Effective Date: 04 July 2026 &middot; Last Updated: 24 December 2026
        </p>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-muted leading-relaxed">
            This page explains how sign-in, reviews, checkout, analytics and optional blog
            advertising use cookies, and where you can change your preferences.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">
            What Are Cookies?
          </h2>
          <p className="text-muted leading-relaxed">
            Cookies are small text files stored on your browser or device when
            you visit a website. First-party cookies are set directly by
            MeetMind AI to keep your workspace signed in, while third-party
            cookies are set by integrated services such as Google Analytics,
            Google AdSense, and Razorpay.
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-10 mb-4">
            How We Use Cookies
          </h2>
          <p className="text-muted leading-relaxed mb-6">
            Cookies keep you signed in, support checkout and help measure site usage.
            After a review submission, the site sets a cookie for 15 minutes to limit
            repeat submissions from the same browser. When blog ads are enabled, Google
            and its partners may also use advertising cookies.
          </p>

          <div className="space-y-6">
            <div className="rounded-xl border border-card-border bg-surface p-6">
              <h3 className="text-xl font-medium text-foreground flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                Authentication Cookies (Essential)
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                These strictly necessary cookies are set by our authentication
                infrastructure partner, Supabase, when you sign in. They store
                cryptographically signed session tokens so that only you can
                access your private meeting transcripts, action items, and
                summaries. Without these cookies, signed-in workspace features
                cannot operate.
              </p>
            </div>

            <div className="rounded-xl border border-card-border bg-surface p-6">
              <h3 className="text-xl font-medium text-foreground flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-blue-500"></span>
                Session &amp; Payment Security Cookies (Essential)
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                We use session cookies and local preferences (such as theme
                selection) to preserve your UI state across page transitions.
                When you initiate a Pro upgrade checkout, Razorpay may also set
                strictly necessary security and anti-fraud cookies inside its
                payment modal to verify the transaction securely. MeetMind AI
                never stores raw payment card numbers or UPI PINs.
              </p>
            </div>

            <div className="rounded-xl border border-card-border bg-surface p-6">
              <h3 className="text-xl font-medium text-foreground flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-orange-500"></span>
                Google Analytics (Performance)
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Google Analytics runs across the site, including workspace pages. It can
                use cookies to measure visits, page views and referral sources. We also
                use Vercel Analytics and Speed Insights for traffic and performance
                reporting.
              </p>
            </div>

            <div className="rounded-xl border border-card-border bg-surface p-6">
              <h3 className="text-xl font-medium text-foreground flex items-center gap-2 mb-3">
                <span className="h-2 w-2 rounded-full bg-purple-500"></span>
                Advertising &amp; Third-Party Cookies (Google AdSense)
              </h3>
              <div className="text-sm text-muted space-y-3 leading-relaxed">
                <p>
                  Only published blog articles can request the Google AdSense script, and
                  only when advertising is enabled. The publisher verification tag alone
                  does not display ads.
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    Third-party vendors, including Google, use cookies to serve
                    ads based on a user&apos;s prior visits to this website
                    (MeetMind AI) or other websites across the Internet.
                  </li>
                  <li>
                    Google&apos;s use of advertising cookies enables it and its
                    partners to serve ads to users based on their visit to our
                    site and/or other sites on the Internet.
                  </li>
                  <li>
                    Users may opt out of personalized advertising at any time by
                    visiting{" "}
                    <a
                      href="https://adssettings.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-blue underline hover:text-foreground transition-colors"
                    >
                      Google Ads Settings (https://adssettings.google.com)
                    </a>
                    .
                  </li>
                  <li>
                    Alternatively, users can opt out of a third-party
                    vendor&apos;s use of cookies for personalized advertising by
                    visiting{" "}
                    <a
                      href="https://www.aboutads.info"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent-blue underline hover:text-foreground transition-colors"
                    >
                      www.aboutads.info
                    </a>
                    .
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-foreground mt-12 mb-4">
            Meeting files and payments
          </h2>
          <p className="text-muted leading-relaxed mb-4">
            Meeting recordings and transcripts are not saved in cookies.
            The server uses temporary files for transcription and saves
            meeting notes in Supabase. Razorpay handles checkout.
            For details about storage and deletion, see our{" "}
            <Link
              href="/legal/privacy"
              className="text-accent-blue underline hover:text-foreground transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-10 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start gap-3">
            <Info className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-200/80 m-0">
              <strong>Managing Cookies:</strong> Most web browsers allow you to
              block or clear cookies in browser settings. Note that disabling
              essential authentication cookies prevents signing in to your
              MeetMind AI workspace. You can adjust personalized ad preferences
              anytime via{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                adssettings.google.com
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground"
              >
                www.aboutads.info
              </a>
              .
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center border-t border-card-border pt-16">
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
