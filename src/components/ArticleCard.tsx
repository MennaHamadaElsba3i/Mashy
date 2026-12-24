import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import type { Article } from '../types';
import { DirectionalArrow } from './DirectionalArrow';

interface ArticleCardProps {
  article: Article;
  variant?: 'featured' | 'compact' | 'grid';
}

export function ArticleCard({ article, variant = 'grid' }: ArticleCardProps) {
  const { lang, t, pick } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const isInlineExpandable = variant === 'featured' || variant === 'compact';

  return (
    <article
      className={`group flex flex-col ${
        variant === 'compact' ? 'pb-8 border-b border-border last:border-b-0 last:pb-0' : ''
      }`}
    >
      <Link
        to={`/blog/${article.slug}`}
        className={`relative block w-full overflow-hidden bg-muted ${
          variant === 'featured'
            ? 'aspect-[16/10]'
            : variant === 'compact'
            ? 'aspect-[16/9]'
            : 'aspect-[4/3]'
        }`}
      >
        <img
          src={article.image}
          alt={pick(article.title)}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {article.trending && (
          <span
            className={`absolute top-4 start-4 bg-background/95 px-3 py-1 text-primary border border-border/70 ${
              lang === 'en' ? 'text-[10px] tracking-[0.18em] uppercase font-medium' : 'text-[11px] font-semibold'
            }`}
          >
            {t.journalSection.trendingBadge}
          </span>
        )}
      </Link>

      <div className="pt-5 flex flex-col flex-1">
        <div
          className={`flex items-center gap-3 text-muted-foreground ${
            lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
          }`}
        >
          <span className="text-primary font-medium">{pick(article.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>{pick(article.date)}</span>
        </div>

        <h3
          className={`pt-3 text-primary transition-colors group-hover:text-accent ${
            variant === 'featured'
              ? lang === 'en'
                ? 'font-display text-3xl md:text-4xl leading-tight'
                : 'text-2xl md:text-3xl font-semibold leading-snug'
              : lang === 'en'
              ? 'font-display text-2xl leading-snug'
              : 'text-xl font-semibold leading-snug'
          }`}
        >
          <Link to={`/blog/${article.slug}`}>{pick(article.title)}</Link>
        </h3>

        {(expanded || variant === 'grid') && (
          <p className="pt-3 text-sm leading-relaxed text-muted-foreground">
            {pick(article.excerpt)}
          </p>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-4">
          {isInlineExpandable ? (
            <>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className={`inline-flex items-center gap-2 text-primary hover:text-accent transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                    : 'text-xs font-semibold'
                }`}
                aria-expanded={expanded}
              >
                <span>{expanded ? t.journalSection.close : t.journalSection.readMore}</span>
              </button>
              <Link
                to={`/blog/${article.slug}`}
                className={`inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors ${
                  lang === 'en'
                    ? 'text-[10px] tracking-[0.18em] uppercase'
                    : 'text-xs font-medium'
                }`}
              >
                <span>{t.journalSection.readFullArticle}</span>
                <DirectionalArrow className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : (
            <Link
              to={`/blog/${article.slug}`}
              className={`inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors ${
                lang === 'en'
                  ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                  : 'text-xs font-semibold'
              }`}
            >
              <span>{t.journalSection.readFullArticle}</span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
