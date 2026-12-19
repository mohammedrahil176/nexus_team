import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageSquare, Send, Check, Copy, Clock } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');

  const supportEmail = 'support@techrxa.dpdns.org';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(supportEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(subject ? `[techrxa Inquiry] ${subject}` : 'techrxa Inquiry');
    const mailBody = encodeURIComponent(
      `Hello techrxa team,\n\n${message}\n\nBest regards,\n${senderName || 'Anonymous'}`
    );
    window.location.href = `mailto:${supportEmail}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs font-mono font-medium tracking-widest uppercase text-emerald-700 dark:text-gold mb-3">
          Get in Touch
        </p>
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 dark:text-white tracking-tight mb-4">
          Contact Us
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-gray-400">
          Have questions, ideas, or feedback? Reach out to the techrxa collective.
        </p>
      </div>

      <div className="bg-white dark:bg-dark-surface rounded-3xl border border-slate-200 dark:border-dark-border overflow-hidden grid grid-cols-1 md:grid-cols-2 transition-colors">
        {/* Left Column: Direct Contact Info */}
        <div className="p-8 sm:p-10 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200 dark:border-dark-border">
          <div>
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white mb-2">
              Let's Connect
            </h2>
            <p className="text-slate-600 dark:text-gray-400 text-sm mb-8 leading-relaxed">
              Whether you are looking to collaborate, ask about our student projects, or connect with members of our team, drop us a note.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-slate-100 dark:bg-dark-bg text-emerald-700 dark:text-gold border border-slate-200 dark:border-dark-border flex items-center justify-center rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-gray-500 tracking-wider uppercase mb-1">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${supportEmail}`}
                    className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white hover:text-emerald-700 dark:hover:text-gold transition-colors break-all block"
                  >
                    {supportEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-emerald-700 dark:text-gold hover:underline transition-colors font-medium cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy email address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-slate-100 dark:bg-dark-bg text-emerald-700 dark:text-gold border border-slate-200 dark:border-dark-border flex items-center justify-center rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-gray-500 tracking-wider uppercase mb-1">
                    Direct Call
                  </p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">
                    Available upon scheduled request
                  </p>
                  <p className="text-xs text-slate-500 dark:text-gray-500 mt-1">
                    Email us first to coordinate a time
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-slate-100 dark:bg-dark-bg text-emerald-700 dark:text-gold border border-slate-200 dark:border-dark-border flex items-center justify-center rounded-xl shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-gray-500 tracking-wider uppercase mb-1">
                    Response Time
                  </p>
                  <p className="text-base font-medium text-slate-900 dark:text-white">
                    Usually within 24 – 48 hours
                  </p>
                  <p className="text-xs text-slate-500 dark:text-gray-500 mt-1">
                    Monitored regularly by active team members
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 dark:border-dark-border">
            <p className="text-xs text-slate-500 dark:text-gray-400 leading-relaxed">
              Looking to join the techrxa collective as a student builder? Visit the{' '}
              <Link to="/create-id" className="text-emerald-700 dark:text-gold font-medium hover:underline">
                Join Community
              </Link>{' '}
              page to request your digital ID.
            </p>
          </div>
        </div>

        {/* Right Column: Direct Message Composer */}
        <div className="p-8 sm:p-10 bg-slate-50 dark:bg-dark-surface-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2 text-emerald-700 dark:text-gold">
              <MessageSquare className="w-4 h-4" />
              <span className="text-xs font-mono tracking-wider uppercase">Direct Inquiry</span>
            </div>
            <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mb-2">
              Send a Message
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-400 mb-6">
              Fill in the details below to open a pre-filled draft in your email app.
            </p>

            <form onSubmit={handleSendMessage} className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-gray-400 uppercase tracking-wider mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="e.g. Alex Chen"
                  className="w-full bg-white dark:bg-dark-bg border border-slate-300 dark:border-dark-border rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 dark:focus:ring-gold/30 focus:border-emerald-600 dark:focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-gray-400 uppercase tracking-wider mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Project Collaboration or Question"
                  className="w-full bg-white dark:bg-dark-bg border border-slate-300 dark:border-dark-border rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 dark:focus:ring-gold/30 focus:border-emerald-600 dark:focus:border-gold transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-gray-400 uppercase tracking-wider mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you'd like to talk about..."
                  required
                  className="w-full bg-white dark:bg-dark-bg border border-slate-300 dark:border-dark-border rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-600/30 dark:focus:ring-gold/30 focus:border-emerald-600 dark:focus:border-gold transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black px-6 py-3.5 rounded-xl font-semibold transition-colors cursor-pointer text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via Email</span>
                </button>
              </div>
            </form>
          </div>

          <div className="mt-6 pt-4 text-center">
            <a
              href={`mailto:${supportEmail}`}
              className="text-xs text-slate-500 dark:text-gray-400 hover:text-emerald-700 dark:hover:text-gold transition-colors inline-flex items-center gap-1"
            >
              <span>Or open your default email client directly</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
