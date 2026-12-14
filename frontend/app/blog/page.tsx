import Link from "next/link";
import { Metadata } from "next";
import { getAllArticles } from "../../lib/mdx";
import GradientBackground from "../components/gradient-background";

export const metadata: Metadata = {
  alternates: {
    canonical: "/blog",
  },
  title: "MeetMind AI Blog | AI Productivity & Meeting Intelligence",
  description:
    "Read the latest insights on AI meeting assistants, productivity tips, Whisper transcription technology, and how to optimize your business communication.",
  openGraph: {
    title: "MeetMind AI Blog | AI Productivity & Meeting Intelligence",
    description:
      "Read the latest insights on AI meeting assistants, productivity tips, and how to optimize your business communication.",
    type: "website",
  },
};

export default async function BlogIndex() {
  const articles = getAllArticles();

  return (
    <main className="relative min-h-screen pb-24">
      <GradientBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16">
        <header className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">
            MeetMind AI <span className="gradient-text">Insights</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Discover actionable advice, deep technical dives, and engineering
            guides on speech-to-text transcription, Whisper pipelines, LLM
            summarization, and meeting productivity.
          </p>
          <p className="text-sm text-muted max-w-2xl mx-auto mt-4">
            Written and technically verified against our active codebase by{" "}
            <Link
              href="/authors/abhishek"
              className="text-foreground underline underline-offset-4 hover:text-accent-blue transition-colors"
            >
              Abhishek
            </Link>{" "}
            under our{" "}
            <Link
              href="/editorial-policy"
              className="text-foreground underline underline-offset-4 hover:text-accent-blue transition-colors"
            >
              Editorial Policy
            </Link>
            . Explore{" "}
            <Link
              href="/features"
              className="text-foreground underline underline-offset-4 hover:text-accent-blue transition-colors"
            >
              product features
            </Link>{" "}
            or{" "}
            <Link
              href="/how-it-works"
              className="text-foreground underline underline-offset-4 hover:text-accent-blue transition-colors"
            >
              how MeetMind AI works
            </Link>
            .
          </p>
        </header>

        {/* Structured JSON-LD for the Blog List */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Blog",
              name: "MeetMind AI Blog",
              url: "https://www.meetmindai.co.in/blog",
              description: metadata.description,
              blogPost: articles.map((article) => ({
                "@type": "BlogPosting",
                headline: article.title,
                url: `https://www.meetmindai.co.in/blog/${article.slug}`,
                datePublished: article.publishedAt,
                dateModified: article.updatedAt || article.publishedAt,
                author: {
                  "@type": "Person",
                  name: article.author,
                  url: "https://www.meetmindai.co.in/authors/abhishek",
                },
              })),
            }),
          }}
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="glass-card glass-card-hover flex flex-col justify-between p-6 rounded-2xl overflow-hidden relative group"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted mb-4">
                  <span className="px-2 py-1 rounded-full bg-accent-purple/10 text-accent-purple font-medium">
                    {article.category}
                  </span>
                  <time dateTime={article.publishedAt}>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </time>
                  <span>&middot;</span>
                  <span>{article.readingTime}</span>
                </div>

                <h2 className="text-xl font-semibold text-foreground mb-3 leading-snug group-hover:text-accent-blue transition-colors">
                  <Link href={`/blog/${article.slug}`} className="focus:outline-none">
                    <span className="absolute inset-0" aria-hidden="true" />
                    {article.title}
                  </Link>
                </h2>

                <p className="text-sm text-muted line-clamp-3">{article.description}</p>
              </div>

              <div className="mt-6 flex items-center justify-between text-sm font-medium">
                <span className="text-xs text-muted">By {article.author}</span>
                <span className="inline-flex items-center text-accent-blue">
                  Read Article
                  <svg
                    className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
