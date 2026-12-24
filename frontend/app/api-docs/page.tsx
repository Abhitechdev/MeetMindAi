import type { Metadata } from "next";
import Link from "next/link";
import { Terminal, Code, Key, Shield, Server } from "lucide-react";

export const metadata: Metadata = {
  title: "API Reference & Backend Architecture | MeetMind AI",
  description:
    "Explore MeetMind AI's FastAPI REST endpoints, Supabase JWT authentication flow, multipart upload schema, structured JSON outputs, and rate limits.",
  openGraph: {
    title: "API Reference & Backend Architecture | MeetMind AI",
    description:
      "Technical documentation for MeetMind AI's transcription, summarization, and meeting memory REST API.",
    url: "https://www.meetmindai.co.in/api-docs",
    siteName: "MeetMind AI",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://www.meetmindai.co.in/api-docs",
  },
};

const endpoints = [
  {
    method: "POST",
    path: "/process-meeting",
    summary:
      "Accepts file, output_language and mode as multipart form data. Checks the 100 MB limit, transcribes the file, requests a summary and saves meeting records to Supabase.",
  },
  {
    method: "GET",
    path: "/meetings",
    summary:
      "Returns the authenticated user's processed meeting list ordered by creation date, scoped by Supabase Row-Level Security.",
  },
  {
    method: "GET",
    path: "/meetings/{id}",
    summary:
      "Fetches a single meeting record including timestamped transcript segments, executive summary, decisions, and action items.",
  },
  {
    method: "POST",
    path: "/chat",
    summary:
      "Answers follow-up questions grounded in a specific meeting's transcript and summary context, accepting prior conversation history.",
  },
  {
    method: "POST",
    path: "/meeting-memory/query",
    summary:
      "Performs cross-meeting Q&A across the authenticated user's stored transcripts and decisions.",
  },
  {
    method: "GET",
    path: "/actions & /decisions",
    summary:
      "Returns tasks or decisions. PUT /actions/{id}/status updates a task using the status supplied in the request body.",
  },
  {
    method: "GET",
    path: "/usage",
    summary:
      "Returns current plan tier (Free or Pro), meetings used, total allowance (3 or 100), and remaining credits.",
  },
];

const statusCodes = [
  { code: "200 OK", desc: "Request succeeded and structured JSON payload returned." },
  { code: "400 Bad Request", desc: "Unsupported file extension or upload over 100 MB." },
  { code: "401 Unauthorized", desc: "Missing or invalid Supabase access token." },
  { code: "403 Forbidden", desc: "The meeting limit was reached (upgradeRequired is true), or the requested chat is inaccessible." },
  { code: "422 Unprocessable Entity", desc: "Required form fields are missing or the request body fails validation." },
  { code: "429 Too Many Requests", desc: "Upload requests are limited to five per minute per user on each server process." },
  { code: "500 Internal Server Error", desc: "Processing failed. Check History before retrying because a record may already have been saved." },
];

export default function ApiDocsPage() {
  return (
    <div className="min-h-screen bg-background">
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
                    API Reference
                  </span>
                </div>
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-8">
        <div className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-accent-purple/10 text-accent-purple border border-accent-purple/20 mb-4">
            <span>Architecture &amp; REST Specification</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
            MeetMind AI API Reference
          </h1>
          <p className="text-lg text-muted max-w-3xl leading-relaxed">
            These are the endpoints the MeetMind web app uses for uploads, transcription,
            meeting notes and chat. The examples use a signed-in account.
          </p>
        </div>

        {/* Auth & Architecture Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          <div className="rounded-2xl border border-card-border bg-surface p-6">
            <Terminal className="h-7 w-7 text-accent-purple mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">
              Multipart Ingestion
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Media uploads use standard{" "}
              <code className="text-foreground">multipart/form-data</code>{" "}
              accepting MP3, WAV, M4A, MP4, WEBM, MOV, and AVI files up to
              100 MB. The server attempts to remove temporary uploads when processing
              ends.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-6">
            <Key className="h-7 w-7 text-accent-blue mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">
              Supabase JWT Auth
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              The endpoints below require an{" "}
              <code className="text-foreground">
                Authorization: Bearer &lt;jwt&gt;
              </code>{" "}
              header with a Supabase access token. The app does not issue separate
              developer API keys or send outbound webhooks.
            </p>
          </div>

          <div className="rounded-2xl border border-card-border bg-surface p-6">
            <Shield className="h-7 w-7 text-emerald-400 mb-4" />
            <h2 className="text-lg font-bold text-foreground mb-2">
              Row-Level Isolation
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              The API validates the session and uses the supplied bearer token when
              querying Supabase. Access depends on database policies and the account
              filters used by each endpoint.
            </p>
          </div>
        </div>

        {/* Example Request */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Example: Process a Meeting Recording
          </h2>
          <p className="text-sm text-muted mb-4 leading-relaxed">
            Set <code className="text-foreground">mode</code> to{" "}
            <code className="text-foreground">fast</code> for Whisper or{" "}
            <code className="text-foreground">meeting</code> for Deepgram
            speaker detection. Either can retry with the other provider.
            Choose English or Original Language for{" "}
            <code className="text-foreground">output_language</code>.
          </p>
          <div className="rounded-xl border border-card-border overflow-hidden bg-[#0d1117] mb-6">
            <div className="bg-[#161b22] px-4 py-2 border-b border-card-border flex items-center gap-2">
              <Code className="h-4 w-4 text-muted" />
              <span className="text-xs font-mono text-muted">
                POST /process-meeting
              </span>
            </div>
            <div className="p-6 overflow-x-auto text-sm font-mono text-green-400">
              <pre>{`curl -X POST https://<api-host>/process-meeting \\
  -H "Authorization: Bearer YOUR_SUPABASE_ACCESS_TOKEN" \\
  -F "file=@/path/to/meeting.mp4" \\
  -F "output_language=English" \\
  -F "mode=fast"`}</pre>
            </div>
          </div>

          {/* Example JSON Response */}
          <div className="rounded-xl border border-card-border overflow-hidden bg-[#0d1117]">
            <div className="bg-[#161b22] px-4 py-2 border-b border-card-border flex items-center gap-2">
              <Server className="h-4 w-4 text-muted" />
              <span className="text-xs font-mono text-muted">
                200 OK — Example upload response
              </span>
            </div>
            <div className="p-6 overflow-x-auto text-sm font-mono text-blue-300">
              <pre>{`{
  "id": "8a4f2c10-9f41-4b57-9ad3-2abdf82ea9b4",
  "title": "Release check",
  "language": "English",
  "transcript": "The staging build is ready for testing.",
  "segments": [
    { "start": 0, "end": 3.2, "text": "The staging build is ready for testing." }
  ],
  "executiveSummary": "The team can test the staging build.",
  "decisions": [],
  "actionItems": [],
  "nextSteps": ["Test the staging build"],
  "tags": ["Release"],
  "sentiment": "Neutral",
  "priority": "Medium"
}`}</pre>
            </div>
          </div>
        </section>

        {/* Core Endpoints Table */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Core REST Endpoints
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-card-border bg-surface">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-card-border bg-surface/60">
                  <th className="py-3.5 px-4 font-semibold text-foreground">
                    Method
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-foreground">
                    Path
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-foreground">
                    Behavior
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border text-muted">
                {endpoints.map((ep) => (
                  <tr key={ep.path}>
                    <td className="py-3.5 px-4 font-mono text-xs font-bold text-accent-purple align-top">
                      {ep.method}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-foreground align-top whitespace-nowrap">
                      {ep.path}
                    </td>
                    <td className="py-3.5 px-4 leading-relaxed">{ep.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Error Codes */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            HTTP Status &amp; Error Handling
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {statusCodes.map((s) => (
              <div
                key={s.code}
                className="rounded-xl border border-card-border bg-surface p-4"
              >
                <div className="font-mono text-xs font-bold text-foreground mb-1">
                  {s.code}
                </div>
                <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <div className="text-center rounded-2xl border border-card-border bg-gradient-to-br from-surface to-surface/50 p-8 sm:p-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Explore the MeetMind AI Platform
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Try the web workspace free with 3 meetings or review our engineering
            architecture breakdown.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/blog/how-meetmind-ai-works"
              className="inline-flex items-center justify-center rounded-xl border border-card-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
            >
              Read Architecture Deep Dive
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue px-8 py-3.5 text-sm font-semibold text-white shadow-sm hover:scale-[1.03] transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
