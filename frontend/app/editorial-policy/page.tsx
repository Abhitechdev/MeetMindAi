import Link from "next/link";
import GradientBackground from "@/app/components/gradient-background";

export const metadata = {
  title: "Editorial Policy | MeetMind AI",
  description:
    "Learn about MeetMind AI's editorial standards, single-maintainer engineering review process, advertising independence, technical fact-checking, and AI usage disclosures.",
  alternates: {
    canonical: "/editorial-policy",
  },
};

export default function EditorialPolicyPage() {
  return (
    <main className="relative min-h-[100dvh]">
      <GradientBackground />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <nav className="mb-8 text-sm text-muted">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Editorial Policy</span>
        </nav>

        <div className="glass-card p-8 md:p-12 mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            Editorial Policy &amp; Content Standards
          </h1>
          <p className="text-sm text-muted mb-6">
            Effective Date: 04 July 2026 &middot; Last Updated: 14 December 2026
          </p>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            At MeetMind AI, we hold our documentation, educational articles,
            benchmark comparisons, and product guides to rigorous standards of
            technical accuracy, transparency, and practical utility for
            engineers, researchers, and distributed teams.
          </p>

          <div className="space-y-8 text-muted leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                1. Authentic Single-Maintainer Review Process
              </h2>
              <p>
                MeetMind AI is developed and maintained by founder and lead
                developer <strong>Abhishek</strong>. Every public page—including
                engineering blog articles, Help Center troubleshooting guides,
                API reference documentation, and release notes—passes through a
                direct, accountable verification workflow:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Problem-First Outlining:</strong> Articles and guides
                  are structured around real operational challenges in speech
                  recognition, audio preprocessing, meeting summarization, and
                  privacy compliance rather than generic keyword targets.
                </li>
                <li>
                  <strong>Codebase Verification:</strong> Every technical claim
                  regarding Whisper-large-v3-turbo, Deepgram Nova-3 diarization,
                  Llama 3.3 70B inference, FFmpeg 16kHz conversion, file size
                  limits (100MB), or Supabase Row-Level Security is vetted
                  directly against the active codebase by Abhishek.
                </li>
                <li>
                  <strong>Primary Source Citations:</strong> References to
                  external papers, open-source runtimes (such as CTranslate2 or
                  Silero VAD), and regulatory frameworks (GDPR, India DPDP Act)
                  are checked against official documentation before publication.
                </li>
                <li>
                  <strong>Scheduled Maintenance Updates:</strong> Whenever
                  models, upload limits, pricing tiers, or security controls
                  change, affected guides and changelogs are revised with an
                  updated timestamp.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                2. Responsible AI Assistance Disclosure
              </h2>
              <p>
                Because we build AI productivity tooling, we maintain clear
                boundaries around how language models are used in creating our
                educational resources:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Structural Drafting &amp; Editing:</strong> Language
                  models may assist with outline structuring, grammar checks,
                  and readability improvements on long-form technical explainers.
                </li>
                <li>
                  <strong>Human Engineering Authority:</strong> No content is
                  published unreviewed. Architectural diagrams, code snippets,
                  limitations, and benchmark caveats are written, tested, and
                  approved by a human developer to prevent synthetic filler or
                  hallucinated specifications.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                3. Product Documentation Grounding
              </h2>
              <p>
                We do not publish fabricated customer testimonials, inflated
                accuracy guarantees, or unverified feature claims. If a
                capability (such as self-serve developer API keys) is in active
                planning rather than live in production, it is explicitly marked
                as <em>&quot;Roadmap&quot;</em> or <em>&quot;Planned&quot;</em>.
                All primary product pages reflect currently deployed software.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                4. Advertising Independence &amp; Monetization Disclosure
              </h2>
              <p>
                To keep our technical blog and educational guides freely
                accessible without paywalls, MeetMind AI displays contextual and
                personalized advertisements via <strong>Google AdSense</strong>{" "}
                on public informational pages (ads are never injected inside
                authenticated meeting workspaces). MeetMind AI does not accept
                sponsored blog posts, paid tool placements, or undisclosed
                affiliate rankings. Editorial opinions and competitor
                comparisons remain completely independent of advertising
                revenue.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                5. Feedback &amp; Corrections Policy
              </h2>
              <p>
                We welcome technical feedback, bug reports, and correction
                requests from readers and users. If you spot an inaccuracy or
                outdated specification anywhere on MeetMind AI, please write to{" "}
                <a
                  href="mailto:meetmindai.help@zohomail.in"
                  className="text-purple-400 hover:underline"
                >
                  meetmindai.help@zohomail.in
                </a>{" "}
                with the page URL and details. Verified corrections are
                applied promptly and reflected in the article&apos;s updated
                date.
              </p>
            </section>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/authors/abhishek"
            className="glass-card px-6 py-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
          >
            Meet the Founder (Abhishek) &rarr;
          </Link>
          <Link
            href="/about"
            className="glass-card px-6 py-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
          >
            About MeetMind AI &rarr;
          </Link>
          <Link
            href="/legal/privacy"
            className="glass-card px-6 py-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
          >
            Privacy &amp; AdSense Disclosures &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
