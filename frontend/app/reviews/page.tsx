import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ReviewForm } from "./review-form";
import { ReviewsList } from "./reviews-list";

export const metadata: Metadata = {
  title: "Early User Feedback & Reviews | MeetMind AI",
  description:
    "Read transparent early user feedback, learn how MeetMind AI moderates authentic reviews, and share your experience testing our AI meeting assistant.",
  alternates: {
    canonical: "/reviews",
  },
};

export default async function ReviewsPage() {
  const supabase = await createClient();

  const { data: reviews } = await supabase
    .from("reviews")
    .select("id, name, rating, title, review, role, avatar_url, verified_user, created_at")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  const validReviews = reviews || [];

  const totalReviews = validReviews.length;
  const averageRating =
    totalReviews > 0
      ? (validReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
      : "—";

  const distribution = {
    5: 0,
    4: 0,
    3: 0,
    2: 0,
    1: 0,
  };
  validReviews.forEach((r) => {
    if (r.rating >= 1 && r.rating <= 5) {
      distribution[r.rating as keyof typeof distribution]++;
    }
  });

  return (
    <div className="flex-1 py-16 lg:py-24 max-w-7xl mx-auto px-6 w-full">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-6">
          Early User Feedback &amp; Reviews
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          MeetMind AI collects genuine, unedited feedback from engineers,
          academic researchers, students, and product leads testing our Whisper
          transcription and Llama 3.3 summarization pipeline. We never publish
          synthetic testimonials or paid placements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
        <div className="lg:col-span-4 lg:col-start-1">
          <div className="bg-surface/30 border border-card-border rounded-2xl p-6 sm:p-8 sticky top-24">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Review Summary
            </h2>

            <div className="flex items-end gap-4 mb-8">
              <div className="text-5xl font-bold text-foreground">
                {averageRating}
              </div>
              <div className="pb-1">
                <div className="text-sm text-muted font-medium mb-1">
                  {totalReviews > 0 ? "out of 5" : "No ratings yet"}
                </div>
                <div className="text-xs text-muted/80">
                  {totalReviews > 0
                    ? `Based on ${totalReviews} approved reviews`
                    : "Awaiting first user review"}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = distribution[star as keyof typeof distribution];
                const percentage =
                  totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <div className="w-12 text-sm font-medium text-foreground text-right">
                      {star} star
                    </div>
                    <div className="flex-1 h-2.5 rounded-full bg-background border border-card-border overflow-hidden">
                      <div
                        className="h-full bg-accent transition-all duration-500 rounded-full"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <div className="w-10 text-xs text-muted text-right">
                      {percentage}%
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ReviewForm />
        </div>
      </div>

      <div className="border-t border-card-border pt-16 mt-8 mb-20">
        <h2 className="text-3xl font-bold text-foreground mb-10 text-center">
          User Experiences
        </h2>
        <ReviewsList initialReviews={validReviews} />
      </div>

      {/* Review Moderation & Transparency Policy */}
      <section className="border-t border-card-border pt-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
          How MeetMind AI Collects &amp; Verifies Feedback
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-muted leading-relaxed">
          <div className="rounded-2xl border border-card-border bg-surface/40 p-6">
            <h3 className="font-semibold text-foreground mb-2">
              1. Spam &amp; Honeypot Filtering
            </h3>
            <p>
              All submitted reviews pass server-side validation, length checks,
              and rate limiting (one submission per browser session every 15
              minutes) to prevent automated spam while keeping feedback open to
              real testers.
            </p>
          </div>
          <div className="rounded-2xl border border-card-border bg-surface/40 p-6">
            <h3 className="font-semibold text-foreground mb-2">
              2. Honest Moderation Standards
            </h3>
            <p>
              Reviews enter a pending queue solely to filter abusive language,
              malicious links, or duplicate spam. Constructive criticism—such as
              notes on speaker diarization accuracy or upload size limits—is
              published alongside positive reviews.
            </p>
          </div>
          <div className="rounded-2xl border border-card-border bg-surface/40 p-6">
            <h3 className="font-semibold text-foreground mb-2">
              3. Privacy of Reviewer Details
            </h3>
            <p>
              Your email address is stored separately from public review tables
              and is never displayed publicly. If you check the follow-up box,
              founder Abhishek may reach out to resolve reported bugs. See our{" "}
              <Link
                href="/editorial-policy"
                className="text-accent-blue underline hover:text-foreground"
              >
                Editorial Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/legal/privacy"
                className="text-accent-blue underline hover:text-foreground"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
