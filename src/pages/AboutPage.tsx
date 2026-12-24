import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import { PageHeader } from '../components/PageHeader';
import { ScrollReveal } from '../components/ScrollReveal';
import { DirectionalArrow } from '../components/DirectionalArrow';

export function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.aboutPage.eyebrow}
        title={t.aboutPage.title}
        subtitle={t.aboutPage.subtitle}
      />

      {/* Company Story & Stats */}
      <section className="py-14 md:py-20 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="overflow-hidden bg-muted aspect-[4/5]">
                <img
                  src="/images/about-interior.jpg"
                  alt={t.aboutPage.storyTitle}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:ps-8 space-y-8">
              <span
                className={`block text-accent ${
                  lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
                }`}
              >
                {t.aboutPage.storyEyebrow}
              </span>

              <h2
                className={`text-primary ${
                  lang === 'en'
                    ? 'font-display text-3xl md:text-5xl leading-tight'
                    : 'text-2xl md:text-4xl font-light leading-snug'
                }`}
              >
                {t.aboutPage.storyTitle}
              </h2>

              <div className="space-y-5 text-base leading-relaxed text-muted-foreground max-w-2xl">
                <p>{t.aboutPage.storyBody1}</p>
                <p>{t.aboutPage.storyBody2}</p>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border max-w-xl">
                <div>
                  <p className="font-latin-num text-4xl md:text-5xl text-primary">
                    {t.stats.stat1Number}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">{t.stats.stat1Label}</p>
                </div>
                <div>
                  <p className="font-latin-num text-4xl md:text-5xl text-primary">
                    {t.stats.stat2Number}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">{t.stats.stat2Label}</p>
                </div>
                <div>
                  <p className="font-latin-num text-4xl md:text-5xl text-primary">
                    {t.stats.stat3Number}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">{t.stats.stat3Label}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & 3 Numbered Pillars */}
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 space-y-12">
          <ScrollReveal className="max-w-3xl space-y-4">
            <span
              className={`block text-accent ${
                lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
              }`}
            >
              {t.aboutPage.visionTitle}
            </span>
            <p
              className={
                lang === 'en'
                  ? 'font-display text-2xl md:text-4xl leading-snug'
                  : 'text-xl md:text-3xl font-light leading-relaxed'
              }
            >
              {t.aboutPage.visionBody}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-primary-foreground/15">
            {t.aboutSection.pillars.map((pillar) => (
              <div key={pillar.number} className="space-y-3">
                <span className="font-latin-num text-2xl text-accent">{pillar.number}</span>
                <h3
                  className={
                    lang === 'en' ? 'font-display text-2xl' : 'text-lg font-semibold'
                  }
                >
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-primary-foreground/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us — 4 Exceptional Features */}
      <section className="py-14 md:py-20 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="pb-10 border-b border-border mb-10 space-y-3">
            <span
              className={`block text-accent ${
                lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
              }`}
            >
              {t.whyChooseUs.eyebrow}
            </span>
            <h2
              className={`text-primary ${
                lang === 'en' ? 'font-display text-3xl md:text-5xl' : 'text-2xl md:text-4xl font-light'
              }`}
            >
              {t.whyChooseUs.title}
            </h2>
            <p className="max-w-2xl text-sm md:text-base text-muted-foreground">
              {t.whyChooseUs.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.whyChooseUs.items.map((item) => (
              <div
                key={item.number}
                className="border border-border p-7 space-y-4 hover:border-primary transition-colors"
              >
                <span className="font-latin-num text-sm text-accent">{item.number}</span>
                <h3
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
                  }`}
                >
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA Band */}
      <section className="bg-secondary py-14 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2
              className={`text-primary ${
                lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-light'
              }`}
            >
              {t.aboutPage.ctaTitle}
            </h2>
            <p className="text-sm md:text-base text-primary/75">{t.aboutPage.ctaDesc}</p>
          </div>
          <Link
            to="/contact"
            className={`inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 hover:bg-accent hover:text-primary transition-colors shrink-0 ${
              lang === 'en'
                ? 'text-[11px] tracking-[0.2em] uppercase font-medium'
                : 'text-sm font-semibold'
            }`}
          >
            <span>{t.aboutPage.ctaButton}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
