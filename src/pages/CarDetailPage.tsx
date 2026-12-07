import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Phone,
  Send,
} from 'lucide-react';
import {type FormEvent, type TouchEvent, useEffect, useRef, useState} from 'react';
import {useParams} from 'react-router-dom';
import {CarImage} from '../components/CarImage';
import {PopLink} from '../components/PopLink';
import {SetupNotice} from '../components/SetupNotice';
import {COMPANY_CONFIG} from '../config/company';
import {useLanguage} from '../i18n/LanguageContext';
import {fetchCarById, isSupabaseConfigured, submitInquiry} from '../lib/supabase';
import {type Car, formatETB, formatMileage} from '../types/database';

export function CarDetailPage() {
  const {id} = useParams<{id: string}>();
  const {t} = useLanguage();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  // Inquiry form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [messageEdited, setMessageEdited] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || !isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveImageIndex(0);
    setMessageEdited(false);

    fetchCarById(id)
      .then((data) => {
        if (!cancelled) {
          setCar(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load vehicle details.');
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
  }, [id]);

  useEffect(() => {
    if (car && !messageEdited) {
      const fullName = `${car.year} ${car.make} ${car.model}`.trim();
      setMessage(
        `${t.detail.defaultMessagePrefix} ${fullName} ${t.detail.defaultMessageMiddle} ${formatETB(car.price)} ${t.detail.defaultMessageSuffix}`,
      );
    }
  }, [car, messageEdited, t.detail]);

  const handleInquirySubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!car) return;

    setSubmitError(null);
    setSubmitSuccess(false);

    if (!name.trim() || !phone.trim() || !email.trim() || !message.trim()) {
      setSubmitError(t.detail.requiredError);
      return;
    }

    setSubmitting(true);
    try {
      await submitInquiry({
        car_id: car.id,
        name,
        phone,
        email,
        message,
      });
      setSubmitSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
    } catch (err: unknown) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not send your inquiry. Please call us directly.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isSupabaseConfigured) {
    return (
      <section className="bg-[var(--color-cloudy)] py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SetupNotice />
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="bg-[var(--color-cloudy)] py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 animate-pulse space-y-6">
          <div className="h-5 w-40 bg-[var(--color-border)] rounded" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 aspect-[16/10] bg-[var(--color-sky-tint)] rounded-xl" />
            <div className="lg:col-span-5 h-96 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl" />
          </div>
        </div>
      </section>
    );
  }

  if (error || !car) {
    return (
      <section className="bg-[var(--color-cloudy)] py-14 min-h-[60vh]">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-8">
          <h1 className="text-xl font-bold text-[var(--color-ink)]">
            {error ? t.detail.errorTitle : t.detail.notFoundTitle}
          </h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">
            {error ?? t.detail.notFoundDesc}
          </p>
          <PopLink
            to="/cars"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.detail.browseAvailable}</span>
          </PopLink>
        </div>
      </section>
    );
  }

  const images = car.images.length > 0 ? car.images : [null];
  const fullName = `${car.make} ${car.model}`.trim();

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 35) return;
    if (delta > 0) {
      handlePrevImage();
    } else {
      handleNextImage();
    }
  };

  return (
    <div className="bg-[var(--color-cloudy)] min-h-screen">
      {/* Blue-Black Breadcrumb Strip */}
      <div className="bg-[var(--color-sky)] border-b border-[var(--color-sky-deep)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <PopLink
            to="/cars"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold text-[var(--color-on-sky)] hover:bg-white/10 whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.detail.backToCars}</span>
          </PopLink>
          <span className="text-xs sm:text-sm font-medium text-[var(--color-on-sky-muted)] truncate tabular-nums">
            {car.year} {fullName}
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Gallery, Description & Features */}
          <div className="lg:col-span-7 space-y-6">
            {/* Photo Gallery */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-3 sm:p-4">
              <div
                tabIndex={images.length > 1 ? 0 : undefined}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onKeyDown={(e) => {
                  if (images.length <= 1) return;
                  if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    handlePrevImage();
                  } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    handleNextImage();
                  }
                }}
                aria-label={`${car.year} ${fullName} photo gallery`}
                className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[var(--color-cloudy)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
              >
                <CarImage
                  src={images[activeImageIndex]}
                  alt={`${car.year} ${fullName} — Photo ${activeImageIndex + 1}`}
                  fallbackLabel={`${car.year} ${fullName}`}
                />

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--color-surface)]/90 hover:bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] flex items-center justify-center shadow-sm transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--color-surface)]/90 hover:bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border)] flex items-center justify-center shadow-sm transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                    <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/75 text-white text-xs font-semibold tabular-nums">
                      {activeImageIndex + 1} / {images.length}
                    </span>
                  </>
                )}
              </div>

              {images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 sm:grid-cols-5 gap-2.5">
                  {images.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl ?? 'empty'}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-all ${
                        idx === activeImageIndex
                          ? 'border-[var(--color-amber)]'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <CarImage
                        src={imgUrl}
                        alt={`${car.year} ${fullName} thumbnail ${idx + 1}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
              <h2 className="text-lg font-semibold text-[var(--color-ink)]">{t.detail.overview}</h2>
              <p className="mt-3 text-sm sm:text-base text-[var(--color-ink-secondary)] leading-relaxed whitespace-pre-line">
                {car.description || t.detail.defaultOverview}
              </p>
            </div>

            {/* Features List */}
            {car.features.length > 0 && (
              <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
                <h2 className="text-lg font-semibold text-[var(--color-ink)]">
                  {t.detail.keyFeatures}
                </h2>
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 list-disc list-inside text-sm text-[var(--color-ink-secondary)]">
                  {car.features.map((feature, index) => (
                    <li key={`${feature}-${index}`} className="leading-relaxed">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column: Specs, Direct Call & Inquiry Form */}
          <div className="lg:col-span-5 space-y-6">
            {/* Summary & Specs Card */}
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-6">
              <p className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
                {car.year}
                <span aria-hidden="true"> · </span>
                {car.condition || 'Imported'}
                <span aria-hidden="true"> · </span>
                {car.status === 'sold' ? t.detail.sold : t.detail.available}
              </p>
              <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-ink)]">
                {fullName}
              </h1>
              <p className="mt-3 text-2xl sm:text-3xl font-extrabold text-[var(--color-amber-text)] tabular-nums">
                {formatETB(car.price)}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 pt-5 border-t border-[var(--color-border)] text-sm">
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.makeModel}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)]">{fullName}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.year}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)] tabular-nums">
                    {car.year}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.mileage}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)] tabular-nums">
                    {formatMileage(car.mileage)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.fuelType}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)]">
                    {car.fuel_type || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.transmission}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)]">
                    {car.transmission || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.color}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)]">
                    {car.color || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[var(--color-muted)]">{t.detail.condition}</dt>
                  <dd className="mt-0.5 font-semibold text-[var(--color-ink)]">
                    {car.condition || '—'}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 pt-5 border-t border-[var(--color-border)]">
                <a
                  href={COMPANY_CONFIG.phoneHref}
                  className="btn-pop w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-sm font-bold"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {t.detail.callNowPrefix} ({COMPANY_CONFIG.phoneDisplay})
                  </span>
                </a>
              </div>
            </div>

            {/* Inquiry Form Card */}
            <div
              id="inquiry-form"
              className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 sm:p-6"
            >
              <h2 className="text-base sm:text-lg font-semibold text-[var(--color-ink)]">
                {t.detail.sendInquiryTitle}
              </h2>
              <p className="sm:hidden mt-0.5 text-xs text-[var(--color-muted)]">
                {t.detail.sendInquirySubtitleMobile}
              </p>
              <p className="hidden sm:block mt-1 text-xs text-[var(--color-muted)]">
                {t.detail.sendInquirySubtitle}
              </p>

              {submitSuccess ? (
                <div className="mt-4 sm:mt-5 p-3.5 sm:p-4 rounded-lg bg-[var(--color-sky-tint)] border border-[var(--color-sky-deep)] flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--color-ink)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-ink)]">
                      {t.detail.inquirySuccessTitle}
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-ink-secondary)] leading-relaxed">
                      {t.detail.inquirySuccessDesc}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitSuccess(false)}
                      className="btn-pop mt-3 px-2.5 py-1 rounded-md text-xs font-semibold text-[var(--color-amber-text)] hover:bg-[var(--color-surface)]"
                    >
                      {t.detail.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-3.5 sm:mt-5 space-y-3 sm:space-y-4">
                  {submitError && (
                    <div
                      role="alert"
                      className="p-3 rounded-lg bg-[var(--color-amber-tint)] border border-[var(--color-amber)]/40 text-xs text-[var(--color-amber-text)] font-medium"
                    >
                      {submitError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                    >
                      {t.detail.nameLabel}
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.detail.namePlaceholder}
                      className="w-full h-9 sm:h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                      >
                        {t.detail.phoneLabel}
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+251 9..."
                        className="w-full h-9 sm:h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-sky-deep)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                      >
                        {t.detail.emailLabel}
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-9 sm:h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-xs font-semibold text-[var(--color-ink)] mb-1"
                    >
                      {t.detail.messageLabel}
                    </label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => {
                        setMessageEdited(true);
                        setMessage(e.target.value);
                      }}
                      className="w-full p-2.5 sm:p-3 sm:min-h-[112px] rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] leading-relaxed focus:outline-none focus:border-[var(--color-sky-deep)]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-pop w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] disabled:opacity-60 text-[var(--color-ink)] text-sm font-bold"
                  >
                    <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{submitting ? t.detail.sending : t.detail.sendInquiryBtn}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
