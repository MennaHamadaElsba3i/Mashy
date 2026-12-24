import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { articlesData } from '../data/articles';
import { ArticleCard } from '../components/ArticleCard';

export function ArticleDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t, pick } = useLanguage();

  const article = articlesData.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="py-20 px-5 md:px-10">
        <div className="mx-auto max-w-xl border border-border p-12 text-center space-y-5">
          <h1
            className={`text-primary ${
              lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
            }`}
          >
            {t.blogPage.emptyTitle}
          </h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 text-xs font-medium hover:bg-accent hover:text-primary transition-colors"
          >
            {t.blogPage.backToBlog}
          </Link>
        </div>
      </section>
    );
  }

  const related = articlesData.filter((a) => a.id !== article.id).slice(0, 3);

  return (
    <>
      <article className="pt-12 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/blog"
              className={`inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 ${
                lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-medium'
              }`}
            >
              {isRtl ? (
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              <span>{t.blogPage.backToBlog}</span>
            </Link>

            <div
              className={`flex flex-wrap items-center gap-3 text-muted-foreground pb-5 border-b border-border ${
                lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
              }`}
            >
              <span className="text-accent font-semibold">{pick(article.categoryLabel)}</span>
              {article.trending && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-primary font-medium">{t.journalSection.trendingBadge}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{pick(article.date)}</span>
              <span aria-hidden="true">·</span>
              <span>{pick(article.readTime)}</span>
            </div>

            <h1
              className={`pt-8 text-primary ${
                lang === 'en'
                  ? 'font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05]'
                  : 'text-3xl sm:text-4xl md:text-5xl font-light leading-[1.22]'
              }`}
            >
              {pick(article.title)}
            </h1>

            <p className="pt-6 text-lg leading-relaxed text-muted-foreground">
              {pick(article.excerpt)}
            </p>

            <p className="pt-4 text-xs text-muted-foreground">
              {t.blogPage.writtenBy}:{' '}
              <span className="text-primary font-medium">{article.author}</span>
            </p>

            <div className="my-10 overflow-hidden bg-muted aspect-[16/10]">
              <img
                src={article.image}
                alt={pick(article.title)}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="space-y-6 text-base md:text-lg leading-[1.85] text-foreground/85">
              {article.paragraphs.map((p, idx) => (
                <p key={idx}>{pick(p)}</p>
              ))}
            </div>

            {/* Structured Comparison Table if present (e.g. Al Arid vs Al Uraija) */}
            {article.comparison && (
              <div className="my-10 overflow-x-auto border border-border">
                <table className="w-full text-sm text-start border-collapse">
                  <thead className="bg-primary text-primary-foreground">
                    <tr>
                      {article.comparison.headers.map((h, i) => (
                        <th key={i} className="px-5 py-3.5 font-semibold text-start">
                          {pick(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-background">
                    {article.comparison.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-5 py-3.5 font-medium text-primary">{pick(row.label)}</td>
                        <td className="px-5 py-3.5 text-muted-foreground">{pick(row.colA)}</td>
                        <td className="px-5 py-3.5 text-muted-foreground">{pick(row.colB)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {article.keyTakeaways.length > 0 && (
              <div className="mt-10 border border-border bg-secondary/40 p-7 md:p-9 space-y-4">
                <h2
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
                  }`}
                >
                  {t.blogPage.keyTakeaways}
                </h2>
                <ul className="space-y-3">
                  {article.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm md:text-base text-primary/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 bg-accent shrink-0" aria-hidden="true" />
                      <span>{pick(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="border-t border-border py-14 md:py-20 bg-background">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="flex items-center justify-between pb-8 border-b border-border mb-10">
            <h2
              className={`text-primary ${
                lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-light'
              }`}
            >
              {t.blogPage.relatedTitle}
            </h2>
            <Link
              to="/blog"
              className={`text-muted-foreground hover:text-primary transition-colors ${
                lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-semibold'
              }`}
            >
              {t.journalSection.viewAllArticles}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {related.map((item) => (
              <ArticleCard key={item.id} article={item} variant="grid" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
