import { useEffect, useState } from 'react';
import { useTeam } from '../store';
import { Link, useSearchParams } from 'react-router-dom';
import { Users, Search, Link as LinkIcon, Instagram, Github, Mail, ArrowUpRight, ArrowRight, X } from 'lucide-react';
import TeamLogo from '../components/TeamLogo';

export default function About() {
  const { members, loading } = useTeam();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSkill = searchParams.get('skill') || 'All';
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>(initialSkill);

  useEffect(() => {
    const paramSkill = searchParams.get('skill') || 'All';
    setSelectedSkill(paramSkill);
  }, [searchParams]);

  const allSkills = Array.from(new Set<string>(members.flatMap(m => m.skills || []))).sort();
  const filters = ['All', ...allSkills];

  const handleSelectSkill = (skill: string) => {
    setSelectedSkill(skill);
    if (skill === 'All') {
      searchParams.delete('skill');
    } else {
      searchParams.set('skill', skill);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filteredMembers = members.filter(member => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      member.name.toLowerCase().includes(q) ||
      member.role.toLowerCase().includes(q) ||
      (member.skills && member.skills.some(s => s.toLowerCase().includes(q)));
    const matchesSkill =
      selectedSkill === 'All' || (member.skills && member.skills.includes(selectedSkill));
    return matchesSearch && matchesSkill;
  });

  const hasActiveFilters = searchQuery.trim() !== '' || selectedSkill !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    handleSelectSkill('All');
  };

  return (
    <div className="pb-20 pt-14 md:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-4">
          The People
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 dark:text-white leading-[1.08] mb-5">
          Meet the builders.
        </h1>
        <p className="text-slate-600 dark:text-gray-400 text-base sm:text-lg max-w-lg leading-relaxed">
          A small team with big curiosity — each member bringing a different strength to the forge.
        </p>
      </div>

      {/* About techrxa Showcase */}
      <section className="mb-14 bg-white dark:bg-dark-surface p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-dark-border transition-colors dev-panel">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
          <div className="flex flex-col items-center shrink-0">
            <div className="px-6 py-5 rounded-2xl bg-[#090b10] border border-slate-800 flex flex-col items-center">
              <div className="w-44 sm:w-52 h-20 flex items-center justify-center">
                <TeamLogo variant="banner" className="w-full h-full" showGlow={true} />
              </div>
              <p className="text-[11px] font-mono text-gray-400 mt-2">techrxa · Official Mark</p>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mb-3">
              About techrxa
            </h2>
            <p className="text-slate-600 dark:text-gray-400 leading-relaxed mb-6 max-w-2xl">
              techrxa is an engineering collective driven by curiosity and a passion for creating impactful software. We collaborate on ambitious projects, learn continuously, and turn ideas into working technology across full-stack web development, cloud architecture, and systems tooling.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <a
                href="mailto:support@techrxa.dpdns.org"
                className="inline-flex items-center gap-2 text-emerald-700 dark:text-gold hover:bg-emerald-50 dark:hover:bg-gold/10 transition-colors font-medium px-4 py-2.5 rounded-xl border border-emerald-200 dark:border-gold/25"
              >
                <Mail className="w-4 h-4" />
                <span>support@techrxa.dpdns.org</span>
              </a>
              <Link
                to="/create-id"
                className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black transition-colors font-semibold px-4 py-2.5 rounded-xl"
              >
                <span>Get Digital ID</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Skill Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400 dark:text-gray-500" />
            </div>
            <input
              type="text"
              aria-label="Search builders by name, role, or skill"
              className="block w-full pl-10 pr-10 py-3 bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-xl text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/40 dark:focus:ring-gold/40 focus:border-emerald-600 dark:focus:border-gold transition-colors text-sm"
              placeholder="Search by name, role, or skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-700 dark:text-gray-500 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-gray-400 tabular-nums">
            <span>
              {loading
                ? 'Loading team...'
                : `Showing ${filteredMembers.length} of ${members.length} ${members.length === 1 ? 'builder' : 'builders'}`}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-emerald-700 dark:text-gold font-medium hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {filters.length > 1 && (
          <div className="flex overflow-x-auto pb-1 gap-2 hide-scrollbar" role="group" aria-label="Filter builders by skill">
            {filters.map(filter => (
              <button
                key={filter}
                type="button"
                onClick={() => handleSelectSkill(filter)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedSkill === filter
                    ? 'bg-emerald-700 text-white dark:bg-gold dark:text-black'
                    : 'bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border text-slate-600 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Loading Skeletons */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(n => (
            <div
              key={n}
              className="rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border overflow-hidden animate-pulse"
            >
              <div className="h-64 bg-slate-200 dark:bg-dark-surface-2" />
              <div className="p-6 space-y-3">
                <div className="h-3 w-24 bg-slate-200 dark:bg-dark-surface-2 rounded" />
                <div className="h-6 w-44 bg-slate-200 dark:bg-dark-surface-2 rounded" />
                <div className="h-4 w-full bg-slate-200 dark:bg-dark-surface-2 rounded" />
                <div className="h-4 w-2/3 bg-slate-200 dark:bg-dark-surface-2 rounded" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Members Grid */}
      {!loading && filteredMembers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMembers.map(member => (
            <article
              key={member.id}
              className="group bg-white dark:bg-dark-surface rounded-2xl border border-slate-200 dark:border-dark-border overflow-hidden flex flex-col hover:border-emerald-600/50 dark:hover:border-gold/50 transition-colors dev-panel"
            >
              <Link to={`/team/${member.id}`} className="block h-64 sm:h-72 w-full bg-slate-100 dark:bg-dark-surface-2 relative overflow-hidden">
                {member.photoUrl ? (
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-gray-600">
                    <Users className="w-12 h-12 opacity-60" />
                  </div>
                )}
              </Link>

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-emerald-700 dark:text-gold font-mono text-xs mb-1.5">
                  {member.role}
                </p>
                <Link to={`/team/${member.id}`} className="block">
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-emerald-700 dark:group-hover:text-gold transition-colors">
                    {member.name}
                  </h3>
                </Link>
                <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-2 mb-5">
                  {member.bio}
                </p>

                {member.skills && member.skills.length > 0 && (
                  <p className="text-xs text-slate-500 dark:text-gray-400 mb-6 truncate">
                    {member.skills.slice(0, 4).join(' · ')}
                    {member.skills.length > 4 ? ` · +${member.skills.length - 4}` : ''}
                  </p>
                )}

                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 dark:border-dark-border">
                  <div className="flex items-center gap-3.5">
                    {member.github && (
                      <a
                        href={member.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on GitHub`}
                        className="text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on LinkedIn`}
                        className="text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <LinkIcon className="w-4 h-4" />
                      </a>
                    )}
                    {member.instagram && (
                      <a
                        href={member.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on Instagram`}
                        className="text-slate-500 dark:text-gray-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <Link
                    to={`/team/${member.id}`}
                    className="text-slate-900 dark:text-white text-sm font-semibold inline-flex items-center gap-1 hover:text-emerald-700 dark:hover:text-gold transition-colors whitespace-nowrap"
                  >
                    <span>View profile</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-700 dark:text-gold" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredMembers.length === 0 && (
        <div className="text-center py-20 px-4 rounded-2xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border">
          <p className="text-slate-900 dark:text-white font-display font-semibold text-lg mb-2">
            No builders found
          </p>
          <p className="text-slate-500 dark:text-gray-400 text-sm mb-5">
            {hasActiveFilters
              ? 'Try adjusting your search or removing the active skill filter.'
              : 'No team profiles have been added yet.'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black text-sm font-semibold transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Join CTA Banner */}
      <section className="mt-16 rounded-3xl bg-slate-900 dark:bg-dark-surface border border-slate-800 dark:border-dark-border p-8 sm:p-10 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 dev-panel hero-spotlight">
        <div>
          <h2 className="text-2xl font-display font-bold mb-1.5">
            Want your profile in the directory?
          </h2>
          <p className="text-sm text-slate-300 dark:text-gray-400">
            Share your stack and background to request your techrxa builder ID.
          </p>
        </div>
        <Link
          to="/create-id"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#63ff85] hover:bg-[#4ade80] text-black font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
        >
          <span>Request Builder ID</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
