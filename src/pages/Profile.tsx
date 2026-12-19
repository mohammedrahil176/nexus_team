import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTeam } from '../store';
import { downloadVCard } from '../utils';
import QRCodeDisplay from '../components/QRCodeDisplay';
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  ArrowLeft,
  Download,
  Code2,
  QrCode,
  Copy,
  Check,
  X,
  Users,
} from 'lucide-react';

export default function Profile() {
  const { id } = useParams<{ id: string }>();
  const { members, loading } = useTeam();
  const [showQR, setShowQR] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!showQR) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowQR(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showQR]);

  const member = members.find(m => m.id === id);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-pulse">
        <div className="h-4 w-32 bg-slate-200 dark:bg-dark-surface-2 rounded mb-8" />
        <div className="rounded-3xl bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border overflow-hidden">
          <div className="aspect-[16/9] md:aspect-[21/9] bg-slate-200 dark:bg-dark-surface-2" />
          <div className="p-8 space-y-4">
            <div className="h-3 w-28 bg-slate-200 dark:bg-dark-surface-2 rounded" />
            <div className="h-10 w-64 bg-slate-200 dark:bg-dark-surface-2 rounded" />
            <div className="h-4 w-full bg-slate-200 dark:bg-dark-surface-2 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-display font-bold text-slate-900 dark:text-white mb-3">
          Profile not found
        </h1>
        <p className="text-slate-600 dark:text-gray-400 mb-8">
          The builder profile you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/about"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all builders</span>
        </Link>
      </div>
    );
  }

  const primaryTech = member.skills && member.skills.length > 0 ? member.skills[0] : 'Generalist';
  const profileUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link
        to="/about"
        className="inline-flex items-center gap-2 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white text-sm font-medium mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to all builders</span>
      </Link>

      {/* Main Profile Card */}
      <div className="bg-white dark:bg-dark-surface rounded-3xl border border-slate-200 dark:border-dark-border overflow-hidden mb-10 transition-colors dev-panel">
        <div className="w-full aspect-[4/3] sm:aspect-[16/9] md:aspect-[21/9] relative bg-slate-100 dark:bg-dark-bg">
          {member.photoUrl ? (
            <img
              src={member.photoUrl}
              alt={member.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 dark:text-gray-500 gap-2">
              <Users className="w-12 h-12 opacity-60" />
              <span className="text-xs font-medium">No photo uploaded</span>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-8">
            <div>
              <p className="text-emerald-700 dark:text-gold font-mono text-xs sm:text-sm mb-2">
                {member.role}
              </p>
              <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight">
                {member.name}
              </h1>
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-2 font-mono">
                {member.name.toLowerCase().split(' ')[0] || 'member'} · Verified Builder
              </p>
            </div>

            {/* Digital ID Quick Actions */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => downloadVCard(member)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>Save Contact</span>
              </button>
              <button
                type="button"
                onClick={() => setShowQR(true)}
                aria-label="Show QR Code"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-dark-bg hover:bg-slate-100 dark:hover:bg-dark-surface-2 text-slate-700 dark:text-gray-200 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <QrCode className="w-4 h-4" />
                <span>QR</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                aria-label="Copy profile link"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-dark-border bg-slate-50 dark:bg-dark-bg hover:bg-slate-100 dark:hover:bg-dark-surface-2 text-slate-700 dark:text-gray-200 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 dark:text-gold" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Share</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="text-slate-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
            {member.bio}
          </p>

          {/* Compact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 pt-6 border-t border-slate-100 dark:border-dark-border">
            <div>
              <p className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-1">
                Collective Role
              </p>
              <p className="text-slate-900 dark:text-white font-semibold text-base">
                {member.role}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-gray-500 uppercase tracking-wider mb-1">
                Primary Focus
              </p>
              <p className="text-slate-900 dark:text-white font-semibold text-base">
                {primaryTech}
              </p>
            </div>
          </div>

          {/* Social & Direct Links */}
          {(member.github || member.linkedin || member.instagram || member.email) && (
            <div className="flex flex-wrap gap-2.5 pt-6 border-t border-slate-100 dark:border-dark-border">
              {member.github && (
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-4 bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-dark-surface-2 rounded-xl text-slate-700 dark:text-gray-300 text-sm font-medium transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-4 bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-dark-surface-2 rounded-xl text-slate-700 dark:text-gray-300 text-sm font-medium transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              )}
              {member.instagram && (
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-4 bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-dark-surface-2 rounded-xl text-slate-700 dark:text-gray-300 text-sm font-medium transition-colors"
                >
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              )}
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 py-2.5 px-4 bg-slate-50 dark:bg-dark-bg border border-slate-200 dark:border-dark-border hover:bg-slate-100 dark:hover:bg-dark-surface-2 rounded-xl text-slate-700 dark:text-gray-300 text-sm font-medium transition-colors"
                >
                  <Mail className="w-4 h-4" /> Email
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Technical Focus */}
      {member.skills && member.skills.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-gold mb-4 flex items-center gap-4">
            <span>Technical Focus</span>
            <span className="flex-1 h-px bg-slate-200 dark:bg-dark-border" />
          </h2>
          <p className="text-slate-700 dark:text-gray-200 text-base leading-relaxed">
            {member.skills.join(' · ')}
          </p>
        </section>
      )}

      {/* Highlights & Projects */}
      {member.achievements && member.achievements.length > 0 && (
        <section className="mb-10">
          <h2 className="text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-gold mb-5 flex items-center gap-4">
            <span>Highlights & Work</span>
            <span className="flex-1 h-px bg-slate-200 dark:bg-dark-border" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {member.achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-2xl p-6 flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-dark-bg border border-slate-200 dark:border-dark-border flex items-center justify-center shrink-0">
                  <Code2 className="w-5 h-5 text-emerald-700 dark:text-gold" />
                </div>
                <h3 className="text-slate-900 dark:text-white font-sans font-medium leading-snug">
                  {achievement}
                </h3>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* QR Code Modal */}
      {showQR && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowQR(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`QR code for ${member.name}`}
        >
          <div
            className="bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowQR(false)}
              aria-label="Close QR code modal"
              className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-gray-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-dark-surface-2 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-1 pr-8">
              {member.name}
            </h2>
            <p className="text-xs text-slate-500 dark:text-gray-400 mb-6">
              Scan to open this digital profile card
            </p>
            <QRCodeDisplay url={profileUrl} name={member.name} />
          </div>
        </div>
      )}
    </div>
  );
}
