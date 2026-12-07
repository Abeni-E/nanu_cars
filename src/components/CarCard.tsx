import {ArrowRight, Car as CarIcon, Images} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useLanguage} from '../i18n/LanguageContext';
import {type Car, formatETB, formatMileage} from '../types/database';
import {CarImage} from './CarImage';

interface CarCardProps {
  car: Car;
}

export function CarCard({car}: CarCardProps) {
  const {t} = useLanguage();
  const mainImage = car.images[0];
  const photoCount = car.images.length;
  const fullName = `${car.make} ${car.model}`.trim();

  return (
    <Link
      to={`/cars/${car.id}`}
      className="group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--color-sky-deep)] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-cloudy)]">
        <CarImage
          src={mainImage}
          alt={`${car.year} ${fullName}`}
          fallbackLabel={`${car.year} ${fullName}`}
          className="transition-transform duration-200 group-hover:scale-[1.02]"
        />
        {photoCount > 1 && (
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-semibold tabular-nums">
            <Images className="w-3 h-3" aria-hidden="true" />
            <span>{photoCount}</span>
          </span>
        )}
      </div>

      <div className="p-3 sm:p-5 flex flex-col flex-1 justify-between gap-2.5 sm:gap-4">
        <div>
          <p className="text-[10px] sm:text-xs font-medium text-[var(--color-muted)] tabular-nums truncate">
            {car.year}
            <span aria-hidden="true"> · </span>
            {formatMileage(car.mileage)}
            <span aria-hidden="true" className="hidden sm:inline">
              {' '}
              · {car.transmission}
            </span>
          </p>
          <h3 className="mt-1 sm:mt-1.5 text-sm sm:text-lg font-semibold text-[var(--color-ink)] leading-snug line-clamp-1">
            {fullName}
          </h3>
          <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[var(--color-muted)] line-clamp-1">
            {car.fuel_type}
            {car.condition ? ` · ${car.condition}` : ''}
            {car.color ? ` · ${car.color}` : ''}
          </p>
        </div>

        <div className="pt-2 sm:pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-1.5 sm:gap-3">
          <span className="text-xs sm:text-lg font-bold text-[var(--color-amber-text)] tabular-nums whitespace-nowrap">
            {formatETB(car.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-amber-text)] transition-colors whitespace-nowrap shrink-0">
            <span className="hidden sm:inline">{t.cars.viewDetails}</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function EmptyCarPlaceholderCard() {
  return (
    <div
      aria-hidden="true"
      className="bg-[var(--color-surface)]/55 border border-dashed border-[var(--color-border)] rounded-xl overflow-hidden flex flex-col select-none"
    >
      <div className="aspect-[4/3] w-full bg-[var(--color-cloudy)]/80 border-b border-dashed border-[var(--color-border)] flex items-center justify-center">
        <CarIcon className="w-8 h-8 sm:w-10 sm:h-10 text-[var(--color-muted)]/25" />
      </div>

      <div className="p-3 sm:p-5 flex flex-col flex-1 justify-between gap-2.5 sm:gap-4">
        <div className="space-y-2">
          <div className="h-2.5 w-1/2 rounded bg-[var(--color-border)]/55" />
          <div className="h-4 sm:h-5 w-3/4 rounded bg-[var(--color-border)]/65" />
          <div className="h-2.5 w-2/3 rounded bg-[var(--color-border)]/45" />
        </div>

        <div className="pt-2 sm:pt-3 border-t border-dashed border-[var(--color-border)] flex items-center justify-between gap-2">
          <div className="h-3.5 sm:h-4 w-2/5 rounded bg-[var(--color-border)]/55" />
          <div className="h-3 w-4 rounded bg-[var(--color-border)]/40" />
        </div>
      </div>
    </div>
  );
}

interface StaggeredCarGridProps {
  cars: Car[];
  minSlots?: number;
}

export function StaggeredCarGrid({cars, minSlots = 6}: StaggeredCarGridProps) {
  const placeholderCount = minSlots > 0 ? Math.max(0, minSlots - cars.length) : 0;
  const slots: Array<Car | null> = [
    ...cars,
    ...Array.from({length: placeholderCount}, () => null),
  ];

  const leftColumn = slots.filter((_, idx) => idx % 2 === 0);
  const rightColumn = slots.filter((_, idx) => idx % 2 === 1);

  return (
    <div className="grid grid-cols-2 gap-3.5 sm:gap-6 items-start pb-6 sm:pb-10">
      <div className="flex flex-col gap-3.5 sm:gap-6">
        {leftColumn.map((item, idx) =>
          item ? (
            <CarCard key={item.id} car={item} />
          ) : (
            <EmptyCarPlaceholderCard key={`empty-left-${idx}`} />
          ),
        )}
      </div>

      <div className="flex flex-col gap-3.5 sm:gap-6 mt-6 sm:mt-10">
        {rightColumn.map((item, idx) =>
          item ? (
            <CarCard key={item.id} car={item} />
          ) : (
            <EmptyCarPlaceholderCard key={`empty-right-${idx}`} />
          ),
        )}
      </div>
    </div>
  );
}
