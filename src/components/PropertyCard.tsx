import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import type { Property } from '../types';
import { formatMonthlyPrice } from '../utils/formatters';
import { DirectionalArrow } from './DirectionalArrow';

interface PropertyCardProps {
  property: Property;
  aspectClass?: string;
}

export function PropertyCard({ property, aspectClass = 'aspect-[4/3]' }: PropertyCardProps) {
  const { lang, t, pick } = useLanguage();
  const isAvailable = property.availability === 'available';

  return (
    <article className="group flex flex-col">
      <Link
        to={`/properties/${property.slug}`}
        className={`relative block w-full overflow-hidden bg-muted ${aspectClass}`}
      >
        <img
          src={property.image}
          alt={pick(property.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
          <span
            className={`px-3 py-1.5 border ${
              isAvailable
                ? 'bg-background/95 text-primary border-border/70'
                : 'bg-primary/90 text-primary-foreground border-primary'
            } ${
              lang === 'en'
                ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                : 'text-[11px] font-semibold'
            }`}
          >
            {pick(property.statusLabel)}
          </span>

          {property.verifiedEjar && (
            <span
              className={`inline-flex items-center gap-1 bg-background/95 px-2.5 py-1.5 text-primary border border-border/70 ${
                lang === 'en' ? 'text-[10px] tracking-[0.14em] uppercase' : 'text-[11px]'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
              <span>{pick(property.classificationLabel)}</span>
            </span>
          )}
        </div>
      </Link>

      <div className="pt-5 flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-border">
          <h3
            className={`text-primary transition-colors group-hover:text-accent ${
              lang === 'en'
                ? 'font-display text-xl sm:text-2xl leading-tight'
                : 'text-lg sm:text-xl font-semibold leading-snug'
            }`}
          >
            <Link to={`/properties/${property.slug}`}>{pick(property.title)}</Link>
          </h3>
        </div>

        <p
          className={`pt-3 text-muted-foreground ${
            lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-medium'
          }`}
        >
          {pick(property.location)}
        </p>

        {/* Rooms · Lounges · Baths · Area */}
        <p className="pt-2 text-sm text-foreground/85">
          {property.rooms} {t.featuredProperties.roomsLabel} · {property.lounges}{' '}
          {t.featuredProperties.loungesLabel} · {property.bathrooms}{' '}
          {t.featuredProperties.bathsLabel} · {property.areaSqm} {t.propertyDetails.sqm}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-4">
          <span
            className={`text-primary ${
              lang === 'en' ? 'font-display text-lg' : 'text-base font-semibold'
            }`}
          >
            {formatMonthlyPrice(
              property.monthlyPriceSar,
              lang,
              t.featuredProperties.sar,
              t.featuredProperties.monthlySuffix
            )}
          </span>

          <Link
            to={`/properties/${property.slug}`}
            className={`inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors ${
              lang === 'en'
                ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                : 'text-xs font-semibold'
            }`}
          >
            <span>{t.featuredProperties.viewDetails}</span>
            <DirectionalArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
