import {Phone, Send} from 'lucide-react';
import {Link} from 'react-router-dom';
import {COMPANY_CONFIG} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';

export function Footer() {
  const {t} = useLanguage();

  return (
    <footer className="bg-black border-t border-white/15 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <Link
              to="/"
              aria-label={COMPANY_CONFIG.name}
              className="inline-flex items-center bg-black rounded-md py-1"
            >
              <img
                src={COMPANY_CONFIG.logoPath}
                alt={COMPANY_CONFIG.name}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 text-sm text-white/75 max-w-xs leading-relaxed">
              {t.footer.taglineSuffix}
            </p>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-bold text-[var(--color-amber)] font-[family-name:var(--font-display)]">
              {t.footer.contactLocation}
            </p>
            <a
              href={COMPANY_CONFIG.phoneHref}
              className="flex items-center gap-2 text-[var(--color-amber)] hover:text-white hover:underline font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{COMPANY_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={COMPANY_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--color-amber)] hover:text-white hover:underline font-semibold pt-0.5"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {t.footer.telegramChannel} ({COMPANY_CONFIG.telegramHandle})
              </span>
            </a>
          </div>

          <div className="space-y-2.5 text-sm">
            <p className="font-bold text-[var(--color-amber)] font-[family-name:var(--font-display)]">
              {t.footer.quickLinks}
            </p>
            <div className="flex flex-col gap-1.5 text-white/80">
              <Link to="/" className="hover:text-[var(--color-amber)] hover:underline w-fit">
                {t.footer.home}
              </Link>
              <Link to="/cars" className="hover:text-[var(--color-amber)] hover:underline w-fit">
                {t.footer.browseAvailable}
              </Link>
              <Link to="/#contact" className="hover:text-[var(--color-amber)] hover:underline w-fit">
                {t.footer.contactInquiries}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/70">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <span className="text-[var(--color-amber)] font-semibold">{COMPANY_CONFIG.name}</span>.{' '}
            {t.footer.rightsReserved}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{t.footer.hours}</span>
            <Link
              to="/admin"
              className="text-white/75 hover:text-[var(--color-amber)] hover:underline font-medium"
            >
              {t.footer.adminDashboard}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
