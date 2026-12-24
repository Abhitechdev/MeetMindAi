import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: '/legal/ai-transparency',
  },
  title: "AI Transparency",
  description:
    "Understand how MeetMind AI uses artificial intelligence, what models power it, and how your data flows through the system.",
};

export default function AITransparencyPage() {
  return (
    <>
      <header className="mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
          AI Transparency
        </h1>
        <p className="text-sm text-muted">
          Effective Date: 04 July 2026 &middot; Last Updated: 24 December 2026
        </p>
      </header>

      <div className="space-y-10 text-[15px] leading-relaxed text-foreground/85">
        <section>
          <p>
            MeetMind AI uses artificial intelligence to transcribe meeting
            recordings, generate summaries, extract action items, and answer
            follow-up questions. This page explains how AI is used, what models
            power the service, and how your data flows through the system.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            1. AI Models Used
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Whisper Large v3 Turbo via Groq</strong> is the first choice for Fast transcription.
            </li>
            <li>
              <strong>Deepgram Nova-3</strong> is the first choice for speaker detection.
              Numbered labels help distinguish voices without identifying the people. If
              transcription fails, either mode may try the other provider.
            </li>
            <li>
              <strong>Text analysis</strong> uses Groq or NVIDIA NIM according to the
              server configuration. The service can try another model if a request fails.
              It uses text for summaries, task extraction, translation and chat.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            2. Data Flow
          </h2>
          <p className="mb-4">
            Here is how your data moves through the system:
          </p>
          <div className="glass-card p-6 font-mono text-sm space-y-2">
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-accent-purple shrink-0" />
              <span>You upload an audio or video file</span>
            </div>
            <div className="pl-4 border-l border-card-border ml-[3px] py-1">
              <span className="text-muted text-xs">The server uses the original file or tries converting it to a mono MP3.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-accent-purple shrink-0" />
              <span>Speech recognition engine transcribes audio into timestamped text</span>
            </div>
            <div className="pl-4 border-l border-card-border ml-[3px] py-1">
              <span className="text-muted text-xs">The server sends transcript text to the configured language model.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-accent-purple shrink-0" />
              <span>The model drafts a summary, decisions and action items</span>
            </div>
            <div className="pl-4 border-l border-card-border ml-[3px] py-1">
              <span className="text-muted text-xs">MeetMind saves the transcript and results in Supabase.</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block w-2 h-2 rounded-full bg-accent-purple shrink-0" />
              <span>Results displayed in dashboard for review, chat, and export</span>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            3. AI Limitations
          </h2>
          <p className="mb-3">AI-generated outputs have inherent limitations:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Transcripts may contain errors, especially with accents,
              background noise, overlapping speakers, or technical terminology.
            </li>
            <li>
              Summaries, action items, and decisions are AI-interpreted and may
              miss context, misattribute statements, or include inaccuracies
              (sometimes called &quot;hallucinations&quot;).
            </li>
            <li>
              Chat responses are based on the transcript and summary, and may
              not accurately reflect what was discussed.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            4. Human Verification
          </h2>
          <p>
            Review the draft against the recording before acting on it. Check names,
            dates, figures and task owners. Some chat answers repeat the saved notes, so
            asking the same question again may repeat an earlier error.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            5. Data and Model Training
          </h2>
          <p>
            MeetMind AI does not train models on your meetings. We send media and text to
            outside providers for processing. Their handling of requests and logs depends
            on their service terms and account settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            6. Use Restrictions
          </h2>
          <p>
            MeetMind AI is designed for meeting analysis and productivity. It
            is not intended for, and should not be relied upon for, medical
            diagnosis, legal advice, financial decisions, or any other
            professional advice requiring certified expertise.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            7. Reporting Issues
          </h2>
          <p>
            If you encounter an incorrect, misleading, or harmful AI output,
            please report it to{" "}
            <a
              href="mailto:meetmindai.help@zohomail.in"
              className="underline underline-offset-2 hover:text-foreground transition-colors"
            >
              meetmindai.help@zohomail.in
            </a>
            . Include the meeting ID and a description of the issue so we can
            investigate.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            8. Responsible AI
          </h2>
          <p>
            Get permission before recording or sharing a meeting. For sensitive
            discussions, check whether your organization allows outside transcription and
            text processing before uploading a file.
          </p>
        </section>
      </div>
    </>
  );
}
