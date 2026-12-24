import { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ReviewForm } from "./review-form";
import { ReviewsList } from "./reviews-list";

export const metadata: Metadata = {
  title: "User feedback and reviews | MeetMind AI",
  description:
    "Share your experience with MeetMind AI, learn how reviews are moderated and see published feedback.",
  alternates: {
    canonical: "/reviews",
  },
};

export default async function ReviewsPage() {
  const supabase = await createClient();

  const { data: reviews, error } = await supabase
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
          MeetMind AI feedback and reviews
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          What went well, and what did you have to correct? Tell us which recording format
          or transcription mode you tried. Leave out private quotes, customer names and
          details from your meetings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
        <div className="lg:col-span-4 lg:col-start-1">
          <div className="bg-surface/30 border border-card-border rounded-2xl p-6 sm:p-8 sticky top-24">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {totalReviews ? "Review summary" : "Writing a helpful review"}
            </h2>
            {totalReviews === 0 ? (
              <p className="text-sm leading-relaxed text-muted">
                Describe one task you tried, the result you expected and what happened.
                For example, did you have to correct a speaker label or a deadline?
                Your rating and review can appear here after moderation.
              </p>
            ) : (
              <>
                <div className="flex items-end gap-4 mb-8">
                  <div className="text-5xl font-bold text-foreground">
                    {averageRating}
                  </div>
                  <div className="pb-1">
                    <div className="text-sm text-muted font-medium mb-1">
                      out of 5
                    </div>
                    <div className="text-xs text-muted/80">
                      Based on {totalReviews} approved {totalReviews === 1 ? "review" : "reviews"}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = distribution[star as keyof typeof distribution];
                    const percentage = Math.round((count / totalReviews) * 100);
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
              </>
            )}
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
        {error ? (
          <p className="text-center text-muted">Reviews are temporarily unavailable.</p>
        ) : (
          <ReviewsList initialReviews={validReviews} />
        )}
      </div>

      {/* Review Moderation & Transparency Policy */}
      <section className="border-t border-card-border pt-16 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
          How review moderation works
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-sm text-muted leading-relaxed">
          <div className="rounded-2xl border border-card-border bg-surface/40 p-6">
            <h3 className="font-semibold text-foreground mb-2">
              1. Spam &amp; Honeypot Filtering
            </h3>
            <p>
              The form checks your rating, email and review length. Reviews can contain 10
              to 2,000 characters. A browser cookie limits submissions to one every 15
              minutes.
            </p>
          </div>
          <div className="rounded-2xl border border-card-border bg-surface/40 p-6">
            <h3 className="font-semibold text-foreground mb-2">
              2. Honest Moderation Standards
            </h3>
            <p>
              Submitted reviews start as pending. Only approved reviews appear on this
              page and count toward the displayed rating. We welcome feedback on problems
              as well as features that worked for you.
            </p>
          </div>
          <div className="rounded-2xl border border-card-border bg-surface/40 p-6">
            <h3 className="font-semibold text-foreground mb-2">
              3. Privacy of Reviewer Details
            </h3>
            <p>
              The form stores your email and follow-up preference separately
              from your public review. Please keep contact details out of
              your review text. Read our{" "}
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
