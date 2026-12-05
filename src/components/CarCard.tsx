import {ArrowRight} from 'lucide-react';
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
  const fullName = `${car.make} ${car.model}`.trim();

  return (
    <Link
      to={`/cars/${car.id}`}
      className="group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--color-sky-deep)] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)]"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--color-cloudy)]">
        <CarImage
          src={mainImage}
          alt={`${car.year} ${fullName}`}
          fallbackLabel={`${car.year} ${fullName}`}
          className="transition-transform duration-200 group-hover:scale-[1.02]"
        />
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[var(--color-muted)] tabular-nums">
            {car.year}
            <span aria-hidden="true"> · </span>
            {formatMileage(car.mileage)}
            <span aria-hidden="true"> · </span>
            {car.transmission}
          </p>
          <h3 className="mt-1.5 text-lg font-semibold text-[var(--color-ink)] leading-snug line-clamp-1">
            {fullName}
          </h3>
          <p className="mt-1 text-xs text-[var(--color-muted)] line-clamp-1">
            {car.fuel_type}
            {car.condition ? ` · ${car.condition}` : ''}
            {car.color ? ` · ${car.color}` : ''}
          </p>
        </div>

        <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-3">
          <span className="text-base sm:text-lg font-bold text-[var(--color-amber-text)] tabular-nums whitespace-nowrap">
            {formatETB(car.price)}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-amber-text)] transition-colors whitespace-nowrap shrink-0">
            <span>{t.cars.viewDetails}</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
