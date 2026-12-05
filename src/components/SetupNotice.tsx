import {Database} from 'lucide-react';

interface SetupNoticeProps {
  title?: string;
  message?: string;
}

export function SetupNotice({
  title = 'Connect Your Supabase Project',
  message = 'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables and run the SQL schema in supabase/schema.sql to load live vehicle inventory and inquiries.',
}: SetupNoticeProps) {
  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6 sm:p-8 max-w-2xl mx-auto text-center">
      <div className="w-11 h-11 rounded-lg bg-[var(--color-sky-tint)] border border-[var(--color-sky-deep)]/40 flex items-center justify-center mx-auto mb-4">
        <Database className="w-5 h-5 text-[var(--color-ink)]" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[var(--color-ink)]">{title}</h3>
      <p className="mt-2 text-sm text-[var(--color-muted)] leading-relaxed">{message}</p>
    </div>
  );
}
