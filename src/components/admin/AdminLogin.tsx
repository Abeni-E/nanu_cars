import {Lock} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {COMPANY_CONFIG} from '../../config/company';
import {useLanguage} from '../../i18n/LanguageContext';
import {supabase} from '../../lib/supabase';

export function AdminLogin() {
  const {t} = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    setError(null);
    setLoading(true);

    try {
      const {error: authError} = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[var(--color-cloudy)] min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 sm:p-8 shadow-sm">
        <div className="mb-6 flex flex-col items-start gap-3.5">
          <div className="inline-flex items-center bg-[var(--color-sky)] border border-[var(--color-sky-deep)] rounded-md px-2.5 py-1.5 shadow-xs">
            <img
              src={COMPANY_CONFIG.logoPath}
              alt={COMPANY_CONFIG.name}
              className="h-8 w-auto object-contain"
            />
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[var(--color-muted)] shrink-0" aria-hidden="true" />
            <h1 className="text-xl font-bold text-[var(--color-ink)]">{t.admin.signInTitle}</h1>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[var(--color-amber-tint)] border border-[var(--color-amber)]/40 text-xs text-[var(--color-amber-text)] font-medium"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
            >
              {t.admin.emailLabel}
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@company.com"
              className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
            >
              {t.admin.passwordLabel}
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.admin.passwordPlaceholder}
              className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-pop w-full h-11 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] disabled:opacity-60 text-[var(--color-ink)] text-sm font-bold"
          >
            {loading ? t.admin.signingIn : t.admin.signInBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
