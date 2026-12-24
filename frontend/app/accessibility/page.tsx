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
            Effective Date: 04 July 2026 &middot; Last Updated: 24 December 2026
          </p>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            Our goal is to meet <strong>WCAG 2.1 Level AA</strong>. Here are some ways to
            navigate the site and review a recording as text.
          </p>

          <div className="space-y-8 text-muted leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                1. Accessibility Measures Implemented
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Keyboard navigation:</strong> Use Tab to move between controls.
                  With the upload area focused, press Enter or Space to choose a file.
                </li>
                <li>
                  <strong>Focus indicators:</strong> Look for a visible outline when you
                  move between navigation links and buttons with the keyboard.
                </li>
                <li>
                  <strong>Headings and landmarks:</strong> Screen reader users can
                  navigate article headings or jump to the navigation and footer
                  landmarks.
                </li>
                <li>
                  <strong>Skip links:</strong> Blog articles include a shortcut to the
                  article text. The repeated copy of the homepage language list is hidden
                  from screen readers.
                </li>
                <li>
                  <strong>Motion:</strong> The site includes styles for the reduced motion
                  preference. If an animation still interferes with reading, let us know
                  which page you were using.
                </li>
                <li>
                  <strong>Theme:</strong> Use the theme control in the navigation to
                  switch between light and dark backgrounds.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                2. Transcript &amp; Audio Accessibility Benefits
              </h2>
              <p>
                After processing, you can search the transcript and show or hide
                timestamps. Markdown and plain-text downloads include the transcript.
                Check important passages against the original recording. MeetMind does not
                provide live captions during a call.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                3. Known limitations
              </h2>
              <p>
                Keyboard and screen reader behavior may vary in the Razorpay checkout
                window. If you have trouble reaching a control, tell us which browser and
                assistive technology you use. Please leave out payment details.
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
