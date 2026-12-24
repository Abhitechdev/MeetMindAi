import Link from "next/link";
import GradientBackground from "@/app/components/gradient-background";

export const metadata = {
  title: "Editorial Policy | MeetMind AI",
  description:
    "How MeetMind AI documents product features, uses AI in writing, distinguishes examples from measurements and handles corrections.",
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
            Effective Date: 04 July 2026 &middot; Last Updated: 24 December 2026
          </p>
          <p className="text-lg text-muted mb-8 leading-relaxed">
            Our guides cover recording, transcription and follow-up work. Here’s how to
            tell which steps happen in MeetMind and which ones you’ll need to do yourself.
          </p>

          <div className="space-y-8 text-muted leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                1. Who publishes the guides
              </h2>
              <p>
                Abhishek, the founder and developer of MeetMind AI, is responsible for the
                product documentation and blog. The articles draw on the application code,
                provider documentation and worked examples.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                2. How we use AI
              </h2>
              <p>
                We use AI tools to draft and revise articles, compare descriptions
                with the code and check examples. Fictional conversations let us
                explain common mistakes without publishing private recordings.
                They do not represent customer feedback.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                3. Examples and test results
              </h2>
              <p>
                A worked example shows how to calculate a result. A measurement should
                identify the inputs, the method and what the test covered. For example, a
                check with simulated provider responses can show which service the app
                tries next. It cannot measure transcription accuracy.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                4. Advertising and editorial independence
              </h2>
              <p>
                The blog is free to read. Published articles may carry Google AdSense ads
                when enabled. Advertising does not determine the topics or conclusions of
                our guides. We do not accept paid tool rankings or sponsored blog posts.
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
                with the page URL, the passage in question and any supporting information.
                When an article changes, its updated date appears alongside the
                publication details.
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
