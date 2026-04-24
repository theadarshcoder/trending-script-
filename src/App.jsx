import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';

const navItems = ['Workspace', 'Prompts', 'Insights', 'Library', 'Settings'];
const workflowTabs = ['Script Draft', 'Variations', 'Notes'];
const voiceModes = ['Balanced', 'Direct', 'Story-first'];
const trendTags = ['Cricket Updates', 'T20 World Cup', 'Creator Economy'];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function ScoreRing({ score }) {
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex h-36 w-36 items-center justify-center">
      <svg className="-rotate-90" width="144" height="144" viewBox="0 0 144 144">
        <circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="10"
        />
        <motion.circle
          cx="72"
          cy="72"
          r={radius}
          fill="none"
          stroke="#10b981"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="font-heading text-4xl font-extrabold tracking-tight text-slate-900">
          {score}
        </div>
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          score
        </div>
      </div>
    </div>
  );
}

function App() {
  const [activeNav, setActiveNav] = useState('Workspace');
  const [activeTab, setActiveTab] = useState('Script Draft');
  const [voiceMode, setVoiceMode] = useState('Balanced');
  const [hook, setHook] = useState(
    'Most creators lose viewers in the first two seconds because the opening line sounds generic.',
  );
  const [body, setBody] = useState(
    'Show the mistake first, explain why it happens, then give a simple fix the viewer can use immediately. Keep each sentence short enough to work as on-screen text.',
  );
  const [cta, setCta] = useState('Comment "HOOK" if you want the script template.');

  const analytics = useMemo(() => {
    const hookWords = hook.trim().split(/\s+/).filter(Boolean).length;
    const bodyWords = body.trim().split(/\s+/).filter(Boolean).length;
    const ctaWords = cta.trim().split(/\s+/).filter(Boolean).length;
    const totalWords = hookWords + bodyWords + ctaWords;
    const estimatedSeconds = clamp(Math.round(totalWords / 2.15), 20, 60);
    const retentionScore = clamp(
      Math.round(92 - Math.abs(hookWords - 12) * 2.7 - Math.max(bodyWords - 60, 0) * 0.55),
      48,
      95,
    );

    return {
      hookWords,
      bodyWords,
      ctaWords,
      totalWords,
      estimatedSeconds,
      retentionScore,
      recommendation:
        bodyWords > 62
          ? 'Trim one explanation sentence from the body to keep pacing tighter.'
          : 'Structure looks solid. The next gain is making the hook more specific.',
    };
  }, [body, cta, hook]);

  const suggestions = [
    'Open with the consequence first, then explain the reason in line two.',
    'Keep the middle section to one idea per sentence for better teleprompter flow.',
    'Use a CTA that promises a concrete reward instead of a generic follow request.',
  ];

  const diagnostics = [
    { label: 'Hook clarity', value: clamp(analytics.hookWords * 7, 46, 94) },
    { label: 'Pacing fit', value: clamp(100 - Math.max(analytics.bodyWords - 58, 0) * 3.2, 42, 95) },
    { label: 'CTA precision', value: clamp(analytics.ctaWords * 9, 38, 91) },
  ];

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-700">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-72 shrink-0 border-r border-slate-300 bg-white lg:flex lg:flex-col">
          <div className="border-b border-slate-300 px-6 py-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-sm font-bold text-white shadow-sm">
                H
              </div>
              <div>
                <div className="font-heading text-xl font-bold tracking-tight text-slate-900">
                  HookLab
                </div>
                  <div className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Script Workspace
                </div>
              </div>
            </div>
          </div>

          <nav className="space-y-1 px-4 py-5">
            {navItems.map((item) => {
              const active = item === activeNav;

              return (
                <button
                  key={item}
                  onClick={() => setActiveNav(item)}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                    active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span>{item}</span>
                  {active ? <span className="h-2 w-2 rounded-full bg-emerald-500" /> : null}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto p-4">
            <div className="rounded-3xl border border-slate-300 bg-slate-50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Workspace status
              </div>
              <div className="mt-2 font-heading text-lg font-bold tracking-tight text-slate-900">
                Draft assistant ready
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Keep the structure simple and let the AI suggestions sharpen the draft instead of replacing it.
              </p>
            </div>
          </div>
        </aside>

        <motion.main
          variants={container}
          initial="hidden"
          animate="show"
          className="grid flex-1 grid-cols-1 gap-6 p-4 md:p-6 xl:grid-cols-12 xl:gap-6 xl:p-8"
        >
          <motion.section variants={card} className="xl:col-span-8">
            <div className="rounded-[28px] border border-slate-300 bg-white shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)]">
              <div className="border-b border-slate-300 px-5 py-5 md:px-6">
                <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Creator Script Assistant
                    </div>
                    <h1 className="font-heading mt-2 text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                      New reel script
                    </h1>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                      Build your draft in the center, review AI feedback on the right, and keep the layout focused on actual writing instead of decorative effects.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Runtime
                      </div>
                      <div className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900">
                        {analytics.estimatedSeconds}s
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Total words
                      </div>
                      <div className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900">
                        {analytics.totalWords}
                      </div>
                    </div>
                    <div className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Draft type
                      </div>
                      <div className="mt-2 text-sm font-semibold text-slate-700">Short-form reel</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {workflowTabs.map((tab) => {
                      const active = tab === activeTab;
                      return (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                            active
                              ? 'bg-slate-900 text-white'
                              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {tab}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {voiceModes.map((mode) => {
                      const active = mode === voiceMode;
                      return (
                        <button
                          key={mode}
                          onClick={() => setVoiceMode(mode)}
                          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                            active
                              ? 'border border-emerald-200 bg-emerald-50 text-emerald-700'
                              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid gap-5 p-5 md:p-6">
                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Goal
                    </div>
                    <div className="mt-2 text-sm leading-6 text-slate-700">
                      Improve reel retention by tightening the opening and making the value delivery easier to follow.
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Audience
                    </div>
                    <div className="mt-2 text-sm leading-6 text-slate-700">
                      Content creators who already post consistently but struggle to keep viewers watching.
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Assistant note
                    </div>
                    <div className="mt-2 text-sm leading-6 text-slate-700">
                      Keep the structure practical. Avoid making the UI feel like a concept demo.
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] border border-slate-300 p-5">
                  <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        THE HOOK (0-3 Seconds)
                      </div>
                        <div className="mt-2 text-sm text-slate-600">
                        Make the opening specific, immediate, and easy to understand.
                      </div>
                    </div>
                      <button className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                      Spark ideas
                    </button>
                  </div>
                  <textarea
                    value={hook}
                    onChange={(event) => setHook(event.target.value)}
                    rows="4"
                    className="min-h-[132px] w-full resize-none rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4 text-base leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-500/15"
                    placeholder="Write the opening line here..."
                  />
                </div>

                <div className="rounded-[24px] border border-slate-300 p-5">
                  <div className="mb-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      VALUE DELIVERY (3-40 Seconds)
                    </div>
                      <div className="mt-2 text-sm text-slate-600">
                      Explain the problem, show the insight, and keep every sentence useful.
                    </div>
                  </div>
                  <textarea
                    value={body}
                    onChange={(event) => setBody(event.target.value)}
                    rows="9"
                    className="min-h-[240px] w-full resize-none rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4 text-base leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-500/15"
                    placeholder="Write the main body here..."
                  />
                </div>

                <div className="rounded-[24px] border border-slate-300 p-5">
                  <div className="mb-4">
                      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      CALL TO ACTION (40-45 Seconds)
                    </div>
                      <div className="mt-2 text-sm text-slate-600">
                      Ask for one clear next step and attach a specific benefit.
                    </div>
                  </div>
                  <input
                    type="text"
                    value={cta}
                    onChange={(event) => setCta(event.target.value)}
                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-4 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-300 focus:ring-2 focus:ring-emerald-500/15"
                    placeholder="Add your CTA here..."
                  />
                </div>
              </div>

              <div className="border-t border-slate-300 px-5 py-4 md:px-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="text-sm text-slate-500">
                    Voice mode:
                    <span className="ml-2 font-medium text-slate-900">{voiceMode}</span>
                  </div>
                  <div className="flex flex-wrap justify-end gap-3">
                      <button className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                      Save draft
                    </button>
                    <button className="rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600">
                      Export to teleprompter
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.aside variants={card} className="flex flex-col gap-6 xl:col-span-4">
            <div className="rounded-[28px] border border-slate-300 bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)]">
              <div className="font-heading text-lg font-bold tracking-tight text-slate-900">
                AI review
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Structured feedback instead of decorative metrics.
              </p>
              <div className="mt-5 flex justify-center">
                <ScoreRing score={analytics.retentionScore} />
              </div>
              <div className="mt-5 rounded-2xl border border-slate-300 bg-slate-50 p-4">
                <div className="text-sm font-medium text-slate-900">Recommendation</div>
                <p className="mt-2 text-sm leading-6 text-slate-700">{analytics.recommendation}</p>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-300 bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)]">
              <div className="font-heading text-lg font-bold tracking-tight text-slate-900">
                Suggested improvements
              </div>
              <div className="mt-4 space-y-3">
                {suggestions.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-300 bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)]">
              <div className="font-heading text-lg font-bold tracking-tight text-slate-900">
                Trend context
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {trendTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Keep trends as light context. The draft should still read like a useful script, not a trend dump.
              </p>
            </div>

            <div className="rounded-[28px] border border-slate-300 bg-white p-6 shadow-[0_16px_40px_-28px_rgba(15,23,42,0.18)]">
              <div className="font-heading text-lg font-bold tracking-tight text-slate-900">
                Diagnostics
              </div>
              <div className="mt-5 space-y-4">
                {diagnostics.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex items-center justify-between text-sm">
                      <span className="text-slate-600">{item.label}</span>
                      <span className="font-medium text-slate-900">{item.value}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-emerald-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </motion.main>
      </div>
    </div>
  );
}

export default App;
