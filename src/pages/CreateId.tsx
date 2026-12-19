import React, { useState } from 'react';
import { Send, CheckCircle, AlertCircle, User, Mail, Tag, Briefcase } from 'lucide-react';

export default function CreateId() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: (formData.get('name') as string).trim(),
      email: (formData.get('email') as string).trim(),
      gender: formData.get('gender') as string,
      year: formData.get('year') as string,
      role: (formData.get('role') as string).trim(),
      skills: (formData.get('skills') as string).trim(),
      description: (formData.get('description') as string).trim(),
    };

    try {
      const response = await fetch('/api/id-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        const body = await response.json().catch(() => null);
        setErrorMessage(body?.error || 'Failed to submit your request. Please check your details and try again.');
        setStatus('error');
      }
    } catch {
      setErrorMessage('Unable to reach the server right now. Please try again in a moment.');
      setStatus('error');
    }
  };

  const inputClass =
    'w-full py-2.5 bg-slate-50 dark:bg-dark-bg border border-slate-300 dark:border-dark-border rounded-xl text-sm text-slate-900 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-emerald-600/30 dark:focus:ring-gold/30 focus:border-emerald-600 dark:focus:border-gold outline-none transition-colors';

  const labelClass =
    'block text-xs font-semibold tracking-wider uppercase text-slate-700 dark:text-gold mb-1.5';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="mb-10">
        <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-3">
          Join Community
        </p>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight mb-3">
          Request Member ID
        </h1>
        <p className="text-slate-600 dark:text-gray-400 text-base leading-relaxed max-w-xl">
          Fill out this form to request your techrxa digital profile card. Share your background, skills, and a short intro so the team can review your profile.
        </p>
      </div>

      <div className="bg-white dark:bg-dark-surface p-6 sm:p-10 rounded-3xl border border-slate-200 dark:border-dark-border transition-colors">
        {status === 'success' && (
          <div
            role="status"
            className="mb-8 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 p-4 rounded-2xl flex items-start gap-3 border border-emerald-200 dark:border-emerald-800/70"
          >
            <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-sm">Request submitted</p>
              <p className="text-sm mt-1 opacity-90">
                Your member ID request has been saved. Our team will review your details and reach out soon.
              </p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="mb-8 bg-red-50 dark:bg-red-950/50 text-red-900 dark:text-red-200 p-4 rounded-2xl flex items-start gap-3 border border-red-200 dark:border-red-800/70"
          >
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-sm">Submission failed</p>
              <p className="text-sm mt-1 opacity-90">{errorMessage}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-gray-500">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className={`${inputClass} pl-10 pr-4`}
                  placeholder="e.g. Alex Morgan"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-gray-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className={`${inputClass} pl-10 pr-4`}
                  placeholder="alex@example.com"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label htmlFor="gender" className={labelClass}>
                Gender <span className="text-red-500">*</span>
              </label>
              <select id="gender" name="gender" required className={`${inputClass} px-3.5`}>
                <option value="">Select...</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            <div>
              <label htmlFor="year" className={labelClass}>
                Cohort Year <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="year"
                name="year"
                required
                min="1900"
                max="2100"
                defaultValue={new Date().getFullYear()}
                className={`${inputClass} px-3.5 tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="role" className={labelClass}>
                Role / Specialty
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-gray-500">
                  <Briefcase className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="role"
                  name="role"
                  className={`${inputClass} pl-10 pr-4`}
                  placeholder="e.g. Full-Stack Dev"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="skills" className={labelClass}>
              Skills & Expertise
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-gray-500">
                <Tag className="w-4 h-4" />
              </div>
              <input
                type="text"
                id="skills"
                name="skills"
                className={`${inputClass} pl-10 pr-4`}
                placeholder="e.g. React, TypeScript, UI Design, Node.js, Python"
              />
            </div>
            <p className="text-xs text-slate-500 dark:text-gray-500 mt-1.5">Separate skills with commas.</p>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              About You
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              className={`${inputClass} p-4 resize-none`}
              placeholder="Tell us about the projects you enjoy building, your experience, and what you're curious about..."
            />
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-dark-border">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                className="mt-1 w-4 h-4 accent-emerald-700 dark:accent-[#63ff85] rounded"
              />
              <span className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                I agree to share these details so the team can review my request and prepare my techrxa member profile.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black font-semibold py-3.5 px-5 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{status === 'submitting' ? 'Submitting request...' : 'Submit ID Request'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
