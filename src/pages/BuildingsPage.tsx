import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import { buildingsData } from '../data/buildings';
import { PageHeader } from '../components/PageHeader';
import { BuildingCard } from '../components/BuildingCard';
import { DirectionalArrow } from '../components/DirectionalArrow';

export function BuildingsPage() {
  const { lang, t } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.buildingsPage.eyebrow}
        title={t.buildingsPage.title}
        subtitle={t.buildingsPage.subtitle}
      />

      {/* All 11 Real MASHY Buildings Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
            {buildingsData.map((building) => (
              <BuildingCard
                key={building.id}
                building={building}
                theme="light"
                aspectClass="aspect-[4/3]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* MASHY Standard & Achievements Band */}
      <section className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 overflow-hidden aspect-[4/5]">
              <img
                src="/images/detail-stair.jpg"
                alt={t.whyChooseUs.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-6 lg:ps-8">
              <span
                className={`block text-accent ${
                  lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
                }`}
              >
                {t.whyChooseUs.eyebrow}
              </span>
              <h2
                className={`${
                  lang === 'en'
                    ? 'font-display text-4xl md:text-5xl leading-tight'
                    : 'text-3xl md:text-4xl font-light leading-snug'
                }`}
              >
                {t.whyChooseUs.title}
              </h2>
              <p className="text-base leading-relaxed text-primary-foreground/75 max-w-2xl">
                {t.whyChooseUs.subtitle}
              </p>

              <div className="pt-4 grid grid-cols-3 gap-6 border-t border-primary-foreground/15 max-w-xl">
                <div>
                  <p className="font-latin-num text-3xl md:text-4xl text-accent">
                    {t.stats.stat1Number}
                  </p>
                  <p className="mt-1 text-xs text-primary-foreground/70">{t.stats.stat1Label}</p>
                </div>
                <div>
                  <p className="font-latin-num text-3xl md:text-4xl text-accent">
                    {t.stats.stat2Number}
                  </p>
                  <p className="mt-1 text-xs text-primary-foreground/70">{t.stats.stat2Label}</p>
                </div>
                <div>
                  <p className="font-latin-num text-3xl md:text-4xl text-accent">
                    {t.stats.stat3Number}
                  </p>
                  <p className="mt-1 text-xs text-primary-foreground/70">{t.stats.stat3Label}</p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  to="/contact"
                  className={`inline-flex items-center gap-2 bg-accent text-primary px-7 py-4 hover:bg-primary-foreground transition-colors ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.22em] uppercase font-semibold'
                      : 'text-xs font-semibold'
                  }`}
                >
                  <span>{t.buildingsPage.inquireBuilding}</span>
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
