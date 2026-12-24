import { Metadata } from "next";
import BentoFeatures from "../components/bento-features";
import GradientBackground from "../components/gradient-background";
import UIPreviewShowcase from "../components/ui-preview-showcase";

export const metadata: Metadata = {
  alternates: {
    canonical: '/features',
  },
  title: "Features - MeetMind AI",
  description: "Review timed transcripts, draft summaries, decisions and tasks. Ask questions about a saved meeting and export the notes.",
};

export default function FeaturesPage() {
  return (
    <main className="relative min-h-screen pt-24 pb-12 flex flex-col">
      <GradientBackground />
      
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex-1 w-full">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">
            Meeting transcripts and notes
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            See what you can check, copy and download after uploading a recording.
          </p>
        </div>
        
        {/* Real Production UI Showcase */}
        <div className="mb-20">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-foreground">Sample meeting</h2>
            <p className="text-xs text-muted mt-1">Explore a fictional example of meeting notes and chat.</p>
          </div>
          <UIPreviewShowcase />
        </div>

        <BentoFeatures />

        <div className="mt-24 space-y-20 text-muted max-w-4xl mx-auto">
          
          <section>
            <h2 className="text-3xl font-bold text-foreground mb-6">Detailed Feature Breakdown</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Automated Meeting Summaries</h3>
                <p className="leading-relaxed">
                  Start with the short summary. If the team discussed several dates, check
                  the last exchange about the deadline before you send the notes.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Timed transcripts</h3>
                <p className="text-muted leading-relaxed">
                  Search the transcript for a name or phrase and use the segment time to
                  find that passage in your original recording. Check technical terms and
                  overlapping speech by ear.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Action Item Extraction</h3>
                <p className="leading-relaxed">
                  Review the suggested tasks and confirm who accepted each one. Download a
                  Markdown checklist or mark tasks complete in the app.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-foreground mb-6">Enterprise & Business Use Cases</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">Sales & Discovery Calls</h3>
                <p className="text-sm">Search for a budget or date and check any conditions before adding it to a sales record.</p>
              </div>
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">Product & Engineering Syncs</h3>
                <p className="text-sm">Capture technical decisions, architecture choices, and sprint planning action items without slowing down the conversation. Export structured Markdown notes and action items for your team boards.</p>
              </div>
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">User Research Interviews</h3>
                <p className="text-sm">Generate timestamped transcripts of user interviews. Use our AI Chat Assistant to query across the interview (&quot;What did they say about the onboarding flow?&quot;) to extract insights directly.</p>
              </div>
              <div className="glass-card p-6 rounded-2xl">
                <h3 className="text-lg font-semibold text-foreground mb-3">Executive Board Meetings</h3>
                <p className="text-sm">If recording and external processing are permitted, compare draft decisions with the approved minutes.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-foreground mb-6">MeetMind AI vs. Manual Workflows</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-card-border">
                    <th className="py-4 px-4 font-semibold text-foreground">Feature</th>
                    <th className="py-4 px-4 font-semibold text-foreground">MeetMind AI</th>
                    <th className="py-4 px-4 font-semibold text-foreground">Manual Note-Taking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-card-border">
                  <tr>
                    <td className="py-4 px-4">What to check</td>
                    <td className="py-4 px-4 text-green-400">Names, figures and speaker labels</td>
                    <td className="py-4 px-4 text-muted">Missing details and corrections</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4">First draft</td>
                    <td className="py-4 px-4 text-green-400">Automated transcript & summary generation</td>
                    <td className="py-4 px-4 text-muted">Written by a participant</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4">Searchability</td>
                    <td className="py-4 px-4 text-green-400">Search within a transcript or ask a question</td>
                    <td className="py-4 px-4 text-muted">Depends on where you keep notes</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-4">Action Items</td>
                    <td className="py-4 px-4 text-green-400">Automatically extracted checklist</td>
                    <td className="py-4 px-4 text-muted">Recorded by the note taker</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-foreground mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Do you support Zoom, Teams, and Google Meet?</h3>
                <p className="mt-2">Yes. You can upload the audio or video recording file from any of these platforms. We support MP3, WAV, M4A, MP4, WEBM, MOV, and AVI files up to 100MB.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What are the upload and meeting limits?</h3>
                <p className="mt-2">Uploads can be up to 100 MB each. You can save up to 3 meetings on Free or 100 on Pro.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">How does the AI Chat Assistant work?</h3>
                <p className="mt-2">Some questions return the saved summary or tasks. Others use the transcript and notes to generate an answer. Check important details against the recording.</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
