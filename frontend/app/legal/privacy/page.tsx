import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: {
    canonical: "/legal/privacy",
  },
  title: "Privacy Policy",
  description:
    "See how MeetMind AI handles recordings, transcripts, account and payment details, reviews and advertising cookies.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <header className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted">
          Effective Date: 04 July 2026 &middot; Last Updated: 24 December 2026
        </p>
      </header>

      <div className="space-y-10 text-[15px] leading-relaxed text-foreground/85">
        <section>
          <p>
            This policy explains what MeetMind AI collects when you use the site, which
            services receive your information and how to request access, corrections or
            deletion.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            1. Information We Collect
          </h2>
          <p className="mb-3">
            We collect the following categories of information when you use
            MeetMind AI:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Account information:</strong> name, email address, and
              authentication identifiers provided during sign-up via Supabase
              Auth (including Google OAuth).
            </li>
            <li>
              <strong>Uploaded audio and video files:</strong> meeting
              recordings (MP3, WAV, M4A, MP4, WEBM, MOV, AVI up to 100MB) you
              upload for transcription and analysis.
            </li>
            <li>
              <strong>Meeting data:</strong> transcripts, timed segments, summaries,
              action items, decisions, commitments and related information extracted from
              the recording.
            </li>
            <li>
              <strong>User prompts:</strong> questions and messages you send to
              the single-meeting or cross-meeting AI chat feature.
            </li>
            <li>
              <strong>Billing records:</strong> plan, usage, transaction amount,
              status, order and payment identifiers. We also receive a signature
              to verify the payment.
            </li>
            <li>
              <strong>Reviews and support:</strong> your review name, optional role,
              rating, title and comments can appear publicly after approval. We
              store the email and follow-up choice separately. The contact form
              sends your name, email, subject and message through Web3Forms.
            </li>
            <li>
              <strong>Analytics and advertising:</strong> page views, referral
              information, device details and cookie identifiers. Advertising cookies may
              be used on published blog articles when ads are enabled.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Preprocess, transcribe, and analyze your meeting recordings.</li>
            <li>Generate executive summaries, action items, and decision logs using AI.</li>
            <li>Provide the AI chat assistant for follow-up questions grounded in your transcripts.</li>
            <li>Manage your account, enforce plan quotas, and authenticate sessions.</li>
            <li>Process one-time Pro plan upgrades, verify payment signatures, and provide billing support via Razorpay.</li>
            <li>Monitor performance, respond to messages, moderate reviews and support the blog with advertising when enabled.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            3. Third-Party Services &amp; Google AdSense Disclosures
          </h2>
          <p className="mb-3">
            We rely on specialized third-party infrastructure and service
            providers to operate MeetMind AI:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Supabase:</strong> authentication, PostgreSQL database,
              and Row-Level Security (RLS) access control.
            </li>
            <li>
              <strong>Groq and Deepgram:</strong> Fast mode tries Groq Whisper first.
              Speaker detection tries Deepgram Nova-3 first. If the request fails, the
              other service may receive the file too.
            </li>
            <li>
              <strong>Groq or NVIDIA NIM:</strong> depending on configuration,
              we send text such as transcripts, questions and meeting notes for
              summaries, translation and chat. See our{" "}
              <Link
                href="/legal/ai-transparency"
                className="underline underline-offset-2 hover:text-foreground transition-colors"
              >
                AI Transparency
              </Link>{" "}
              page for details.
            </li>
            <li>
              <strong>Razorpay:</strong> checkout collects your payment details. MeetMind
              verifies the signature and order status before upgrading the plan. Our
              transaction records include your account ID, order ID, payment ID, provider,
              amount, plan, status and date.
            </li>
            <li>
              <strong>Analytics:</strong> Google Analytics and Vercel Analytics measure
              site usage. Vercel Speed Insights measures page performance. These tools are
              included in the shared site layout, including workspace pages.
            </li>
            <li>
              <strong>Google AdSense and advertising cookies:</strong> When advertising is
              enabled, published blog articles may include ads. The site uses a publisher
              ID for verification. Login, review and workspace pages do not request the
              AdSense script.
              <div className="mt-2 pl-4 border-l-2 border-white/10 space-y-2 text-sm text-foreground/80">
                <p>
                  Third-party vendors, including Google, use cookies to serve
                  ads based on a user&apos;s prior visits to this website or
                  other websites across the Internet.
                </p>
                <p>
                  Google&apos;s use of advertising cookies enables it and its
                  partners to serve ads to our visitors based on their visit to
                  MeetMind AI and/or other sites on the Internet.
                </p>
                <p>
                  Users may opt out of personalized advertising at any time by
                  visiting{" "}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-foreground transition-colors font-medium"
                  >
                    Google Ads Settings (adssettings.google.com)
                  </a>
                  . Alternatively, users can opt out of a third-party
                  vendor&apos;s use of cookies for personalized advertising by
                  visiting{" "}
                  <a
                    href="https://www.aboutads.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2 hover:text-foreground transition-colors font-medium"
                  >
                    www.aboutads.info
                  </a>
                  . For more details, see our{" "}
                  <Link
                    href="/legal/cookies-policy"
                    className="underline underline-offset-2 hover:text-foreground transition-colors font-medium"
                  >
                    Cookies Policy
                  </Link>
                  .
                </p>
              </div>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            4. What happens to your recording
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Temporary files:</strong> The server saves the upload to temporary
              disk. Some supported files under 24 MiB go directly to the transcription
              provider. Other files go through an attempted conversion to mono MP3. The
              original may be sent if conversion fails. An original video file can include
              a screen share.
            </li>
            <li>
              <strong>Cleanup:</strong> The server attempts to remove converted audio
              after transcription and the original upload when request processing ends,
              including on errors. The meeting record contains text and related data
              rather than a copy of the recording.
            </li>
            <li>
              <strong>Service providers:</strong> Deleting a local working file does not
              delete any provider logs. Provider terms and account settings govern how
              they handle requests.
            </li>
            <li>
              <strong>Model training:</strong> MeetMind AI does not use your recordings,
              meeting notes or questions to train its own models.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            5. Data Storage and Retention
          </h2>
          <p className="mb-3">
            <strong>Saved meetings:</strong> Supabase stores meeting records, including
            transcripts, segments, summaries, decisions and tasks. You can delete a
            meeting from History. Chat can send recent messages along with your question
            for context. Copies you download or share remain outside the app.
          </p>
          <p className="mb-3">
            <strong>Razorpay Billing Records:</strong> Transaction metadata
            (order ID, payment ID, plan upgrade status, and timestamp) is
            retained for accounting, fraud prevention, tax compliance, and refund
            verification purposes for as long as legally required.
          </p>
          <p>
            <strong>Account Deletion:</strong> If you request account deletion,
            all associated meeting transcripts, summaries, action items, and
            profile records are permanently removed within 30 days. Please note
            that deleting local temporary files or database records does not
            retroactively alter transient logs maintained by third-party
            inference or payment providers under their own retention schedules.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            6. Security
          </h2>
          <p>
            We use Supabase Auth to check sessions. Meeting requests use
            the signed-in user’s access token and rely on database access
            policies. See our{" "}
            <Link
              href="/security"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Security Architecture
            </Link>{" "}
            page for additional technical details.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            7. Your Rights
          </h2>
          <p className="mb-3">You have the right to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access the personal data and transcripts we hold about you.</li>
            <li>Request correction of inaccurate account or profile data.</li>
            <li>Delete individual meeting transcripts or request full deletion of your data and account.</li>
            <li>Export your meeting transcripts and summaries in Markdown or TXT format.</li>
            <li>Opt out of personalized advertising cookies via Google Ads Settings or www.aboutads.info.</li>
          </ul>
          <p className="mt-3">
            If you are located in the EU (GDPR), India (DPDP Act), or
            California (CCPA), you may exercise applicable statutory privacy
            rights by contacting us below.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            8. Children&apos;s Privacy
          </h2>
          <p>
            MeetMind AI is not intended for use by individuals under the age of
            16. We do not knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            9. Policy Updates
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Changes will
            be posted on this page with an updated &quot;Last Updated&quot;
            date. Continued use of the service after changes constitutes
            acceptance of the updated policy.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            10. Contact
          </h2>
          <p>
            For privacy-related questions, data export inquiries, or deletion
            requests, contact us at{" "}
            <a
              href="mailto:meetmindai.help@zohomail.in"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              meetmindai.help@zohomail.in
            </a>{" "}
            or visit our{" "}
            <Link
              href="/contact"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              Contact Page
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
