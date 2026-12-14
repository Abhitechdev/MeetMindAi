import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  alternates: {
    canonical: "/legal/privacy",
  },
  title: "Privacy Policy",
  description:
    "Learn how MeetMind AI collects, stores, and protects your audio uploads, Whisper transcripts, Razorpay billing data, and advertising cookie preferences.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <header className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-muted">
          Effective Date: 04 July 2026 &middot; Last Updated: 14 December 2026
        </p>
      </header>

      <div className="space-y-10 text-[15px] leading-relaxed text-foreground/85">
        <section>
          <p>
            MeetMind AI (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is
            committed to protecting your privacy. This Privacy Policy explains
            what information we collect, how we process uploaded media and
            transcriptions, how we handle Razorpay billing records, how Google
            AdSense uses advertising cookies on our public pages, and your
            rights regarding your information.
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
              <strong>Meeting data:</strong> Whisper and Deepgram transcripts,
              executive summaries, action items, decisions, and AI chat messages
              generated from your recordings.
            </li>
            <li>
              <strong>User prompts:</strong> questions and messages you send to
              the single-meeting or cross-meeting AI chat feature.
            </li>
            <li>
              <strong>Billing and subscription records:</strong> plan tier,
              meeting usage counts, and Razorpay transaction identifiers
              (order ID, payment ID, and cryptographic verification signature)
              when you upgrade to Pro.
            </li>
            <li>
              <strong>Analytics and advertising data:</strong> page views,
              session data, device information, and cookie identifiers collected
              by Google Analytics and Google AdSense on public pages.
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
            <li>Maintain site security, monitor performance, and support free educational content via Google AdSense on public pages.</li>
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
              <strong>Groq &amp; Deepgram APIs:</strong> speech-to-text
              transcription using Whisper-large-v3-turbo (Fast Mode) and
              Deepgram Nova-3 (Speaker Detection Mode).
            </li>
            <li>
              <strong>Groq &amp; NVIDIA NIM APIs:</strong> transcript text (not
              raw audio) is sent to these APIs running Llama 3.3 70B models for
              summarization, extraction, translation, and chat. See our{" "}
              <Link
                href="/legal/ai-transparency"
                className="underline underline-offset-2 hover:text-foreground transition-colors"
              >
                AI Transparency
              </Link>{" "}
              page for details.
            </li>
            <li>
              <strong>Razorpay Billing Data:</strong> subscription upgrades
              (such as the ₹299 one-time Pro plan) are processed securely by
              Razorpay. Razorpay collects your chosen payment method details
              (UPI, card, or netbanking) directly within its PCI-DSS compliant
              checkout interface. MeetMind AI never receives or stores raw
              credit/debit card numbers, CVV codes, or banking credentials—we
              only store the Razorpay order ID, payment ID, signature
              verification status, and your updated plan entitlement.
            </li>
            <li>
              <strong>Google Analytics:</strong> anonymized usage analytics to
              understand how visitors navigate our public website and blog.
            </li>
            <li>
              <strong>Google AdSense &amp; Advertising Cookies:</strong> We use
              Google AdSense to serve advertisements on our public marketing
              and blog pages (ads are never loaded inside authenticated
              workspace pages).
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
            4. Uploaded Audio/Video &amp; Whisper Transcription Handling
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Ephemeral Media Processing:</strong> Uploaded audio and
              video files are stored only temporarily on our processing server
              while FFmpeg normalizes audio to 16kHz mono and streams chunks
              over encrypted TLS connections to Groq (Whisper) or Deepgram.
            </li>
            <li>
              <strong>Immediate Media Cleanup:</strong> MeetMind AI
              automatically deletes the temporary uploaded audio or video file
              from server disk immediately after transcription finishes (or if
              processing fails). We do not maintain a permanent archive of your
              raw audio or video recordings.
            </li>
            <li>
              <strong>Whisper &amp; LLM Subprocessors:</strong> Transcript text
              is sent to Groq or NVIDIA NIM APIs (Llama 3.3 70B) for
              summarization and chat responses. Data handling by third-party
              inference providers is governed by their respective commercial API
              terms and privacy policies.
            </li>
            <li>
              <strong>No Model Training:</strong> Your uploaded recordings,
              Whisper transcripts, summaries, and chat messages are never used
              by MeetMind AI to train or fine-tune any AI models.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            5. Data Storage and Retention
          </h2>
          <p className="mb-3">
            <strong>Whisper Transcriptions &amp; Meeting Notes:</strong> The
            generated transcript, executive summary, action items, decisions,
            and chat history are stored in your Supabase PostgreSQL account for
            as long as your account remains active so you can search, query, and
            export them. You can delete individual meetings or clear your entire
            meeting history at any time directly inside the application, which
            immediately removes those records from our database.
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
            We use industry-standard security measures including encrypted
            connections (HTTPS/TLS), AES-256 encryption at rest, secure
            authentication via Supabase, and PostgreSQL Row-Level Security
            (RLS) policies to ensure that users can only access their own
            meeting data. See our{" "}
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
