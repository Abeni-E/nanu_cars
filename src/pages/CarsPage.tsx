import {RotateCcw, Search} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {StaggeredCarGrid} from '../components/CarCard';
import {SetupNotice} from '../components/SetupNotice';
import {useLanguage} from '../i18n/LanguageContext';
import {fetchAvailableCars, isSupabaseConfigured} from '../lib/supabase';
import type {Car} from '../types/database';

type SortOption = 'newest' | 'price-asc' | 'price-desc';

export function CarsPage() {
  const {t} = useLanguage();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState<boolean>(isSupabaseConfigured);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMake, setSelectedMake] = useState('all');
  const [selectedYear, setSelectedYear] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchAvailableCars()
      .then((data) => {
        if (!cancelled) {
          setCars(data);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to fetch vehicles.');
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

  const availableMakes = useMemo(() => {
    const makes = new Set(cars.map((c) => c.make).filter(Boolean));
    return Array.from(makes).sort((a, b) => a.localeCompare(b));
  }, [cars]);

  const availableYears = useMemo(() => {
    const years = new Set(cars.map((c) => c.year).filter((y) => Number.isFinite(y) && y > 0));
    return Array.from(years).sort((a, b) => b - a);
  }, [cars]);

  const filteredCars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const min = minPrice.trim() ? Number(minPrice) : null;
    const max = maxPrice.trim() ? Number(maxPrice) : null;

    const filtered = cars.filter((car) => {
      if (selectedMake !== 'all' && car.make !== selectedMake) {
        return false;
      }
      if (selectedYear !== 'all' && String(car.year) !== selectedYear) {
        return false;
      }
      if (min !== null && Number.isFinite(min) && car.price < min) {
        return false;
      }
      if (max !== null && Number.isFinite(max) && car.price > max) {
        return false;
      }
      if (query) {
        const haystack =
          `${car.make} ${car.model} ${car.year} ${car.color} ${car.fuel_type} ${car.transmission} ${car.condition}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [cars, searchQuery, selectedMake, selectedYear, minPrice, maxPrice, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedMake !== 'all' ||
    selectedYear !== 'all' ||
    minPrice.trim() !== '' ||
    maxPrice.trim() !== '';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedMake('all');
    setSelectedYear('all');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('newest');
  };

  return (
    <div>
      {/* Deep Navy Header Band */}
      <section className="bg-[var(--color-sky)] border-b border-[var(--color-sky-deep)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-on-sky)]">
            {t.cars.title}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--color-on-sky-muted)] tabular-nums">
            {loading
              ? t.cars.loading
              : `${filteredCars.length} ${
                  filteredCars.length === 1 ? t.cars.vehicleSingular : t.cars.vehiclePlural
                } ${t.cars.readyForViewing}`}
          </p>
        </div>
      </section>

      {/* Main Filter & Grid Section */}
      <section className="bg-[var(--color-cloudy)] py-8 sm:py-12 min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Search & Filter Controls */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {/* Search */}
              <div className="sm:col-span-2">
                <label
                  htmlFor="car-search"
                  className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
                >
                  {t.cars.searchLabel}
                </label>
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[var(--color-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="car-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.cars.searchPlaceholder}
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                  />
                </div>
              </div>

              {/* Make */}
              <div>
                <label
                  htmlFor="filter-make"
                  className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
                >
                  {t.cars.makeLabel}
                </label>
                <select
                  id="filter-make"
                  value={selectedMake}
                  onChange={(e) => setSelectedMake(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                >
                  <option value="all">{t.cars.allMakes}</option>
                  {availableMakes.map((make) => (
                    <option key={make} value={make}>
                      {make}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div>
                <label
                  htmlFor="filter-year"
                  className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
                >
                  {t.cars.yearLabel}
                </label>
                <select
                  id="filter-year"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] tabular-nums focus:outline-none focus:border-[var(--color-sky-deep)]"
                >
                  <option value="all">{t.cars.allYears}</option>
                  {availableYears.map((year) => (
                    <option key={year} value={String(year)}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="sm:col-span-2 lg:col-span-1">
                <label
                  htmlFor="filter-min-price"
                  className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
                >
                  {t.cars.priceRangeLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    id="filter-min-price"
                    type="number"
                    min="0"
                    step="100000"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder={t.cars.minPlaceholder}
                    aria-label="Minimum price in ETB"
                    className="w-full h-10 px-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] tabular-nums placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                  />
                  <input
                    id="filter-max-price"
                    type="number"
                    min="0"
                    step="100000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder={t.cars.maxPlaceholder}
                    aria-label="Maximum price in ETB"
                    className="w-full h-10 px-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] tabular-nums placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                  />
                </div>
              </div>

              {/* Sort */}
              <div>
                <label
                  htmlFor="sort-cars"
                  className="block text-xs font-semibold text-[var(--color-ink)] mb-1.5"
                >
                  {t.cars.sortLabel}
                </label>
                <select
                  id="sort-cars"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full h-10 px-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-ink)] focus:outline-none focus:border-[var(--color-sky-deep)]"
                >
                  <option value="newest">{t.cars.sortNewest}</option>
                  <option value="price-asc">{t.cars.sortPriceAsc}</option>
                  <option value="price-desc">{t.cars.sortPriceDesc}</option>
                </select>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="mt-4 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs">
                <span className="text-[var(--color-muted)] tabular-nums">
                  {t.cars.showingPrefix} {filteredCars.length} {t.cars.of} {cars.length}{' '}
                  {t.cars.availableVehiclesSuffix}
                </span>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-pop inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-semibold text-[var(--color-amber-text)] hover:bg-[var(--color-amber-tint)] whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.cars.resetFilters}</span>
                </button>
              </div>
            )}
          </div>

          {/* Results */}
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
              title="Unable to Load Vehicles"
              message={`${error}. Please confirm your Supabase URL, anon key, and SQL policies.`}
            />
          ) : filteredCars.length === 0 ? (
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl p-10 text-center max-w-xl mx-auto">
              <h2 className="text-lg font-semibold text-[var(--color-ink)]">
                {cars.length === 0 ? t.cars.emptyTitle : t.cars.emptyMatchingTitle}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-muted)]">
                {cars.length === 0 ? t.cars.emptyDesc : t.cars.emptyMatchingDesc}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-pop mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--color-amber)] hover:bg-[var(--color-amber-hover)] text-[var(--color-ink)] text-sm font-bold"
                >
                  {t.cars.clearFilters}
                </button>
              )}
            </div>
          ) : (
            <StaggeredCarGrid
              cars={filteredCars}
              minSlots={hasActiveFilters ? 0 : 6}
            />
          )}
        </div>
      </section>
    </div>
  );
}
