import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, Moon, Sun, X, Mail } from 'lucide-react';
import { TeamProvider } from './store';
import { AuthProvider } from './AuthContext';
import { ThemeProvider, useTheme } from './ThemeProvider';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Settings from './pages/Settings';
import About from './pages/About';
import CreateId from './pages/CreateId';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Registration from './pages/Registration';
import TeamLogo from './components/TeamLogo';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function DarkRouteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark bg-dark-bg text-gray-200 min-h-[calc(100vh-5rem)] py-4">
      {children}
    </div>
  );
}

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'The Team', path: '/about' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { mode, toggleMode } = useTheme();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path) || (path === '/about' && location.pathname.startsWith('/team/'));
  };

  return (
    <header className="sticky top-0 z-50 h-16 md:h-20 bg-[#f6f7f9]/90 dark:bg-dark-bg/90 backdrop-blur-md border-b border-slate-200 dark:border-dark-border transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <Link to="/" className="flex items-center gap-3 group whitespace-nowrap shrink-0">
          <TeamLogo className="w-9 h-9 md:w-10 md:h-10 group-hover:scale-105 transition-transform" showGlow={false} />
          <span className="text-lg font-display font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-emerald-700 dark:group-hover:text-gold transition-colors">
            techrxa
          </span>
        </Link>

        {/* Zone 2: Desktop navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                isActive(link.path)
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-emerald-600 dark:bg-gold rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Zone 3: Theme toggle + primary action / mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleMode}
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-dark-border text-slate-700 dark:text-gold hover:bg-slate-200/70 dark:hover:bg-dark-surface transition-colors cursor-pointer"
          >
            {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/create-id"
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black transition-colors whitespace-nowrap shrink-0"
          >
            Join Team
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen(prev => !prev)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-dark-border text-slate-800 dark:text-gray-200 hover:bg-slate-200/70 dark:hover:bg-dark-surface transition-colors cursor-pointer"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Full Screen Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-16 bg-[#f6f7f9] dark:bg-dark-bg z-40 border-t border-slate-200 dark:border-dark-border flex flex-col px-6 py-8 md:hidden overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {[...navLinks, { name: 'Join Community', path: '/create-id' }].map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`py-3 px-2 text-xl font-display font-semibold border-b border-slate-200/70 dark:border-dark-border/60 transition-colors ${
                  isActive(link.path)
                    ? 'text-emerald-700 dark:text-gold'
                    : 'text-slate-800 dark:text-gray-200 hover:text-emerald-700 dark:hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-auto pt-8 flex flex-col space-y-3">
            <button
              type="button"
              onClick={toggleMode}
              className="w-full py-3.5 border border-slate-300 dark:border-dark-border rounded-xl flex items-center justify-center gap-2 text-sm font-medium text-slate-700 dark:text-gray-200 hover:bg-white dark:hover:bg-dark-surface transition-colors cursor-pointer"
            >
              {mode === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-gold" />
                  <span>Switch to Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-emerald-700" />
                  <span>Switch to Dark Mode</span>
                </>
              )}
            </button>

            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white dark:bg-gold dark:hover:bg-gold-hover dark:text-black rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition-colors"
            >
              Meet the team <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-white dark:bg-dark-bg border-t border-slate-200 dark:border-dark-border mt-16 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10">
          <div className="md:col-span-6">
            <TeamLogo variant="banner" className="w-32 h-12 mb-4" showGlow={false} />
            <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed max-w-md mb-5">
              techrxa is a student engineering collective building real-world software, sharing knowledge, and turning ambitious ideas into working products.
            </p>
            <a
              href="mailto:support@techrxa.dpdns.org"
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-gold hover:underline"
            >
              <Mail className="w-4 h-4" />
              support@techrxa.dpdns.org
            </a>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-slate-900 dark:text-white text-xs font-semibold tracking-wider uppercase mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">The Team</Link></li>
              <li><Link to="/gallery" className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Gallery</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-slate-900 dark:text-white text-xs font-semibold tracking-wider uppercase mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/create-id" className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Join Community</Link></li>
              <li><Link to="/contact" className="text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-dark-border text-xs text-slate-500 dark:text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>&copy; {new Date().getFullYear()} techrxa. All rights reserved.</p>
          <p>Built by the techrxa engineering collective</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <TeamProvider>
          <Router>
            <ScrollToTop />
            <div className="min-h-screen bg-[#f6f7f9] dark:bg-dark-bg bg-grid-pattern flex flex-col font-sans text-slate-900 dark:text-gray-200 transition-colors">
              <Navigation />

              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/create-id" element={<CreateId />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/team/:id" element={<Profile />} />
                  <Route path="/admin" element={<DarkRouteShell><Admin /></DarkRouteShell>} />
                  <Route path="/settings" element={<DarkRouteShell><Settings /></DarkRouteShell>} />
                  <Route path="/register/:token" element={<DarkRouteShell><Registration /></DarkRouteShell>} />
                </Routes>
              </main>

              <Footer />
            </div>
          </Router>
        </TeamProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
