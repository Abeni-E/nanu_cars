import {Menu, Phone, X} from 'lucide-react';
import {useState} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {COMPANY_CONFIG} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const {lang, setLang, t} = useLanguage();

  const isActive = (path: string) => location.pathname === path;

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 underline-offset-4 hover:underline ${
      active
        ? 'text-[var(--color-on-sky)] underline font-semibold'
        : 'text-[var(--color-on-sky-muted)] hover:text-[var(--color-on-sky)]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-sky)] border-b border-[var(--color-sky-deep)]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
        {/* Zone 1: Brand logo */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label={COMPANY_CONFIG.name}
          className="inline-flex items-center bg-[var(--color-sky)] rounded-md py-1 shrink-0"
        >
          <img
            src={COMPANY_CONFIG.logoPath}
            alt={COMPANY_CONFIG.name}
            className="h-6 sm:h-8 w-auto object-contain"
          />
        </Link>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          <Link to="/" className={navLinkClass(isActive('/'))}>
            {t.nav.home}
          </Link>
          <Link to="/cars" className={navLinkClass(isActive('/cars'))}>
            {t.nav.browseCars}
          </Link>
          <Link to="/#why-choose-us" className={navLinkClass(false)}>
            {t.nav.whyUs}
          </Link>
          <Link to="/#contact" className={navLinkClass(false)}>
            {t.nav.contact}
          </Link>
          <Link to="/admin" className={navLinkClass(isActive('/admin'))}>
            {t.nav.admin}
          </Link>
        </nav>

        {/* Zone 3: Language toggle + Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-[var(--color-sky-deep)] border border-white/15 rounded-lg p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`btn-pop px-2 sm:px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-white text-[var(--color-ink)]'
                  : 'text-[var(--color-on-sky-muted)] hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('am')}
              aria-pressed={lang === 'am'}
              className={`btn-pop px-2 sm:px-2.5 py-1 rounded-md text-xs font-bold whitespace-nowrap shrink-0 ${
                lang === 'am'
                  ? 'bg-white text-[var(--color-ink)]'
                  : 'text-[var(--color-on-sky-muted)] hover:text-white'
              }`}
            >
              አማ
            </button>
          </div>

          <a
            href={COMPANY_CONFIG.phoneHref}
            className="btn-pop inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.callNow}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="btn-pop md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--color-on-sky)] hover:bg-[var(--color-sky-deep)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[var(--color-sky)] border-t border-[var(--color-sky-deep)] px-4 py-3 flex flex-col gap-1"
        >
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-on-sky)] hover:bg-[var(--color-sky-deep)]"
          >
            {t.nav.home}
          </Link>
          <Link
            to="/cars"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-on-sky)] hover:bg-[var(--color-sky-deep)]"
          >
            {t.nav.browseCars}
          </Link>
          <Link
            to="/#why-choose-us"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-on-sky)] hover:bg-[var(--color-sky-deep)]"
          >
            {t.nav.whyUs}
          </Link>
          <Link
            to="/#contact"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-on-sky)] hover:bg-[var(--color-sky-deep)]"
          >
            {t.nav.contact}
          </Link>
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-2.5 rounded-lg text-sm font-medium text-[var(--color-on-sky)] hover:bg-[var(--color-sky-deep)]"
          >
            {t.nav.adminPortal}
          </Link>
        </nav>
      )}
    </header>
  );
}
