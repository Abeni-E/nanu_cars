import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Phone,
  Send,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {motion, MotionConfig} from 'motion/react';
import {useEffect, useState} from 'react';
import {StaggeredCarGrid} from '../components/CarCard';
import {CarImage} from '../components/CarImage';
import {PopLink} from '../components/PopLink';
import {SetupNotice} from '../components/SetupNotice';
import {COMPANY_CONFIG} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import {fetchAvailableCars, isSupabaseConfigured} from '../lib/supabase';
import type {Car} from '../types/database';

const HERO_IMAGE_PATH = '/src/assets/images/hero_imported_car_1796492743094.jpg';

export function HomePage() {
  const {t} = useLanguage();
  const [featuredCars, setFeaturedCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const [activePillarId, setActivePillarId] = useState<string>('inspected');

  const whyChoosePillars = [
    {
      id: 'inspected',
      ...t.home.pillars.inspected,
      ctaTo: '/cars',
      icon: ShieldCheck,
    },
    {
      id: 'pricing',
      ...t.home.pillars.pricing,
      ctaTo: '/cars',
      icon: Wallet,
    },
    {
      id: 'support',
      ...t.home.pillars.support,
      ctaTo: '/#contact',
      icon: CheckCircle2,
    },
  ] as const;

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchAvailableCars(6)
      .then((cars) => {
        if (!cancelled) {
          setFeaturedCars(cars);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load featured vehicles.');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const inquiryLink = featuredCars.length > 0 ? `/cars/${featuredCars[0].id}#inquiry-form` : '/cars';

  return (
    <div>
      {/* Hero Section — Compact Copy, Car Photo Behind Text */}
      <section className="relative overflow-hidden bg-[var(--color-sky)] border-b border-[var(--color-sky-deep)]">
        <div className="absolute inset-0 pointer-events-none">
          <CarImage
            src={HERO_IMAGE_PATH}
            alt="Silver imported luxury crossover SUV parked outside showroom"
            fallbackLabel={COMPANY_CONFIG.name}
            className="w-full h-full object-cover object-[center_48%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#14213D]/95 via-[#14213D]/82 to-[#14213D]/42"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#14213D]/88 via-transparent to-[#14213D]/50 lg:hidden"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 lg:py-14">
          <div className="max-w-lg">
            <p className="text-xs sm:text-sm font-semibold text-[var(--color-on-sky-muted)] tracking-wide">
              {t.home.heroTagline}
            </p>
            <h1
              className="mt-1.5 font-extrabold tracking-tight text-white leading-[1.12] [text-wrap:balance]"
              style={{fontSize: 'clamp(1.75rem, 3.2vw, 2.65rem)'}}
            >
              {t.home.heroTitle}
            </h1>
            <p className="mt-2.5 text-xs sm:text-base text-white/90 leading-relaxed max-w-md">
              {t.home.heroSubtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <PopLink
                to="/cars"
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{t.home.browseCars}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </PopLink>
              <a
                href={COMPANY_CONFIG.phoneHref}
                className="btn-pop inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[var(--color-surface)] hover:bg-[var(--color-cloudy)] text-[var(--color-ink)] border border-[var(--color-sky-deep)] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                <span>{t.home.callUs}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars Section — 2-Column Offset Grid with Empty Placeholders */}
      <section className="bg-[var(--color-cloudy)] py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div>
              <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                {t.home.featuredTitle}
              </h2>
              <p className="mt-1 text-xs sm:text-base text-[var(--color-muted)]">
                {t.home.featuredSubtitle}
              </p>
            </div>
            <PopLink
              to="/cars"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold text-[var(--color-amber-text)] hover:bg-[var(--color-amber-tint)] whitespace-nowrap shrink-0 w-fit"
            >
              <span>{t.home.browseAllCars}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </PopLink>
          </div>

          {!isSupabaseConfigured ? (
            <SetupNotice />
          ) : loading ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-6 items-start pb-6 sm:pb-10">
              <div className="flex flex-col gap-3.5 sm:gap-6">
                {[0, 2, 4].map((idx) => (
                  <div
                    key={idx}
                    className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-[var(--color-sky-tint)]" />
                    <div className="p-3 sm:p-5 space-y-2.5">
                      <div className="h-3 w-2/3 bg-[var(--color-cloudy)] rounded" />
                      <div className="h-4 sm:h-5 w-3/4 bg-[var(--color-cloudy)] rounded" />
                      <div className="pt-2.5 border-t border-[var(--color-border)] flex justify-between">
                        <div className="h-4 w-1/3 bg-[var(--color-cloudy)] rounded" />
                        <div className="h-3 w-1/5 bg-[var(--color-cloudy)] rounded" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3.5 sm:gap-6 mt-6 sm:mt-10">
                {[1, 3, 5].map((idx) => (
                  <div
                    key={idx}
                    className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-[var(--color-sky-tint)]" />
                    <div className="p-3 sm:p-5 space-y-2.5">
                      <div className="h-3 w-2/3 bg-[var(--color-cloudy)] rounded" />
                      <div className="h-4 sm:h-5 w-3/4 bg-[var(--color-cloudy)] rounded" />
                      <div className="pt-2.5 border-t border-[var(--color-border)] flex justify-between">
                        <div className="h-4 w-1/3 bg-[var(--color-cloudy)] rounded" />
                        <div className="h-3 w-1/5 bg-[var(--color-cloudy)] rounded" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : error ? (
            <SetupNotice
              title="Unable to Load Inventory"
              message={`${error}. Verify your Supabase tables and Row Level Security policies using supabase/schema.sql.`}
            />
          ) : featuredCars.length === 0 ? (
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-8 text-center max-w-xl mx-auto">
              <p className="text-base font-semibold text-[var(--color-ink)]">
                {t.home.noVehiclesTitle}
              </p>
              <p className="mt-1.5 text-sm text-[var(--color-muted)]">
                {t.home.noVehiclesSubtitle}
              </p>
              <PopLink
                to="/admin"
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-sm font-bold"
              >
                {t.home.goToAdmin}
              </PopLink>
            </div>
          ) : (
            <StaggeredCarGrid cars={featuredCars} minSlots={6} />
          )}
        </div>
      </section>

      {/* Why Choose Us / About Us Section — Compact on Mobile, Concise Text */}
      <section
        id="why-choose-us"
        className="bg-[var(--color-sky)] border-y border-[var(--color-sky-deep)] py-7 sm:py-12 overflow-x-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-xl mb-4 sm:mb-7">
            <h2 className="text-lg sm:text-3xl font-bold tracking-tight text-[var(--color-on-sky)]">
              {t.home.whyChoosePrefix} {COMPANY_CONFIG.name}
            </h2>
            <p className="mt-1 text-xs sm:text-base text-[var(--color-on-sky-muted)]">
              {t.home.whyChooseSubtitle}
            </p>
          </div>

          <MotionConfig reducedMotion="user">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-5">
              {whyChoosePillars.map((pillar, index) => {
                const Icon = pillar.icon;
                const isSelected = activePillarId === pillar.id;

                return (
                  <motion.div
                    key={pillar.id}
                    initial={{opacity: 0, x: -80}}
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: false, amount: 0.12}}
                    transition={{
                      duration: 0.85,
                      delay: index * 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{y: -4}}
                    onClick={() => setActivePillarId(pillar.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePillarId(pillar.id);
                      }
                    }}
                    className={`rounded-xl p-3 sm:p-4 bg-black text-white cursor-pointer transition-[border-color,box-shadow] duration-200 flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F57C00] ${
                      isSelected
                        ? 'border border-[#FB923C] shadow-[0_0_24px_rgba(245,124,0,0.72),inset_0_0_10px_rgba(245,124,0,0.18)]'
                        : 'border border-[#F57C00]/80 shadow-[0_0_14px_rgba(245,124,0,0.38)] hover:border-[#FB923C] hover:shadow-[0_0_22px_rgba(245,124,0,0.65)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-md bg-[#14213D] border border-[#F57C00]/75 shadow-[0_0_10px_rgba(245,124,0,0.35)] flex items-center justify-center shrink-0">
                          <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FDBA74]" aria-hidden="true" />
                        </div>
                        <h3 className="text-xs sm:text-base font-semibold text-white leading-snug">
                          {pillar.title}
                        </h3>
                      </div>

                      <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-sm text-white/85 leading-snug sm:leading-relaxed">
                        {pillar.summary}
                      </p>

                      {isSelected && (
                        <p className="hidden sm:block mt-2 pt-2 border-t border-white/15 text-xs text-white/90 leading-relaxed">
                          {pillar.detail}
                        </p>
                      )}
                    </div>

                    <div className="mt-2 sm:mt-3 pt-2 border-t border-white/15 flex items-center justify-between text-[11px] sm:text-xs font-semibold gap-2">
                      <span className="text-[#FDBA74]">
                        {isSelected ? t.home.selectedLabel : t.home.tapToInspect}
                      </span>
                      <PopLink
                        to={pillar.ctaTo}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-white hover:text-[#FDBA74] hover:bg-white/10"
                      >
                        <span>{pillar.ctaLabel}</span>
                        <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" aria-hidden="true" />
                      </PopLink>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </MotionConfig>
        </div>
      </section>

      {/* Contact & Inquiry Section — Smaller & Less Text on Mobile, Inner Navy Box */}
      <section id="contact" className="bg-[var(--color-cloudy)] py-8 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-[var(--color-sky)] border border-[var(--color-sky-deep)] rounded-xl p-4 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-4">
              <h2 className="sm:hidden text-lg font-bold tracking-tight text-white">
                {t.home.contactTitleMobile}
              </h2>
              <h2 className="hidden sm:block text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {t.home.contactTitle}
              </h2>

              <p className="sm:hidden text-xs text-[var(--color-on-sky-muted)] leading-snug">
                {t.home.contactSubtitleMobile}
              </p>
              <p className="hidden sm:block text-sm sm:text-base text-[var(--color-on-sky-muted)] leading-relaxed max-w-xl">
                {t.home.contactSubtitle}
              </p>

              <div className="pt-1 sm:pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm max-w-md">
                <div className="flex items-start gap-2">
                  <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--color-amber)] mt-0.5 sm:mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">{t.home.phoneLabel}</p>
                    <a
                      href={COMPANY_CONFIG.phoneHref}
                      className="text-[var(--color-on-sky-muted)] hover:text-white tabular-nums"
                    >
                      {COMPANY_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="hidden sm:flex items-start gap-2">
                  <Clock className="w-4 h-4 text-[var(--color-amber)] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">{t.home.hoursLabel}</p>
                    <p className="text-[var(--color-on-sky-muted)]">{t.home.hoursShort}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2.5 sm:gap-3 items-stretch sm:items-start lg:items-end">
              <a
                href={COMPANY_CONFIG.phoneHref}
                className="btn-pop w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-xs sm:text-sm font-bold whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {t.home.callPrefix} {COMPANY_CONFIG.phoneDisplay}
                </span>
              </a>

              <PopLink
                to={inquiryLink}
                className="w-full sm:w-auto lg:w-64 inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg bg-black hover:bg-[#111111] text-white border border-white/25 text-xs sm:text-sm font-semibold whitespace-nowrap"
              >
                <span>{t.home.openInquiryForm}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </PopLink>

              <a
                href={COMPANY_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pop self-center lg:self-end inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[var(--color-sky-deep)] hover:bg-black text-white border border-white/20 text-[11px] sm:text-xs font-semibold whitespace-nowrap"
              >
                <Send className="w-3 h-3 text-[var(--color-amber)] shrink-0" aria-hidden="true" />
                <span>{t.home.telegramChannel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
