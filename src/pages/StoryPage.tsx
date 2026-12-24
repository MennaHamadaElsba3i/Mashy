import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import { PageHeader } from '../components/PageHeader';
import { DirectionalArrow } from '../components/DirectionalArrow';

export function StoryPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.storyPage.eyebrow} title={t.storyPage.title} />

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 overflow-hidden bg-muted aspect-[4/5]">
              <img
                src="/images/about-interior.jpg"
                alt={t.storyPage.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 lg:ps-8 space-y-6">
              <p className="text-lg md:text-xl leading-relaxed text-primary font-medium">
                {t.storyPage.body1}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.storyPage.body2}
              </p>

              <div className="pt-6 border-t border-border">
                <Link
                  to="/properties"
                  className={`inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 hover:bg-accent hover:text-primary transition-colors ${
                    lang === 'en'
                      ? 'text-[11px] tracking-[0.2em] uppercase font-medium'
                      : 'text-sm font-semibold'
                  }`}
                >
                  <span>{t.storyPage.ctaButton}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
