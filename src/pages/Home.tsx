import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  QrCode,
  Terminal,
  UserPlus,
  Users,
} from 'lucide-react';
import TeamLogo from '../components/TeamLogo';
import { useTeam } from '../store';

type PreviewTab = 'manifest' | 'stack' | 'join';

const workflowSteps = [
  {
    number: '01',
    title: 'Scope real problems',
    description: 'Start from concrete user needs instead of toy demos. Define clear outcomes before picking a stack.',
  },
  {
    number: '02',
    title: 'Architect cleanly',
    description: 'Structure components, APIs, and schemas so teammates can read, extend, and debug without friction.',
  },
  {
    number: '03',
    title: 'Review & iterate',
    description: 'Pair on tough bugs, review pull requests honestly, and trade practical patterns across the team.',
  },
  {
    number: '04',
    title: 'Ship in the open',
    description: 'Deploy working software, write clear notes, and leave reusable code for the next wave of builders.',
  },
];

export default function Home() {
  const { members, loading } = useTeam();
  const [activeTab, setActiveTab] = useState<PreviewTab>('manifest');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const totalBuilders = members.length;
  const allSkills = Array.from(new Set<string>(members.flatMap(m => m.skills || []))).sort();
  const totalSkills = allSkills.length;
  const totalAchievements = members.reduce((acc, m) => acc + (m.achievements?.length || 0), 0);
  const featuredMembers = members.slice(0, 3);
  const topSkills = allSkills.slice(0, 12);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('support@techrxa.dpdns.org');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  return (
    <div className="pb-16">
      {/* Hero with Subtle Spotlight */}
      <section className="hero-spotlight border-b border-slate-200/80 dark:border-dark-border/80">
        <div className="pt-14 md:pt-20 pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy & Primary Action */}
            <div className="lg:col-span-6 flex flex-col justify-center animate-soft-rise">
              <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-5">
                techrxa · Engineering Collective
              </p>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold text-slate-900 dark:text-white leading-[1.06] tracking-tight mb-6">
                Build real software.
                <br />
                Ship with <span className="text-emerald-700 dark:text-gold">builders.</span>
              </h1>
              <p className="text-slate-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg mb-8">
                A student-led collective for developers who learn by shipping—collaborating on web apps, open-source repositories, and practical engineering work.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 max-w-md sm:max-w-none">
                <Link
                  to="/create-id"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black font-semibold text-sm transition-colors whitespace-nowrap"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Join as a builder</span>
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-dark-surface border border-slate-300 dark:border-dark-border text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-dark-surface-2 font-medium text-sm transition-colors whitespace-nowrap"
                >
                  <span>Explore the team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Quiet Key Facts Row */}
              <div className="mt-10 pt-6 border-t border-slate-200 dark:border-dark-border grid grid-cols-3 gap-6 max-w-md">
                <div>
                  <p className="text-2xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                    {loading ? '–' : totalBuilders}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Active builders</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                    {loading ? '–' : totalSkills}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Tech skills</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-slate-900 dark:text-white tabular-nums">
                    {loading ? '–' : totalAchievements}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">Work highlights</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Developer Console Card */}
            <div className="lg:col-span-6 flex animate-soft-rise">
              <div className="w-full rounded-2xl bg-[#0b0e14] border border-slate-800 dark:border-dark-border overflow-hidden flex flex-col text-gray-200 dev-panel shadow-xl shadow-black/15 dark:shadow-black/40">
                {/* Editor Tab Header */}
                <div className="px-4 py-3 bg-[#090b10] border-b border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar" role="tablist" aria-label="Collective preview files">
                    {[
                      { id: 'manifest' as const, label: 'manifest.json' },
                      { id: 'stack' as const, label: 'stack.ts' },
                      { id: 'join' as const, label: 'join.sh' },
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeTab === tab.id
                            ? 'bg-white/10 text-white border border-white/10'
                            : 'text-gray-500 hover:text-gray-300 border border-transparent'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <TeamLogo className="w-7 h-7 shrink-0" showGlow={false} />
                </div>

                {/* Tab Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between font-mono text-xs sm:text-[13px] leading-relaxed">
                  {activeTab === 'manifest' && (
                    <pre className="whitespace-pre-wrap break-words text-gray-300">
                      <span className="text-gray-500">{'{'}</span>
                      {'\n  '}
                      <span className="text-sky-400">"collective"</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-emerald-300">"techrxa"</span>
                      <span className="text-gray-500">,</span>
                      {'\n  '}
                      <span className="text-sky-400">"focus"</span>
                      <span className="text-gray-500">: [</span>
                      <span className="text-emerald-300">"web"</span>
                      <span className="text-gray-500">, </span>
                      <span className="text-emerald-300">"systems"</span>
                      <span className="text-gray-500">, </span>
                      <span className="text-emerald-300">"open-source"</span>
                      <span className="text-gray-500">],</span>
                      {'\n  '}
                      <span className="text-sky-400">"builders"</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-amber-300 tabular-nums">{loading ? 'null' : totalBuilders}</span>
                      <span className="text-gray-500">,</span>
                      {'\n  '}
                      <span className="text-sky-400">"uniqueSkills"</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-amber-300 tabular-nums">{loading ? 'null' : totalSkills}</span>
                      <span className="text-gray-500">,</span>
                      {'\n  '}
                      <span className="text-sky-400">"highlights"</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-amber-300 tabular-nums">{loading ? 'null' : totalAchievements}</span>
                      <span className="text-gray-500">,</span>
                      {'\n  '}
                      <span className="text-sky-400">"domain"</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-emerald-300">"techrxa.dpdns.org"</span>
                      <span className="text-gray-500">,</span>
                      {'\n  '}
                      <span className="text-sky-400">"openToCollaborators"</span>
                      <span className="text-gray-500">: </span>
                      <span className="text-blue-400">true</span>
                      {'\n'}
                      <span className="text-gray-500">{'}'}</span>
                    </pre>
                  )}

                  {activeTab === 'stack' && (
                    <div className="space-y-4">
                      <p className="text-gray-500">
                        <span className="text-sky-400">export const</span>{' '}
                        <span className="text-white">collectiveSkills</span>{' '}
                        <span className="text-gray-500">= [</span>
                      </p>
                      {loading ? (
                        <p className="pl-4 text-gray-500">Loading builder skills...</p>
                      ) : topSkills.length > 0 ? (
                        <div className="pl-4 flex flex-wrap gap-2">
                          {topSkills.map(skill => (
                            <Link
                              key={skill}
                              to={`/about?skill=${encodeURIComponent(skill)}`}
                              className="text-emerald-300 hover:text-white hover:bg-white/10 px-2 py-0.5 rounded transition-colors"
                            >
                              "{skill}",
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <p className="pl-4 text-gray-400">"TypeScript", "React", "Node.js",</p>
                      )}
                      <p className="text-gray-500">];</p>
                      <p className="text-xs text-gray-500 font-sans pt-2">
                        Click any skill to filter builders on the Team page.
                      </p>
                    </div>
                  )}

                  {activeTab === 'join' && (
                    <div className="space-y-4">
                      <div className="space-y-2 text-gray-300">
                        <p>
                          <span className="text-emerald-400">$</span> git clone https://github.com/mohammedrahil176/nexus_team
                        </p>
                        <p>
                          <span className="text-emerald-400">$</span> open /create-id <span className="text-gray-500"># submit your builder profile</span>
                        </p>
                        <p>
                          <span className="text-emerald-400">$</span> mail support@techrxa.dpdns.org
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 pt-3">
                        <Link
                          to="/create-id"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#63ff85] hover:bg-[#4ade80] text-black font-sans font-semibold text-xs transition-colors"
                        >
                          <span>Request Builder ID</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 font-sans text-xs transition-colors cursor-pointer"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Copied email</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy support email</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-gray-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-blue-400" />
                      <span>techrxa workspace</span>
                    </span>
                    <a
                      href="https://github.com/mohammedrahil176/nexus_team"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-gray-300 hover:text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Skills Index (direct links to filtered directory) */}
      {!loading && topSkills.length > 0 && (
        <section className="border-b border-slate-200/80 dark:border-dark-border/80 bg-white/70 dark:bg-dark-surface/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center gap-4 overflow-x-auto hide-scrollbar">
            <span className="text-xs font-mono text-slate-500 dark:text-gray-500 uppercase tracking-wider whitespace-nowrap shrink-0">
              Browse by skill
            </span>
            <div className="flex items-center gap-2">
              {topSkills.map(skill => (
                <Link
                  key={skill}
                  to={`/about?skill=${encodeURIComponent(skill)}`}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-gray-300 bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border hover:border-emerald-600/60 dark:hover:border-gold/60 hover:text-emerald-700 dark:hover:text-gold transition-colors whitespace-nowrap shrink-0"
                >
                  {skill}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Asymmetric Bento Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-2.5">
            Why techrxa
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
            Built for engineers who learn by making
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Wide Open-Source Card */}
          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border p-8 sm:p-10 flex flex-col justify-between dev-panel">
            <div>
              <p className="text-xs font-mono text-emerald-700 dark:text-gold mb-3">
                Open Source & Real Codebases
              </p>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-3">
                Work on software people actually use.
              </h3>
              <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base leading-relaxed max-w-xl mb-8">
                Instead of isolated assignments, members ship shared repositories with real React, TypeScript, Express, and database workflows—learning version control, clean architecture, and deployment firsthand.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-100 dark:border-dark-border">
              <a
                href="https://github.com/mohammedrahil176/nexus_team"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-gold transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>View GitHub repository</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <span>Explore gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Digital Builder ID Card */}
          <div className="lg:col-span-5 rounded-3xl bg-[#090b10] text-white border border-slate-800 dark:border-dark-border p-8 flex flex-col justify-between dev-panel">
            <div>
              <div className="flex items-center justify-between mb-6">
                <TeamLogo variant="banner" className="w-28 h-10" showGlow={false} />
                <QrCode className="w-9 h-9 text-blue-400" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold mb-2.5">
                Your own digital builder ID
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Every member gets a public profile with skills, work highlights, downloadable vCard contact, and a scannable QR code.
              </p>
            </div>
            <Link
              to="/create-id"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#63ff85] hover:text-[#4ade80] transition-colors"
            >
              <span>Request your ID</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 4-Step Engineering Rhythm */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {workflowSteps.map(step => (
            <div
              key={step.number}
              className="rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border p-6 dev-panel"
            >
              <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-gold tabular-nums">
                {step.number}.
              </span>
              <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mt-3 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Builders Preview */}
      {!loading && featuredMembers.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-2">
                The Roster
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
                Builders in the collective
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-gold hover:underline whitespace-nowrap shrink-0"
            >
              <span>All builders ({totalBuilders})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredMembers.map(member => (
              <Link
                key={member.id}
                to={`/team/${member.id}`}
                className="group rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border overflow-hidden flex flex-col hover:border-emerald-600/60 dark:hover:border-gold/60 transition-colors dev-panel"
              >
                <div className="h-56 w-full bg-slate-100 dark:bg-dark-surface-2 relative overflow-hidden">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-gray-600">
                      <Users className="w-10 h-10" />
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-mono text-emerald-700 dark:text-gold mb-1.5">
                    {member.role}
                  </p>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-emerald-700 dark:group-hover:text-gold transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400 line-clamp-2 mb-4 flex-1">
                    {member.bio}
                  </p>
                  {member.skills && member.skills.length > 0 && (
                    <p className="text-xs text-slate-500 dark:text-gray-500 truncate pt-4 border-t border-slate-100 dark:border-dark-border">
                      {member.skills.slice(0, 3).join(' · ')}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* High-Contrast Closing Developer Call to Action */}
      <section className="pt-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-slate-900 dark:bg-[#0e1118] border border-slate-800 dark:border-dark-border p-8 sm:p-12 md:p-14 text-white flex flex-col md:flex-row md:items-center justify-between gap-8 dev-panel hero-spotlight">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-display font-bold leading-tight mb-3">
              Ready to build something worth shipping?
            </h2>
            <p className="text-slate-300 dark:text-gray-400 text-base leading-relaxed">
              Submit your skills and a quick intro to request your techrxa digital profile and connect with the rest of the team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/create-id"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#63ff85] hover:bg-[#4ade80] text-black font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <span>Request Member ID</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors whitespace-nowrap"
            >
              <span>Contact team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
