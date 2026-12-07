import {Check, CheckSquare, ChevronDown, ChevronUp, Copy, Database, ExternalLink, Square} from 'lucide-react';
import {useEffect, useState} from 'react';
import schemaSql from '../../supabase/schema.sql?raw';
import seedSql from '../../supabase/seed.sql?raw';
import {useLanguage} from '../i18n/LanguageContext';

interface SetupNoticeProps {
  title?: string;
  message?: string;
}

type StepId = 'schema' | 'seed' | 'admin' | 'secrets';
type CopyTarget = 'schema' | 'seed' | 'urlVar' | 'keyVar' | null;

const CHECKLIST_STORAGE_KEY = 'nanu_cars_supabase_checklist_v1';

async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for sandboxed iframes
    }
  }

  if (typeof document !== 'undefined') {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    document.body.removeChild(textarea);
    return copied;
  }

  return false;
}

export function SetupNotice({title, message}: SetupNoticeProps) {
  const {t} = useLanguage();
  const [completed, setCompleted] = useState<Record<StepId, boolean>>(() => {
    const initial: Record<StepId, boolean> = {
      schema: false,
      seed: false,
      admin: false,
      secrets: false,
    };
    if (typeof window === 'undefined') return initial;
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (!saved) return initial;
      const parsed = JSON.parse(saved) as Partial<Record<StepId, boolean>>;
      return {
        schema: Boolean(parsed.schema),
        seed: Boolean(parsed.seed),
        admin: Boolean(parsed.admin),
        secrets: Boolean(parsed.secrets),
      };
    } catch {
      return initial;
    }
  });

  const [copiedTarget, setCopiedTarget] = useState<CopyTarget>(null);
  const [expandedSql, setExpandedSql] = useState<'schema' | 'seed' | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage quota errors
    }
  }, [completed]);

  const toggleStep = (step: StepId) => {
    setCompleted((prev) => ({...prev, [step]: !prev[step]}));
  };

  const handleCopy = async (target: Exclude<CopyTarget, null>, value: string) => {
    const ok = await copyTextSafely(value);
    if (ok) {
      setCopiedTarget(target);
      window.setTimeout(() => {
        setCopiedTarget((current) => (current === target ? null : current));
      }, 2000);
    } else if (target === 'schema' || target === 'seed') {
      setExpandedSql(target);
    }
  };

  const completedCount = Object.values(completed).filter(Boolean).length;

  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden max-w-4xl mx-auto">
      {/* Deep Navy Header Strip */}
      <div className="bg-[var(--color-sky)] border-b border-[var(--color-sky-deep)] px-5 py-5 sm:px-7 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
            <Database className="w-5 h-5 text-[var(--color-amber)]" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
              {title ?? t.setup.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[var(--color-on-sky-muted)] leading-relaxed max-w-2xl">
              {message ?? t.setup.subtitle}
            </p>
          </div>
        </div>

        <a
          href="https://supabase.com/dashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pop inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0"
        >
          <span>{t.setup.openSupabase}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Checklist Progress Header */}
      <div className="px-5 py-3.5 sm:px-7 bg-[var(--color-cloudy)] border-b border-[var(--color-border)] flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm font-semibold text-[var(--color-ink)] tabular-nums">
          {t.setup.progressPrefix} {completedCount} {t.setup.of} 4 {t.setup.stepsCompleted}
        </p>
        <div
          aria-hidden="true"
          className="w-28 sm:w-40 h-2 rounded-full bg-[var(--color-border)] overflow-hidden"
        >
          <div
            className="h-full bg-[var(--color-amber)] transition-all duration-300"
            style={{width: `${(completedCount / 4) * 100}%`}}
          />
        </div>
      </div>

      {/* 4 Interactive Steps */}
      <ol className="divide-y divide-[var(--color-border)]">
        {/* Step 01: Schema SQL */}
        <li className="p-5 sm:px-7 sm:py-5">
          <div className="flex items-start gap-3.5">
            <button
              type="button"
              onClick={() => toggleStep('schema')}
              aria-pressed={completed.schema}
              aria-label={t.setup.step1Title}
              className="mt-0.5 text-[var(--color-ink)] hover:text-[var(--color-amber-text)] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sky)] rounded"
            >
              {completed.schema ? (
                <CheckSquare className="w-5 h-5 text-[var(--color-amber-text)]" aria-hidden="true" />
              ) : (
                <Square className="w-5 h-5 text-[var(--color-muted)]" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <h4
                className={`text-sm sm:text-base font-bold ${
                  completed.schema ? 'text-[var(--color-muted)] line-through' : 'text-[var(--color-ink)]'
                }`}
              >
                {t.setup.step1Title}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {t.setup.step1Desc}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy('schema', schemaSql)}
                  className="btn-pop inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-xs font-bold whitespace-nowrap shrink-0"
                >
                  {copiedTarget === 'schema' ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copiedTarget === 'schema' ? t.setup.copiedLabel : t.setup.copySchemaBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setExpandedSql((prev) => (prev === 'schema' ? null : 'schema'))}
                  className="btn-pop inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cloudy)] text-xs font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0"
                >
                  <span>{expandedSql === 'schema' ? t.setup.hideSql : t.setup.viewSql}</span>
                  {expandedSql === 'schema' ? (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>

              {expandedSql === 'schema' && (
                <pre className="mt-3 p-3.5 rounded-lg bg-[#0F172A] text-slate-100 text-xs font-mono overflow-x-auto max-h-60 leading-relaxed select-all">
                  {schemaSql}
                </pre>
              )}
            </div>
          </div>
        </li>

        {/* Step 02: Sample Car Seed SQL */}
        <li className="p-5 sm:px-7 sm:py-5">
          <div className="flex items-start gap-3.5">
            <button
              type="button"
              onClick={() => toggleStep('seed')}
              aria-pressed={completed.seed}
              aria-label={t.setup.step2Title}
              className="mt-0.5 text-[var(--color-ink)] hover:text-[var(--color-amber-text)] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sky)] rounded"
            >
              {completed.seed ? (
                <CheckSquare className="w-5 h-5 text-[var(--color-amber-text)]" aria-hidden="true" />
              ) : (
                <Square className="w-5 h-5 text-[var(--color-muted)]" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <h4
                className={`text-sm sm:text-base font-bold ${
                  completed.seed ? 'text-[var(--color-muted)] line-through' : 'text-[var(--color-ink)]'
                }`}
              >
                {t.setup.step2Title}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {t.setup.step2Desc}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy('seed', seedSql)}
                  className="btn-pop inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--color-sky)] hover:bg-[var(--color-sky-deep)] text-white text-xs font-bold whitespace-nowrap shrink-0"
                >
                  {copiedTarget === 'seed' ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copiedTarget === 'seed' ? t.setup.copiedLabel : t.setup.copySeedBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setExpandedSql((prev) => (prev === 'seed' ? null : 'seed'))}
                  className="btn-pop inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cloudy)] text-xs font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0"
                >
                  <span>{expandedSql === 'seed' ? t.setup.hideSql : t.setup.viewSql}</span>
                  {expandedSql === 'seed' ? (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </div>

              {expandedSql === 'seed' && (
                <pre className="mt-3 p-3.5 rounded-lg bg-[#0F172A] text-slate-100 text-xs font-mono overflow-x-auto max-h-60 leading-relaxed select-all">
                  {seedSql}
                </pre>
              )}
            </div>
          </div>
        </li>

        {/* Step 03: Admin Account */}
        <li className="p-5 sm:px-7 sm:py-5">
          <div className="flex items-start gap-3.5">
            <button
              type="button"
              onClick={() => toggleStep('admin')}
              aria-pressed={completed.admin}
              aria-label={t.setup.step3Title}
              className="mt-0.5 text-[var(--color-ink)] hover:text-[var(--color-amber-text)] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sky)] rounded"
            >
              {completed.admin ? (
                <CheckSquare className="w-5 h-5 text-[var(--color-amber-text)]" aria-hidden="true" />
              ) : (
                <Square className="w-5 h-5 text-[var(--color-muted)]" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <h4
                className={`text-sm sm:text-base font-bold ${
                  completed.admin ? 'text-[var(--color-muted)] line-through' : 'text-[var(--color-ink)]'
                }`}
              >
                {t.setup.step3Title}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {t.setup.step3Desc}
              </p>
            </div>
          </div>
        </li>

        {/* Step 04: AI Studio Secrets */}
        <li className="p-5 sm:px-7 sm:py-5">
          <div className="flex items-start gap-3.5">
            <button
              type="button"
              onClick={() => toggleStep('secrets')}
              aria-pressed={completed.secrets}
              aria-label={t.setup.step4Title}
              className="mt-0.5 text-[var(--color-ink)] hover:text-[var(--color-amber-text)] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-sky)] rounded"
            >
              {completed.secrets ? (
                <CheckSquare className="w-5 h-5 text-[var(--color-amber-text)]" aria-hidden="true" />
              ) : (
                <Square className="w-5 h-5 text-[var(--color-muted)]" aria-hidden="true" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <h4
                className={`text-sm sm:text-base font-bold ${
                  completed.secrets ? 'text-[var(--color-muted)] line-through' : 'text-[var(--color-ink)]'
                }`}
              >
                {t.setup.step4Title}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[var(--color-ink-secondary)] leading-relaxed">
                {t.setup.step4Desc}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleCopy('urlVar', 'VITE_SUPABASE_URL')}
                  className="btn-pop inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-cloudy)] hover:bg-[var(--color-surface)] text-xs font-mono font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0"
                >
                  {copiedTarget === 'urlVar' ? (
                    <Check className="w-3.5 h-3.5 text-[var(--color-amber-text)] shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--color-muted)] shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copiedTarget === 'urlVar' ? t.setup.copiedVar : t.setup.copyUrlVar}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('keyVar', 'VITE_SUPABASE_ANON_KEY')}
                  className="btn-pop inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-cloudy)] hover:bg-[var(--color-surface)] text-xs font-mono font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0"
                >
                  {copiedTarget === 'keyVar' ? (
                    <Check className="w-3.5 h-3.5 text-[var(--color-amber-text)] shrink-0" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[var(--color-muted)] shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {copiedTarget === 'keyVar' ? t.setup.copiedVar : t.setup.copyKeyVar}
                  </span>
                </button>
              </div>

              <p className="mt-3 text-xs font-medium text-[var(--color-amber-text)] leading-relaxed">
                {t.setup.step4SecurityNote}
              </p>
            </div>
          </div>
        </li>
      </ol>
    </div>
  );
}
