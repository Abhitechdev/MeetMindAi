import type { Metadata } from "next";
import Link from "next/link";
import {
  Video,
  MessageSquare,
  FileText,
  CheckSquare,
  Download,
  Upload,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Integrations & Export Workflows | MeetMind AI",
  description:
    "Learn how to import recordings from Zoom, Google Meet, and Microsoft Teams into MeetMind AI and export structured Markdown notes and checklists into Slack, Notion, Jira, and Linear.",
  openGraph: {
    title: "Integrations & Export Workflows | MeetMind AI",
    description:
      "Export and copy structured meeting notes into Slack, Notion, Jira, and your team tools.",
    url: "https://www.meetmindai.co.in/integrations",
    siteName: "MeetMind AI",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/integrations",
  },
};

const integrations = [
  {
    name: "Zoom Recordings",
    description:
      "Upload Zoom local or cloud audio and video files (.mp4, .m4a) up to 100MB without inviting an external meeting bot into your call.",
    status: "File Import",
    icon: Video,
    color: "text-blue-400 bg-blue-500/10",
  },
  {
    name: "Google Meet",
    description:
      "Process Google Meet recording files (.mp4, .webm) downloaded from Google Drive to extract speaker-attributed transcripts and decisions.",
    status: "File Import",
    icon: Video,
    color: "text-emerald-400 bg-emerald-500/10",
  },
  {
    name: "Microsoft Teams",
    description:
      "Upload recordings and voice memos from Microsoft Teams meetings (.mp4, .wav, .m4a) for automated action-item extraction.",
    status: "File Import",
    icon: Upload,
    color: "text-indigo-400 bg-indigo-500/10",
  },
  {
    name: "Slack",
    description:
      "Copy cleanly formatted executive summaries, key decisions, and next steps to paste directly into team project channels.",
    status: "Copy & Share",
    icon: MessageSquare,
    color: "text-purple-400 bg-purple-500/10",
  },
  {
    name: "Notion",
    description:
      "Download structured Markdown (.md) meeting notes with headings, bulleted takeaways, and decision logs ready for Notion pages.",
    status: "Markdown Export",
    icon: FileText,
    color: "text-amber-400 bg-amber-500/10",
  },
  {
    name: "Jira & Linear",
    description:
      "Use extracted action items with owner context and priority levels to quickly populate sprint tickets and follow-up checklists.",
    status: "Checklist Export",
    icon: CheckSquare,
    color: "text-cyan-400 bg-cyan-500/10",
  },
];

const workflows = [
  {
    title: "1. Bot-Free Video Conferencing Import (Zoom, Meet, Teams)",
    body: "Unlike meeting bots that join calls as uninvited participants and trigger compliance warnings, MeetMind AI processes recordings asynchronously after your call ends. Download your local MP4, M4A, WAV, or WEBM file from Zoom, Google Drive, or Microsoft Teams and drop it into the uploader. For multi-speaker calls, toggle Speaker Detection Mode so Deepgram Nova-3 separates individual participants before summarization.",
  },
  {
    title: "2. Markdown (.md) & Plain Text (.txt) Documentation Sync",
    body: "Every processed meeting generates a structured Markdown document containing the meeting title, executive summary, timestamped transcript segments, decision log, and action-item checklist. Exporting as .md lets you drag or paste notes directly into Notion, Obsidian, GitHub Issues, or Confluence while preserving heading hierarchy and task checkboxes.",
  },
  {
    title: "3. Post-Meeting Distribution to Slack, Jira & Linear",
    body: "Once Llama 3.3 70B completes extraction, each action item is persisted as an independent task row with pending or completed status inside your workspace. Engineering and product leads can copy concise decision summaries straight into Slack threads or turn extracted tasks into Jira and Linear tickets without re-watching the recording.",
  },
];

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumbs */}
      <div className="border-b border-white/5 bg-surface/30">
        <div className="mx-auto max-w-5xl px-6 py-4 sm:px-8 lg:px-8">
          <nav className="flex text-sm text-muted" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 md:space-x-3">
              <li className="inline-flex items-center">
                <Link href="/" className="hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <div className="flex items-center">
                  <span className="mx-2 text-muted-foreground">&rsaquo;</span>
                  <span className="text-foreground font-medium" aria-current="page">
                    Integrations
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            Works Alongside Your Existing Tools
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            Import audio or video recordings from any conferencing platform and
            export structured Markdown summaries, decisions, and action items
            directly into your team&apos;s documentation and issue trackers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {integrations.map((integration) => {
            const Icon = integration.icon;
            return (
              <div
                key={integration.name}
                className="rounded-2xl border border-card-border bg-surface p-6 flex flex-col hover:border-foreground/20 transition-colors group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`h-12 w-12 rounded-xl flex items-center justify-center ${integration.color}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      integration.status === "File Import"
                        ? "bg-accent-blue/10 text-accent-blue border border-accent-blue/20"
                        : "bg-accent-purple/10 text-accent-purple border border-accent-purple/20"
                    }`}
                  >
                    {integration.status}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">
                  {integration.name}
                </h2>
                <p className="text-sm text-muted flex-1 leading-relaxed">
                  {integration.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Detailed Workflow Breakdown */}
        <section className="mb-20 space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <Download className="h-6 w-6 text-accent-purple" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Supported Import &amp; Export Workflows
            </h2>
          </div>
          <p className="text-sm text-muted max-w-3xl leading-relaxed">
            MeetMind AI emphasizes portable, open output formats rather than
            locking your notes inside a proprietary editor. Below is how teams
            connect recordings and exported notes to their daily stack today.
          </p>

          <div className="space-y-4">
            {workflows.map((wf) => (
              <div
                key={wf.title}
                className="rounded-2xl border border-card-border bg-surface p-6 sm:p-8"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {wf.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{wf.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Engineering Guides */}
        <div className="grid sm:grid-cols-2 gap-4 mb-16">
          <Link
            href="/blog/automated-meeting-workflows-jira-linear"
            className="rounded-xl border border-card-border bg-surface p-5 hover:bg-foreground/5 transition-colors"
          >
            <h3 className="font-semibold text-foreground mb-1 text-sm">
              Automated Meeting Workflows for Jira &amp; Linear &rarr;
            </h3>
            <p className="text-xs text-muted">
              Learn how structured JSON extraction maps meeting tasks to sprint
              backlogs.
            </p>
          </Link>
          <Link
            href="/api-docs"
            className="rounded-xl border border-card-border bg-surface p-5 hover:bg-foreground/5 transition-colors"
          >
            <h3 className="font-semibold text-foreground mb-1 text-sm">
              API Architecture &amp; Endpoints &rarr;
            </h3>
            <p className="text-xs text-muted">
              Inspect the backend REST endpoints and JSON payload schema.
            </p>
          </Link>
        </div>

        {/* CTA Section */}
        <div className="text-center rounded-2xl border border-card-border bg-gradient-to-br from-surface to-surface/50 p-8 sm:p-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Ready to streamline your post-meeting follow-ups?
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Upload your first meeting recording and export structured summaries
            and action items in seconds.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue px-8 py-4 text-base font-semibold text-white shadow-sm hover:scale-[1.03] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-purple"
          >
            Try MeetMind AI for free
          </Link>
        </div>
      </div>
    </div>
  );
}
