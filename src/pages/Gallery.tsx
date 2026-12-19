import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, ArrowUpRight, QrCode, Users, Layers } from 'lucide-react';

type Category = 'All' | 'Open Source' | 'Platform';

interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<Category, 'All'>;
  description: string;
  stack: string;
  href: string;
  external?: boolean;
  visual: 'repo' | 'directory' | 'identity';
}

const showcaseItems: ShowcaseItem[] = [
  {
    id: 'collective-web',
    title: 'techrxa Collective Repository',
    category: 'Open Source',
    description:
      'The official open-source repository powering the collective website, builder directory, digital ID cards, and member onboarding flow.',
    stack: 'React · TypeScript · Tailwind · Express',
    href: 'https://github.com/mohammedrahil176/nexus_team',
    external: true,
    visual: 'repo',
  },
  {
    id: 'builder-directory',
    title: 'Builder Directory & Skill Filter',
    category: 'Platform',
    description:
      'Searchable roster of student engineers and contributors with instant skill filtering and direct links to each member’s public profile.',
    stack: 'React Router · Live Search · REST API',
    href: '/about',
    visual: 'directory',
  },
  {
    id: 'digital-id-cards',
    title: 'Digital ID Cards & QR Sharing',
    category: 'Platform',
    description:
      'Shareable profile pages featuring downloadable vCard (.vcf) contact files, one-click link copying, and exportable high-contrast QR codes.',
    stack: 'QRCode SVG · vCard 3.0 · Canvas Export',
    href: '/create-id',
    visual: 'identity',
  },
];

const categories: Category[] = ['All', 'Open Source', 'Platform'];

function ShowcaseVisual({ type }: { type: ShowcaseItem['visual'] }) {
  if (type === 'repo') {
    return (
      <div className="h-48 w-full bg-[#090b10] relative overflow-hidden flex items-center justify-center border-b border-slate-200 dark:border-dark-border">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(99,255,133,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,255,133,0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#11141d] border border-white/15 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
          <Github className="w-8 h-8" />
        </div>
      </div>
    );
  }

  if (type === 'directory') {
    return (
      <div className="h-48 w-full bg-slate-100 dark:bg-dark-surface-2 relative overflow-hidden flex items-center justify-center border-b border-slate-200 dark:border-dark-border px-6">
        <div className="w-full max-w-[220px] space-y-2.5 group-hover:-translate-y-0.5 transition-transform">
          {[1, 2, 3].map(row => (
            <div
              key={row}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-gold/15 flex items-center justify-center shrink-0">
                <Users className="w-3.5 h-3.5 text-emerald-700 dark:text-gold" />
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-24 rounded bg-slate-200 dark:bg-dark-surface-2" />
                <div className="h-1.5 w-14 rounded bg-slate-100 dark:bg-dark-surface" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-48 w-full bg-slate-100 dark:bg-dark-surface-2 relative overflow-hidden flex items-center justify-center border-b border-slate-200 dark:border-dark-border">
      <div className="w-28 h-28 rounded-2xl bg-white dark:bg-dark-bg border border-slate-200 dark:border-dark-border flex items-center justify-center group-hover:scale-105 transition-transform">
        <QrCode className="w-16 h-16 text-slate-900 dark:text-white" strokeWidth={1.5} />
      </div>
    </div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');

  const visibleItems =
    activeCategory === 'All'
      ? showcaseItems
      : showcaseItems.filter(item => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-4">
            Project Gallery
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight mb-4">
            Work & open source
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-gray-400">
            Explore the codebase, tools, and shared modules built by the techrxa collective.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-dark-surface border border-slate-200 dark:border-dark-border self-start md:self-auto"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {categories.map(category => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                activeCategory === category
                  ? 'bg-white dark:bg-dark-bg text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleItems.map(item => {
          const cardContent = (
            <>
              <ShowcaseVisual type={item.visual} />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-gray-400 mb-3">
                  <span className="font-mono text-emerald-700 dark:text-gold">{item.category}</span>
                  <Layers className="w-3.5 h-3.5 opacity-60" />
                </div>
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2.5 group-hover:text-emerald-700 dark:group-hover:text-gold transition-colors">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed mb-6 flex-1">
                  {item.description}
                </p>
                <div className="pt-4 border-t border-slate-100 dark:border-dark-border flex items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 dark:text-gray-500 truncate">
                    {item.stack}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-gold whitespace-nowrap shrink-0">
                    <span>{item.external ? 'GitHub' : 'Open'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </>
          );

          const className =
            'group flex flex-col bg-white dark:bg-dark-surface rounded-2xl border border-slate-200 dark:border-dark-border overflow-hidden hover:border-emerald-600/60 dark:hover:border-gold/60 transition-colors dev-panel';

          return item.external ? (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={className}
            >
              {cardContent}
            </a>
          ) : (
            <Link key={item.id} to={item.href} className={className}>
              {cardContent}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
