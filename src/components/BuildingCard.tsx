import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import type { Building } from '../types';
import { DirectionalArrow } from './DirectionalArrow';

interface BuildingCardProps {
  building: Building;
  theme?: 'dark' | 'light';
  aspectClass?: string;
}

export function BuildingCard({
  building,
  theme = 'dark',
  aspectClass = 'aspect-[4/3]',
}: BuildingCardProps) {
  const { lang, t, pick } = useLanguage();
  const secondaryLang = lang === 'en' ? 'ar' : 'en';
  const isDark = theme === 'dark';

  return (
    <article className="group flex flex-col">
      <Link
        to={`/buildings/${building.slug}`}
        className={`relative block w-full overflow-hidden ${
          isDark ? 'bg-primary-foreground/10' : 'bg-muted'
        } ${aspectClass}`}
      >
        <img
          src={building.image}
          alt={pick(building.name)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="pt-5 flex flex-col flex-1">
        <div
          className={`flex items-baseline justify-between gap-4 pb-3 border-b ${
            isDark ? 'border-primary-foreground/20' : 'border-border'
          }`}
        >
          <h3
            className={`transition-colors ${
              isDark
                ? 'text-primary-foreground group-hover:text-accent'
                : 'text-primary group-hover:text-accent'
            } ${lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'}`}
          >
            <Link to={`/buildings/${building.slug}`}>{pick(building.name)}</Link>
          </h3>
          <span
            lang={secondaryLang}
            className={`text-xs shrink-0 ${
              isDark ? 'text-primary-foreground/60' : 'text-muted-foreground'
            }`}
            style={{
              fontFamily: secondaryLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-sans)',
            }}
          >
            {building.name[secondaryLang]}
          </span>
        </div>

        <p
          className={`pt-3 text-accent ${
            lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-medium'
          }`}
        >
          {pick(building.neighborhoodLabel)}
        </p>

        <p
          className={`pt-2.5 text-sm leading-relaxed ${
            isDark ? 'text-primary-foreground/75' : 'text-muted-foreground'
          }`}
        >
          {pick(building.shortDescription)}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <span
            className={`text-xs ${
              isDark ? 'text-primary-foreground/60' : 'text-muted-foreground'
            }`}
          >
            {building.totalUnits} {t.buildingsPage.totalUnits}
          </span>
          <Link
            to={`/buildings/${building.slug}`}
            className={`inline-flex items-center gap-1.5 transition-colors ${
              isDark
                ? 'text-primary-foreground hover:text-accent'
                : 'text-primary hover:text-accent'
            } ${
              lang === 'en'
                ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                : 'text-xs font-semibold'
            }`}
          >
            <span>{t.buildingsSection.exploreBuilding}</span>
            <DirectionalArrow className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
