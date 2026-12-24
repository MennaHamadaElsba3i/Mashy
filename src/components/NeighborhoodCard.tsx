import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import type { NeighborhoodItem } from '../types';
import { DirectionalArrow } from './DirectionalArrow';

interface NeighborhoodCardProps {
  neighborhood: NeighborhoodItem;
  propertyCount: number;
}

export function NeighborhoodCard({ neighborhood, propertyCount }: NeighborhoodCardProps) {
  const { lang, t, pick } = useLanguage();
  const secondaryLang = lang === 'en' ? 'ar' : 'en';

  return (
    <article className="group flex flex-col border border-border bg-background transition-colors duration-300 hover:border-primary">
      <Link
        to={`/properties?neighborhood=${neighborhood.slug}`}
        className="relative block w-full overflow-hidden bg-muted aspect-[16/10]"
      >
        <img
          src={neighborhood.image}
          alt={pick(neighborhood.name)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span
          className={`absolute top-4 start-4 bg-background/95 px-3 py-1.5 text-primary border border-border/60 inline-flex items-center gap-1.5 ${
            lang === 'en'
              ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
              : 'text-[11px] font-semibold'
          }`}
        >
          <MapPin className="h-3 w-3 text-accent" strokeWidth={1.75} aria-hidden="true" />
          <span>{pick(neighborhood.zone)}</span>
        </span>
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-baseline justify-between gap-4 pb-3 border-b border-border">
          <h3
            className={`text-primary transition-colors group-hover:text-accent ${
              lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
            }`}
          >
            <Link to={`/properties?neighborhood=${neighborhood.slug}`}>
              {pick(neighborhood.name)}
            </Link>
          </h3>
          <span
            lang={secondaryLang}
            className="text-xs text-muted-foreground shrink-0"
            style={{
              fontFamily: secondaryLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-sans)',
            }}
          >
            {neighborhood.name[secondaryLang]}
          </span>
        </div>

        <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
          {pick(neighborhood.description)}
        </p>

        <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-border/60">
          <span className="text-xs text-primary/80">
            <span className="font-latin-num text-base font-medium text-primary me-1.5">
              {propertyCount}
            </span>
            {t.featuredByLocation.propertiesCountLabel}
          </span>

          <Link
            to={`/properties?neighborhood=${neighborhood.slug}`}
            className={`inline-flex items-center gap-1.5 text-primary group-hover:text-accent transition-colors ${
              lang === 'en'
                ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                : 'text-xs font-semibold'
            }`}
          >
            <span>{t.featuredByLocation.exploreArea}</span>
            <DirectionalArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
