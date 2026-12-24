import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { articlesData } from '../data/articles';
import type { ArticleCategory } from '../types';
import { PageHeader } from '../components/PageHeader';
import { ArticleCard } from '../components/ArticleCard';

export function BlogPage() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ArticleCategory>('all');

  const categories: { key: 'all' | ArticleCategory; label: string }[] = [
    { key: 'all', label: t.blogPage.allCategories },
    { key: 'rentals', label: t.blogPage.categories.rentals },
    { key: 'market', label: t.blogPage.categories.market },
    { key: 'apartments', label: t.blogPage.categories.apartments },
    { key: 'guides', label: t.blogPage.categories.guides },
  ];

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articlesData.filter((article) => {
      if (category !== 'all' && article.category !== category) return false;
      if (q) {
        const text = [
          article.title.ar,
          article.title.en,
          article.excerpt.ar,
          article.excerpt.en,
          article.categoryLabel.ar,
          article.categoryLabel.en,
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [search, category]);

  return (
    <>
      <PageHeader
        eyebrow={t.blogPage.eyebrow}
        title={t.blogPage.title}
        subtitle={t.blogPage.subtitle}
      />

      {/* Category & Search Toolbar */}
      <section className="border-b border-border bg-muted/35 py-7">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setCategory(cat.key)}
                className={`px-4 py-2.5 border transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                    : 'text-xs font-semibold'
                } ${
                  category === cat.key
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-primary border-border hover:border-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="h-4 w-4 text-muted-foreground absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              strokeWidth={1.5}
            />
            <input
              id="blog-search"
              name="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.blogPage.searchPlaceholder}
              aria-label={t.blogPage.searchPlaceholder}
              className="w-full bg-background border border-border ps-10 pe-4 py-2.5 text-sm text-primary placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          {filteredArticles.length === 0 ? (
            <div className="border border-border py-16 px-6 text-center max-w-xl mx-auto">
              <h2
                className={`text-primary ${
                  lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                }`}
              >
                {t.blogPage.emptyTitle}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">{t.blogPage.emptyDescription}</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setCategory('all');
                }}
                className="mt-6 bg-primary text-primary-foreground px-6 py-3 text-xs font-semibold hover:bg-accent hover:text-primary transition-colors cursor-pointer"
              >
                {t.blogPage.resetSearch}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} variant="grid" />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
