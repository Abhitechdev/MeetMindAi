import Link from "next/link";
import Image from "next/image";
import GradientBackground from "@/app/components/gradient-background";

export const metadata = {
  title: "About the Author | Abhishek - Founder of MeetMind AI",
  description:
    "Abhishek is the founder and developer of MeetMind AI and creator of AbhiTech Decoded. Learn about his engineering work on Whisper transcription, LLMs, and privacy-first meeting intelligence.",
  alternates: {
    canonical: "/authors/abhishek",
  },
};

const authoredGuides = [
  {
    href: "/blog/how-meetmind-ai-works",
    title: "How MeetMind AI turns an uploaded recording into meeting notes",
    desc: "Follow the recording through conversion, transcription, summarization and storage.",
  },
  {
    href: "/blog/faster-whisper-explained",
    title: "How to time a faster-whisper transcription properly",
    desc: "Measure model setup and transcription separately in a local Python example.",
  },
  {
    href: "/blog/ai-meeting-assistant-privacy-recording-guide",
    title: "Before you record a meeting, tell people where the audio will go",
    desc: "An invitation, a script for the call and a plan for anyone who prefers written notes.",
  },
];

export default function AbhishekAuthorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abhishek",
    jobTitle: "Founder & Developer",
    image: "https://www.meetmindai.co.in/images/abhishek-kumar.jpg",
    worksFor: {
      "@type": "Organization",
      name: "MeetMind AI",
      url: "https://www.meetmindai.co.in",
    },
    url: "https://www.meetmindai.co.in/authors/abhishek",
    description:
      "Abhishek is the founder and developer of MeetMind AI and the creator of AbhiTech Decoded. He created MeetMind AI to help users save time by automatically transcribing meeting recordings, generating AI-powered summaries, identifying action items, and organizing key decisions.",
    knowsAbout: [
      "Artificial Intelligence",
      "Speech-to-Text Transcription",
      "Whisper Models",
      "Large Language Models",
      "Next.js & FastAPI Product Development",
      "Meeting Productivity Systems",
    ],
  };

  return (
    <main className="relative min-h-[100dvh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GradientBackground />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        {/* Header Breadcrumb */}
        <nav className="mb-8 text-sm text-muted flex items-center gap-2">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-foreground">Authors</span>
          <span>/</span>
          <span className="text-foreground font-medium">Abhishek</span>
        </nav>

        {/* Profile Card */}
        <div className="glass-card p-8 md:p-12 mb-12 rounded-2xl border border-card-border/80 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-8">
            <div className="relative h-28 w-28 md:h-32 md:w-32 rounded-2xl overflow-hidden border-2 border-accent-purple/50 shadow-xl shrink-0 group">
              <Image
                src="/images/abhishek-kumar.jpg"
                alt="Abhishek - Founder & Lead Developer of MeetMind AI"
                fill
                sizes="(max-width: 768px) 112px, 128px"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
            <div>
              <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-2">
                Founder &amp; Chief Architect
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Abhishek
              </h1>
              <p className="text-base bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent font-semibold mt-1">
                Founder &amp; Lead Developer &middot; MeetMind AI (AbhiTech
                Decoded)
              </p>
              <p className="text-sm text-muted mt-1">
                Full-Stack AI Engineer &amp; Technical Educator
              </p>
            </div>
          </div>

          <div className="space-y-6 text-muted leading-relaxed">
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              About the Founder &amp; Author
            </h2>
            <p className="text-base leading-relaxed">
              Abhishek is the founder and lead developer of{" "}
              <strong>MeetMind AI</strong> and the creator of{" "}
              <strong>AbhiTech Decoded</strong>. He built MeetMind to help people find
              decisions and follow-up tasks in recordings after a meeting.
            </p>
            <p className="text-base leading-relaxed">
              MeetMind processes uploaded files. Fast mode starts with Groq Whisper, while
              speaker detection starts with Deepgram Nova-3. A language model uses the
              transcript to draft notes for review.
            </p>
            <p className="text-base leading-relaxed">
              The site uses Next.js for the interface, FastAPI for processing, Supabase
              for sign-in and saved meetings, and Razorpay for one-time upgrades.
            </p>

            <h2 className="text-2xl font-bold text-foreground tracking-tight pt-4">
              Editorial Standards &amp; Authorship
            </h2>
            <p className="text-base leading-relaxed">
              Abhishek is responsible for the blog and product guides. The editorial
              policy explains the use of AI assistance, fictional examples and technical
              checks.
            </p>
            <p className="text-base leading-relaxed">
              Questions, technical corrections, or collaboration inquiries can
              be sent directly to{" "}
              <a
                href="mailto:meetmindai.help@zohomail.in"
                className="text-accent-purple hover:underline font-medium"
              >
                meetmindai.help@zohomail.in
              </a>{" "}
              or submitted through the{" "}
              <Link
                href="/contact"
                className="text-accent-purple hover:underline font-medium"
              >
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Selected Technical Articles */}
        <section className="mb-12">
          <h2 className="text-xl font-bold text-foreground mb-4">
            Featured Technical Guides by Abhishek
          </h2>
          <div className="space-y-3">
            {authoredGuides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="glass-card p-5 block hover:bg-foreground/5 transition-colors rounded-xl"
              >
                <h3 className="font-semibold text-foreground mb-1 text-sm">
                  {guide.title} &rarr;
                </h3>
                <p className="text-xs text-muted">{guide.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Navigation CTAs */}
        <div className="grid sm:grid-cols-2 gap-4">
          <Link
            href="/about"
            className="glass-card p-6 block hover:bg-foreground/5 transition-colors rounded-xl"
          >
            <h3 className="font-semibold text-foreground mb-1">
              About MeetMind AI &rarr;
            </h3>
            <p className="text-xs text-muted">
              Read our mission, core principles, and technical architecture.
            </p>
          </Link>
          <Link
            href="/editorial-policy"
            className="glass-card p-6 block hover:bg-foreground/5 transition-colors rounded-xl"
          >
            <h3 className="font-semibold text-foreground mb-1">
              Editorial Policy &rarr;
            </h3>
            <p className="text-xs text-muted">
              Learn how we research, write, and verify content for quality.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
