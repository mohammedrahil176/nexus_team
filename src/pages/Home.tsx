import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, UserPlus, Users } from 'lucide-react';
import TeamLogo from '../components/TeamLogo';
import { useTeam } from '../store';

const approachSteps = [
  {
    number: '01',
    title: 'Explore & Frame',
    description:
      'Every project starts with a real problem worth solving. We scope features pragmatically and align on what matters before writing code.',
  },
  {
    number: '02',
    title: 'Architect Cleanly',
    description:
      'Modular frontend interfaces, well-structured APIs, and dependable data schemas designed to stay readable as the team grows.',
  },
  {
    number: '03',
    title: 'Build & Iterate',
    description:
      'Rapid prototyping backed by real repositories, code reviews, and hands-on debugging across web, cloud, and systems tooling.',
  },
  {
    number: '04',
    title: 'Ship & Share',
    description:
      'Working software deployed for people to use, documented openly so the next cohort can learn from every decision we make.',
  },
];

export default function Home() {
  const { members, loading } = useTeam();

  const totalBuilders = members.length;
  const totalSkills = new Set(members.flatMap(m => m.skills || [])).size;
  const totalAchievements = members.reduce((acc, m) => acc + (m.achievements?.length || 0), 0);
  const featuredMembers = members.slice(0, 3);

  return (
    <div className="pb-16">
      {/* Split Hero Section */}
      <section className="pt-14 md:pt-20 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-5">
              techrxa · Engineering Collective
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold text-slate-900 dark:text-white leading-[1.06] tracking-tight mb-6">
              We build ideas
              <br />
              that <span className="text-emerald-700 dark:text-gold">move.</span>
            </h1>
            <p className="text-slate-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mb-9">
              techrxa is a focused team of aspiring software engineers building useful products, learning fast, and turning ambitious ideas into working technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-3.5 max-w-md sm:max-w-none">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <span>Explore our team</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/create-id"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-white dark:bg-dark-surface border border-slate-300 dark:border-dark-border text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-dark-surface-2 font-medium text-sm transition-colors whitespace-nowrap"
              >
                <UserPlus className="w-4 h-4 text-emerald-700 dark:text-gold" />
                <span>Request Member ID</span>
              </Link>
            </div>
          </div>

          {/* Right Identity Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl bg-[#090b10] border border-slate-800 dark:border-dark-border p-8 sm:p-10 flex flex-col justify-between text-white shadow-sm">
              <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-8">
                <span>Identity</span>
                <span>techrxa.dpdns.org</span>
              </div>

              <div className="py-8 flex flex-col items-center justify-center">
                <TeamLogo variant="banner" className="w-60 sm:w-72 h-24 sm:h-28" showGlow={true} />
                <p className="mt-5 text-sm text-gray-400 text-center max-w-xs leading-relaxed">
                  Building real software, one commit at a time.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4">
                <div>
                  <p className="text-2xl font-display font-bold text-white tabular-nums">
                    {loading ? '–' : totalBuilders}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Builders</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-white tabular-nums">
                    {loading ? '–' : totalSkills}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Skills</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-white tabular-nums">
                    {loading ? '–' : totalAchievements}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">Highlights</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach: Complete 4-Step Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-2">
              How we work
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
              Build. Learn. Ship. Repeat.
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-gray-400 max-w-sm">
            Iterative engineering backed by real codebases, collaborative reviews, and consistent execution.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {approachSteps.map(step => (
            <div
              key={step.number}
              className="rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <span className="text-xs font-mono font-medium text-emerald-700 dark:text-gold tabular-nums">
                  {step.number}.
                </span>
                <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mt-3 mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Builders (live from backend) */}
      {!loading && featuredMembers.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-2">
                The Collective
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
                Meet the builders
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-gold hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all ({totalBuilders})</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredMembers.map(member => (
              <Link
                key={member.id}
                to={`/team/${member.id}`}
                className="group rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border overflow-hidden flex flex-col hover:border-emerald-600/50 dark:hover:border-gold/50 transition-colors"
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
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">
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

      {/* Contrast Philosophy Block */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-3xl bg-slate-900 dark:bg-[#f4f5f7] text-white dark:text-slate-900 p-8 sm:p-12 md:p-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-mono tracking-widest uppercase text-emerald-400 dark:text-emerald-700 mb-4">
              The Architects
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight mb-4">
              Built by people who love solving problems.
            </h2>
            <p className="text-slate-300 dark:text-slate-600 text-base leading-relaxed max-w-xl">
              We combine programming, cloud infrastructure, thoughtful design, and steady curiosity to ship projects that work in the real world.
            </p>
          </div>
          <div className="md:col-span-5 flex md:justify-end">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <span>Explore Project Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing Banner */}
      <section className="pt-14 pb-6 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white leading-tight mb-5">
          Don't just learn technology.
          <br />
          <span className="text-emerald-700 dark:text-gold">Build with it.</span>
        </h2>
        <p className="text-slate-600 dark:text-gray-400 text-base leading-relaxed max-w-lg mx-auto mb-8">
          Theory without running software stays abstract. Every concept we study is tested, reviewed, and deployed into the open.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/create-id"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black font-semibold text-sm transition-colors"
          >
            Join the collective
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white font-medium text-sm transition-colors"
          >
            Get in touch
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
