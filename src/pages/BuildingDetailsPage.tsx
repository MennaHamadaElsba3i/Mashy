import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { buildingsData } from '../data/buildings';
import { propertiesData } from '../data/properties';
import { ImageGallery } from '../components/ImageGallery';
import { PropertyCard } from '../components/PropertyCard';
import { InquiryForm } from '../components/InquiryForm';
import { DirectionalArrow } from '../components/DirectionalArrow';

export function BuildingDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t, pick } = useLanguage();

  const building = buildingsData.find((b) => b.slug === slug);

  if (!building) {
    return (
      <section className="py-20 px-5 md:px-10">
        <div className="mx-auto max-w-xl border border-border p-12 text-center space-y-5">
          <h1
            className={`text-primary ${
              lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
            }`}
          >
            {t.buildingsPage.title}
          </h1>
          <Link
            to="/buildings"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 text-xs font-medium hover:bg-accent hover:text-primary transition-colors"
          >
            {t.buildingsPage.backToBuildings}
          </Link>
        </div>
      </section>
    );
  }

  const buildingUnits = propertiesData.filter((p) => p.buildingSlug === building.slug);
  const secondaryLang = lang === 'en' ? 'ar' : 'en';

  return (
    <>
      <section className="pt-10 pb-10 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Link
            to="/buildings"
            className={`inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 ${
              lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-medium'
            }`}
          >
            {isRtl ? (
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span>{t.buildingsPage.backToBuildings}</span>
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span
                className={`block text-accent mb-2 ${
                  lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
                }`}
              >
                {pick(building.neighborhoodLabel)}
              </span>
              <h1
                className={`text-primary ${
                  lang === 'en'
                    ? 'font-display text-4xl sm:text-5xl md:text-6xl leading-tight'
                    : 'text-3xl sm:text-4xl md:text-5xl font-light leading-tight'
                }`}
              >
                {pick(building.name)}
              </h1>
              <span
                lang={secondaryLang}
                className="block mt-2 text-sm text-muted-foreground"
                style={{
                  fontFamily: secondaryLang === 'ar' ? 'var(--font-arabic)' : 'var(--font-sans)',
                }}
              >
                {building.name[secondaryLang]}
              </span>
            </div>

            <Link
              to={`/properties?building=${building.slug}`}
              className={`inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 hover:bg-accent hover:text-primary transition-colors ${
                lang === 'en'
                  ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                  : 'text-xs font-semibold'
              }`}
            >
              <span>{t.buildingsPage.viewBuildingUnits}</span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-12">
              <ImageGallery images={building.gallery} alt={pick(building.name)} />

              {/* Building Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-border divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-border">
                <div className="p-5">
                  <span className="block text-xs text-muted-foreground">
                    {t.buildingsPage.totalUnits}
                  </span>
                  <p className="mt-2 font-latin-num text-3xl text-primary">{building.totalUnits}</p>
                </div>
                <div className="p-5">
                  <span className="block text-xs text-muted-foreground">
                    {t.buildingsPage.unitMix}
                  </span>
                  <p className="mt-2 text-sm font-medium text-primary">{pick(building.unitMix)}</p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-muted-foreground">
                {pick(building.fullDescription)}
              </p>

              {/* Location & Landmarks */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.buildingsPage.landmarksTitle}
                </h2>
                <ul className="space-y-3 pt-2">
                  {building.landmarks.map((landmark, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-primary/85">
                      <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" strokeWidth={1.75} />
                      <span>{pick(landmark)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specifications */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.buildingsPage.specsTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {building.specifications.map((spec, idx) => (
                    <div key={idx} className="border border-border p-4 space-y-1">
                      <span className="text-xs text-muted-foreground">{pick(spec.label)}</span>
                      <p className="text-sm font-medium text-primary">{pick(spec.value)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.buildingsPage.servicesTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {building.services.map((service, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 border border-border px-4 py-3.5 text-sm text-primary"
                    >
                      <Check className="h-4 w-4 text-accent shrink-0" strokeWidth={1.75} />
                      <span>{pick(service)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-[90px] bg-secondary p-7 md:p-8 space-y-6">
              <div className="space-y-2 pb-4 border-b border-primary/15">
                <h2
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
                  }`}
                >
                  {t.buildingsPage.inquireBuilding}
                </h2>
                <p className="text-xs leading-relaxed text-primary/75">{pick(building.location)}</p>
              </div>

              <InquiryForm
                surface="sand"
                defaultSubject={pick(building.name)}
                defaultMessage={`${t.buildingsPage.inquireDefaultMessage} ${pick(building.name)}`}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* Units Inside This Building */}
      {buildingUnits.length > 0 && (
        <section className="border-t border-border py-14 md:py-20 bg-background">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <div className="flex items-center justify-between pb-8 border-b border-border mb-10">
              <h2
                className={`text-primary ${
                  lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-light'
                }`}
              >
                {t.buildingsPage.unitsInBuildingTitle}
              </h2>
              <Link
                to={`/properties?building=${building.slug}`}
                className={`text-muted-foreground hover:text-primary transition-colors ${
                  lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-semibold'
                }`}
              >
                {t.featuredProperties.viewAll}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {buildingUnits.map((unit) => (
                <PropertyCard key={unit.id} property={unit} aspectClass="aspect-[4/3]" />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
