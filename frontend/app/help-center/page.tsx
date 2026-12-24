import type { Metadata } from "next";
import Link from "next/link";
import {
  LifeBuoy,
  Mic,
  ShieldCheck,
  FileText,
  HelpCircle,
  Upload,
  CheckCircle2,
} from "lucide-react";
import GradientBackground from "../components/gradient-background";

export const metadata: Metadata = {
  title: "Help Center & Technical Specifications | MeetMind AI",
  description:
    "Comprehensive Help Center for MeetMind AI. Explore supported audio/video formats, 100MB file limits, Fast vs Speaker Detection modes, privacy practices, and troubleshooting guides.",
  alternates: {
    canonical: "https://www.meetmindai.co.in/help-center",
  },
};

const troubleshootingRows = [
  {
    symptom: "Upload rejected before processing starts",
    cause: "File exceeds the 100MB limit or uses an unsupported container.",
    fix: "Convert video recordings (MP4/MOV) to audio-only MP3 or M4A (64–128 kbps mono) using FFmpeg or VLC, then re-upload.",
  },
  {
    symptom: "Transcript misses speaker switches",
    cause: "The initial result may omit labels, or the provider may not have returned them.",
    fix: "Reopen the meeting in History with timestamps visible. For a new recording choose speaker detection before processing.",
  },
  {
    symptom: "Summary missing or incomplete on very short clips",
    cause: "The clip may have too little audible discussion or the summary request may have failed.",
    fix: "Check the saved transcript and listen to the original before trying again.",
  },
  {
    symptom: "Free plan limit reached notification",
    cause: "Account has used all 3 complimentary meeting credits.",
    fix: "Check your saved meetings in History. A one-time Pro upgrade raises the limit to 100, including existing meetings.",
  },
];

export default function HelpCenterPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <GradientBackground />

      <div className="relative z-10 mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav className="flex text-sm text-muted mb-8" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li>
              <Link href="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
            </li>
            <li>
              <div className="flex items-center">
                <span className="mx-2 text-muted">/</span>
                <span className="text-foreground font-medium" aria-current="page">
                  Help Center
                </span>
              </div>
            </li>
          </ol>
        </nav>

        {/* Title */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Help Center &amp; Technical Guides
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Step-by-step setup documentation, supported audio and video
            specifications, transcription mode comparisons, privacy controls, and
            troubleshooting workflows for MeetMind AI.
          </p>
        </div>

        {/* Technical Category Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="glass-card p-6 flex flex-col">
            <Mic className="h-8 w-8 text-accent-purple mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">
              Supported File Formats
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Upload recordings in{" "}
              <strong>MP3, WAV, M4A, MP4, WEBM, MOV, and AVI</strong>. Maximum
              file size per upload is <strong>100MB</strong> on both Free and
              Pro plans. Some files go to the provider unchanged. If you only want to send
              audio, remove the video before upload.
            </p>
          </div>

          <div className="glass-card p-6 flex flex-col">
            <FileText className="h-8 w-8 text-accent-blue mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">
              Transcription Modes
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              <strong>Fast transcription</strong> tries Groq Whisper first.
              <strong>Speaker detection</strong> tries Deepgram Nova-3 first. If
              transcription fails, the server can try the other provider.
            </p>
          </div>

          <div className="glass-card p-6 flex flex-col">
            <ShieldCheck className="h-8 w-8 text-emerald-400 mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">
              Data Privacy &amp; Security
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              The server attempts to delete temporary uploads after processing. Your
              transcript and notes are saved separately. Only upload recordings you have
              permission to share with the processing services.
            </p>
          </div>
        </div>

        {/* Step-by-Step Quickstart Guide */}
        <section className="glass-card p-8 md:p-10 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Upload className="h-6 w-6 text-accent-purple" />
            <h2 className="text-2xl font-bold text-foreground">
              Quickstart: Processing Your First Meeting
            </h2>
          </div>
          <ol className="space-y-4 text-sm text-muted leading-relaxed list-decimal pl-5">
            <li>
              <strong className="text-foreground">Sign in with Google:</strong>{" "}
              Visit the{" "}
              <Link
                href="/login"
                className="text-accent-blue underline hover:text-foreground"
              >
                Login page
              </Link>{" "}
              to create your workspace with 3 complimentary meeting credits. No
              bot joins your live video calls.
            </li>
            <li>
              <strong className="text-foreground">
                Prepare Your Recording:
              </strong>{" "}
              Export or save your Zoom, Google Meet, Microsoft Teams, or voice
              memo recording in a supported format up to 100 MB. For a large video, try
              exporting just the audio.
            </li>
            <li>
              <strong className="text-foreground">
                Select Output Language &amp; Mode:
              </strong>{" "}
              In{" "}
              <Link
                href="/meeting/new"
                className="text-accent-blue underline hover:text-foreground"
              >
                New Meeting
              </Link>
              , select Fast transcription or Speaker detection and choose English Output or Original Language Output for the notes.
            </li>
            <li>
              <strong className="text-foreground">
                Review, Query &amp; Export:
              </strong>{" "}
              Check the transcript, names, decisions and task owners. Ask a follow-up
              question in chat or download Markdown or plain text. Both downloads include
              the transcript.
            </li>
          </ol>
        </section>

        {/* Detailed Technical Specs & Troubleshooting Section */}
        <div className="space-y-8 mb-16">
          <div className="glass-card p-8 md:p-10">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Frequently Asked Technical Questions
            </h2>

            <div className="space-y-6 text-sm text-muted leading-relaxed">
              <div>
                <h3 className="font-semibold text-foreground text-base mb-1">
                  What happens if my file exceeds 100MB?
                </h3>
                <p>
                  The uploader rejects files over 100 MB. Try extracting the audio to a
                  separate file. Check its size and listen for quiet voices before
                  uploading.
                </p>
              </div>

              <div className="pt-4 border-t border-card-border">
                <h3 className="font-semibold text-foreground text-base mb-1">
                  How fast is processing?
                </h3>
                <p>
                  Processing time depends on file size, recording length, network speed
                  and service availability. If an error appears, check History for a saved
                  meeting before uploading again.
                </p>
              </div>

              <div className="pt-4 border-t border-card-border">
                <h3 className="font-semibold text-foreground text-base mb-1">
                  What languages are supported?
                </h3>
                <p>
                  The service tries to detect the language. Choose English or the detected
                  language for notes. Unknown language codes default to English. The
                  transcript viewer can request an English translation.
                </p>
              </div>

              <div className="pt-4 border-t border-card-border">
                <h3 className="font-semibold text-foreground text-base mb-1">
                  How do I delete my recordings or account data?
                </h3>
                <p>
                  The server attempts to clean up temporary files when processing
                  ends. You can delete individual meeting records from your{" "}
                  <Link
                    href="/history"
                    className="text-accent-blue underline hover:text-foreground"
                  >
                    History
                  </Link>{" "}
                  tab, or request complete account deletion via{" "}
                  <Link
                    href="/contact"
                    className="text-accent-blue underline hover:text-foreground"
                  >
                    Support
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Troubleshooting Matrix */}
          <div className="glass-card p-8 md:p-10">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              Common Issues &amp; Resolutions
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-card-border">
                    <th className="py-3 px-4 font-semibold text-foreground">
                      Issue
                    </th>
                    <th className="py-3 px-4 font-semibold text-foreground">
                      Likely Cause
                    </th>
                    <th className="py-3 px-4 font-semibold text-foreground">
                      Recommended Fix
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border text-muted">
                  {troubleshootingRows.map((row) => (
                    <tr key={row.symptom}>
                      <td className="py-3.5 px-4 font-medium text-foreground align-top">
                        {row.symptom}
                      </td>
                      <td className="py-3.5 px-4 align-top">{row.cause}</td>
                      <td className="py-3.5 px-4 align-top flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{row.fix}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass-card p-8 sm:p-12 text-center border-purple-500/20 bg-purple-500/5">
          <LifeBuoy className="mx-auto h-10 w-10 text-purple-400 mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Have additional technical questions?
          </h2>
          <p className="text-sm text-muted mb-6 max-w-xl mx-auto">
            Contact founder Abhishek directly for assistance with audio
            workflows, billing inquiries, or technical support.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue px-6 py-3 text-sm font-semibold text-white shadow-sm hover:scale-[1.02] transition-transform"
            >
              Contact Support
            </Link>
            <Link
              href="/faq"
              className="inline-flex items-center justify-center rounded-xl bg-surface border border-card-border px-6 py-3 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
            >
              <HelpCircle className="w-4 h-4 mr-2" />
              View Full FAQ
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
