import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import { PageHeader } from '../components/PageHeader';
import { DirectionalArrow } from '../components/DirectionalArrow';

export function TeamPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHeader eyebrow={t.teamPage.eyebrow} title={t.teamPage.title} />

      <section className="py-14 md:py-20 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="max-w-3xl space-y-5">
            <span
              className={`block text-accent ${
                lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-semibold'
              }`}
            >
              {t.teamPage.visionHeading}
            </span>
            <p
              className={`text-primary ${
                lang === 'en'
                  ? 'font-display text-2xl md:text-4xl leading-snug'
                  : 'text-xl md:text-3xl font-light leading-relaxed'
              }`}
            >
              {t.teamPage.visionBody}
            </p>
          </div>

          <div className="mt-14 pt-10 border-t border-border space-y-8">
            <h2
              className={`text-primary ${
                lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
              }`}
            >
              {t.teamPage.pillarsHeading}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {t.aboutSection.pillars.map((pillar) => (
                <div key={pillar.number} className="border border-border p-7 space-y-3">
                  <span className="font-latin-num text-2xl text-accent">{pillar.number}</span>
                  <h3 className="text-base font-semibold text-primary">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/contact"
                className={`inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 hover:bg-accent hover:text-primary transition-colors ${
                  lang === 'en'
                    ? 'text-[11px] tracking-[0.2em] uppercase font-medium'
                    : 'text-sm font-semibold'
                }`}
              >
                <span>{t.teamPage.ctaButton}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
