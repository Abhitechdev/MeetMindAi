import Link from "next/link";
import GradientBackground from "@/app/components/gradient-background";

export const metadata = {
  title: "Accessibility Statement | MeetMind AI",
  description:
    "Learn about MeetMind AI's commitment to WCAG 2.1 Level AA web accessibility, keyboard navigation, screen-reader landmarks, transcript readability, and feedback channels.",
  alternates: {
    canonical: "/accessibility",
  },
};

export default function AccessibilityStatementPage() {
  return (
    <main className="relative min-h-[100dvh]">
      <GradientBackground />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <nav className="mb-8 text-sm text-muted">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">
            Accessibility Statement
          </span>
        </nav>

        <div className="glass-card p-8 md:p-12 mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Accessibility Statement
          </h1>
          <p className="text-sm text-muted mb-6">
            Effective Date: 04 July 2026 &middot; Last Updated: 14 December 2026
          </p>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            MeetMind AI is committed to ensuring digital accessibility for
            people of all abilities. Beyond meeting web interface standards, our
            core product helps make spoken meetings accessible by turning audio
            and video discussions into structured, searchable text transcripts
            and clear summaries. We actively work toward{" "}
            <strong>WCAG 2.1 Level AA</strong> conformance across all public and
            workspace routes.
          </p>

          <div className="space-y-8 text-muted leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                1. Accessibility Measures Implemented
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Keyboard Navigation:</strong> All primary interactive
                  controls—including navigation links, mobile menu drawers,
                  file upload drop-zones, transcript search inputs, action-item
                  toggles, and theme switches—are reachable via standard{" "}
                  <code className="text-foreground">Tab</code>,{" "}
                  <code className="text-foreground">Enter</code>, and{" "}
                  <code className="text-foreground">Space</code> keyboard
                  interactions.
                </li>
                <li>
                  <strong>Visible Focus Indicators:</strong> High-contrast focus
                  rings (<code className="text-foreground">focus-visible:outline</code>)
                  are applied across buttons, links, and form fields so keyboard
                  navigation remains clearly visible in both dark and light
                  modes.
                </li>
                <li>
                  <strong>Semantic HTML &amp; Landmarks:</strong> Pages are
                  built with semantic HTML5 landmarks (
                  <code>&lt;main&gt;</code>, <code>&lt;nav&gt;</code>,{" "}
                  <code>&lt;header&gt;</code>, <code>&lt;footer&gt;</code>,{" "}
                  <code>&lt;section&gt;</code>, <code>&lt;article&gt;</code>)
                  and a logical heading hierarchy (<code>&lt;h1&gt;</code>{" "}
                  through <code>&lt;h3&gt;</code>) to support screen readers.
                </li>
                <li>
                  <strong>Skip-to-Content &amp; ARIA Separation:</strong>{" "}
                  Long-form blog pages include skip links to main article text,
                  and decorative or duplicated visual elements (such as the
                  second track of the homepage language marquee and decorative
                  SVG icons) are marked with{" "}
                  <code className="text-foreground">aria-hidden=&quot;true&quot;</code>{" "}
                  to prevent redundant screen-reader announcements.
                </li>
                <li>
                  <strong>Reduced Motion Support:</strong> CSS keyframe
                  animations respect system{" "}
                  <code className="text-foreground">prefers-reduced-motion</code>{" "}
                  preferences so users sensitive to motion are not subjected to
                  continuous animations.
                </li>
                <li>
                  <strong>Readable Typography &amp; Theme Contrast:</strong>{" "}
                  Body copy, metadata labels, and card containers maintain clear
                  foreground/background contrast across both light and dark
                  themes, with responsive scaling across mobile and desktop
                  viewports.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                2. Transcript &amp; Audio Accessibility Benefits
              </h2>
              <p>
                MeetMind AI&apos;s speech-to-text transcription and speaker
                diarization outputs serve as an accessibility aid for deaf and
                hard-of-hearing teammates, non-native speakers, and users who
                process information better in structured text. Generated
                transcripts include timestamps, searchable text, and one-click
                plain-text or Markdown downloads compatible with screen readers
                and braille displays.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                3. Known Limitations &amp; Ongoing Audits
              </h2>
              <p>
                While we aim for full WCAG 2.1 Level AA compliance, certain
                dynamic third-party components (such as embedded payment modals
                from Razorpay or live waveform visualizations) may exhibit minor
                ARIA or focus-trap quirks depending on browser and assistive
                technology combinations. We audit new UI components during every
                release cycle to resolve reported barriers promptly.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                4. Feedback, Accommodation &amp; Support
              </h2>
              <p>
                If you encounter an accessibility barrier on MeetMind AI, need
                documentation in an alternative format, or want to suggest an
                assistive-technology improvement, please email founder Abhishek
                at{" "}
                <a
                  href="mailto:meetmindai.help@zohomail.in"
                  className="text-purple-400 hover:underline"
                >
                  meetmindai.help@zohomail.in
                </a>
                . We aim to acknowledge accessibility inquiries within 24–48
                hours and prioritize verified fixes in upcoming releases.
              </p>
            </section>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/help-center"
            className="glass-card px-6 py-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
          >
            Help Center &amp; Product Specs &rarr;
          </Link>
          <Link
            href="/contact"
            className="glass-card px-6 py-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
          >
            Contact Support &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
