"use client";

import { useState } from "react";

const DEMO_DATA = {
  transcript: `[00:00:05] Anika: Friday is the staff preview. Are we ready to invite customers too?
  [00:00:18] Sam: Let’s wait until Monday. Support needs the weekend to check the sign-up form.
  [00:00:32] Anika: Agreed. I’ll pause the email. Can you test the form on mobile?
  [00:00:41] Sam: Yes. I’ll post the results for support on Friday.
  [00:00:58] Anika: Thanks. We’ll only send customer invitations after support signs off.`,
  executiveSummary: "Staff can try the new sign-up form on Friday. Monday is the earliest date for customer invitations, and support needs to approve the form first.",
  keyDecisions: [
    "Keep Friday’s preview open to staff only.",
    "Wait until at least Monday for customer invitations.",
    "Get support approval before sending the email."
  ],
  actionItems: [
    "Anika to pause the customer email.",
    "Sam to test the sign-up form on mobile.",
    "Sam to share test results with support on Friday."
  ],
  nextSteps: [
    "Review the mobile test results.",
    "Confirm support approval.",
    "Revisit the invitation date on Monday."
  ],
  chatSample: [
    { q: "Who can try the form on Friday?", a: "The Friday preview is for staff only." },
    { q: "When can we invite customers?", a: "Monday at the earliest, once support approves the form." }
  ]
};

interface TabItem {
  id: "summary" | "decisions" | "actions" | "transcript" | "chat";
  label: string;
  icon: string;
  count?: number;
  activeColor: string;
}

const TABS: TabItem[] = [
  { id: "summary", label: "Executive Summary", icon: "📝", activeColor: "bg-purple-500" },
  { id: "decisions", label: "Key Decisions", icon: "⚡", count: DEMO_DATA.keyDecisions.length, activeColor: "bg-amber-500" },
  { id: "actions", label: "Action Items", icon: "✅", count: DEMO_DATA.actionItems.length, activeColor: "bg-emerald-500" },
  { id: "transcript", label: "Sample Transcript", icon: "🎙️", activeColor: "bg-blue-500" },
  { id: "chat", label: "AI Assistant Chat", icon: "🧠", activeColor: "bg-indigo-500" },
];

type TabId = TabItem["id"];

export default function InteractiveSampleViewer() {
  const [activeTab, setActiveTab] = useState<TabId>("summary");

  return (
    <section className="my-16 max-w-4xl mx-auto px-4 sm:px-6">
      <div className="glass-card p-6 md:p-8 border-purple-500/20">
        {/* Header Title + Demo Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-card-border">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Interactive Sample Output Viewer</h2>
            <p className="text-sm text-muted mt-1">Follow a fictional release discussion from transcript to follow-up tasks.</p>
          </div>
          <div className="shrink-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
            Demo Example Output (Illustrative)
          </div>
        </div>

        {/* Tab Selection — Sleek scrollable or single-row flex to prevent orphaned buttons */}
        <div className="relative mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none sm:grid sm:grid-cols-5 sm:pb-0">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 sm:shrink px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? `${tab.activeColor} text-white shadow-sm ring-1 ring-white/20`
                      : "bg-surface/80 text-muted hover:text-foreground hover:bg-surface border border-card-border"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? "bg-white/20 text-white" : "bg-card-border text-muted"}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="rounded-xl bg-surface/50 border border-card-border p-6 min-h-[220px]">
          {activeTab === "summary" && (
            <div className="space-y-4 animate-fade-in-up">
              <h3 className="text-xs font-semibold text-purple-400 tracking-wide">AI Executive Summary</h3>
              <p className="text-sm text-foreground/80 leading-relaxed">{DEMO_DATA.executiveSummary}</p>
              
              {/* Structured Vertical Next Steps List */}
              <div className="pt-4 border-t border-card-border">
                <h4 className="text-xs font-semibold text-foreground/90 mb-2.5">Next Steps</h4>
                <ul className="space-y-2">
                  {DEMO_DATA.nextSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-muted">
                      <span className="flex items-center justify-center w-4 h-4 rounded-full bg-purple-500/10 text-purple-400 font-mono text-[10px] font-semibold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === "decisions" && (
            <div className="space-y-3 animate-fade-in-up">
              <h3 className="text-xs font-semibold text-amber-400 tracking-wide">Key Decisions Recorded</h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {DEMO_DATA.keyDecisions.map((d, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                    <span className="leading-relaxed">{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "actions" && (
            <div className="space-y-3 animate-fade-in-up">
              <h3 className="text-xs font-semibold text-emerald-400 tracking-wide">Extracted Action Items</h3>
              <ul className="space-y-2 text-sm text-foreground/80">
                {DEMO_DATA.actionItems.map((a, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-emerald-400 font-bold shrink-0">✓</span>
                    <span className="leading-relaxed">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "transcript" && (
            <div className="space-y-3 animate-fade-in-up">
              <h3 className="text-xs font-semibold text-blue-400 tracking-wide">Whisper Speech-to-Text Output</h3>
              <pre className="text-xs text-muted whitespace-pre-wrap font-mono leading-relaxed bg-background/50 p-4 rounded-lg border border-card-border">
                {DEMO_DATA.transcript}
              </pre>
            </div>
          )}

          {activeTab === "chat" && (
            <div className="space-y-4 animate-fade-in-up">
              <h3 className="text-xs font-semibold text-indigo-400 tracking-wide">Context-Aware AI Chat Q&A</h3>
              <div className="space-y-3 text-xs">
                {DEMO_DATA.chatSample.map((c, i) => (
                  <div key={i} className="space-y-1.5">
                    <p className="font-semibold text-foreground">User: {c.q}</p>
                    <p className="text-muted bg-indigo-500/10 p-3 rounded-lg border border-indigo-500/20 leading-relaxed">
                      <strong className="text-indigo-300">MeetMind AI:</strong> {c.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
