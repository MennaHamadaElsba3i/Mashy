import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { propertiesData } from '../data/properties';
import { formatMonthlyPrice } from '../utils/formatters';
import { ImageGallery } from '../components/ImageGallery';
import { PropertyCard } from '../components/PropertyCard';
import { InquiryForm } from '../components/InquiryForm';

export function PropertyDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, isRtl, t, pick } = useLanguage();

  const property = propertiesData.find((p) => p.slug === slug);

  if (!property) {
    return (
      <section className="py-20 px-5 md:px-10">
        <div className="mx-auto max-w-xl border border-border p-12 text-center space-y-5">
          <h1
            className={`text-primary ${
              lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
            }`}
          >
            {t.propertyDetails.notFoundTitle}
          </h1>
          <p className="text-sm text-muted-foreground">{t.propertyDetails.notFoundDesc}</p>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 text-xs font-medium hover:bg-accent hover:text-primary transition-colors"
          >
            {t.propertyDetails.backToProperties}
          </Link>
        </div>
      </section>
    );
  }

  const related = propertiesData
    .filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const aMatch =
        (a.neighborhood === property.neighborhood ? 2 : 0) +
        (a.classification === property.classification ? 1 : 0);
      const bMatch =
        (b.neighborhood === property.neighborhood ? 2 : 0) +
        (b.classification === property.classification ? 1 : 0);
      return bMatch - aMatch;
    })
    .slice(0, 3);

  return (
    <>
      <section className="pt-10 pb-10 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Link
            to="/properties"
            className={`inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 ${
              lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-medium'
            }`}
          >
            {isRtl ? (
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            ) : (
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            )}
            <span>{t.propertyDetails.backToProperties}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`px-3 py-1 ${
                    property.availability === 'available'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-primary border border-border'
                  } ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.2em] uppercase'
                      : 'text-xs font-semibold'
                  }`}
                >
                  {pick(property.statusLabel)}
                </span>
                {property.verifiedEjar && (
                  <span className="inline-flex items-center gap-1.5 border border-border px-3 py-1 text-xs text-primary">
                    <ShieldCheck className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                    <span>{t.featuredProperties.verifiedBadge}</span>
                  </span>
                )}
                <span
                  className={`text-muted-foreground ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                  }`}
                >
                  {pick(property.location)}
                </span>
              </div>

              <h1
                className={`pt-2 text-primary ${
                  lang === 'en'
                    ? 'font-display text-3xl sm:text-5xl leading-tight'
                    : 'text-3xl sm:text-4xl md:text-5xl font-light leading-tight'
                }`}
              >
                {pick(property.title)}
              </h1>
            </div>

            <div className="lg:col-span-4 lg:text-end">
              <p
                className={`text-primary ${
                  lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-semibold'
                }`}
              >
                {formatMonthlyPrice(
                  property.monthlyPriceSar,
                  lang,
                  t.featuredProperties.sar,
                  t.featuredProperties.monthlySuffix
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-12">
              <ImageGallery
                images={property.gallery}
                alt={pick(property.title)}
                badge={pick(property.statusLabel)}
              />

              {/* Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border border-border divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-border">
                <div className="p-5">
                  <span className="block text-xs text-muted-foreground">
                    {t.propertyDetails.rooms}
                  </span>
                  <p className="mt-2 font-latin-num text-3xl text-primary">{property.rooms}</p>
                </div>
                <div className="p-5">
                  <span className="block text-xs text-muted-foreground">
                    {t.propertyDetails.lounges}
                  </span>
                  <p className="mt-2 font-latin-num text-3xl text-primary">{property.lounges}</p>
                </div>
                <div className="p-5">
                  <span className="block text-xs text-muted-foreground">
                    {t.propertyDetails.bathrooms}
                  </span>
                  <p className="mt-2 font-latin-num text-3xl text-primary">{property.bathrooms}</p>
                </div>
                <div className="p-5">
                  <span className="block text-xs text-muted-foreground">
                    {t.propertyDetails.area}
                  </span>
                  <p className="mt-2 font-latin-num text-3xl text-primary">
                    {property.areaSqm}{' '}
                    <span className="text-sm font-sans text-muted-foreground">
                      {t.propertyDetails.sqm}
                    </span>
                  </p>
                </div>
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.propertyDetails.pricingTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="border border-border p-4 space-y-1">
                    <span className="text-xs text-muted-foreground">
                      {t.propertyDetails.monthlyRate}
                    </span>
                    <p className="text-lg font-semibold text-primary">
                      {property.monthlyPriceSar.toLocaleString('en-US')} {t.featuredProperties.sar}
                    </p>
                  </div>
                  {property.semiAnnualPriceSar && (
                    <div className="border border-border p-4 space-y-1">
                      <span className="text-xs text-muted-foreground">
                        {t.propertyDetails.semiAnnualRate}
                      </span>
                      <p className="text-lg font-semibold text-primary">
                        {property.semiAnnualPriceSar.toLocaleString('en-US')}{' '}
                        {t.featuredProperties.sar}
                      </p>
                    </div>
                  )}
                  {property.annualPriceSar && (
                    <div className="border border-border p-4 space-y-1">
                      <span className="text-xs text-muted-foreground">
                        {t.propertyDetails.annualRate}
                      </span>
                      <p className="text-lg font-semibold text-primary">
                        {property.annualPriceSar.toLocaleString('en-US')} {t.featuredProperties.sar}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.propertyDetails.overviewTitle}
                </h2>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {pick(property.description)}
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="border border-border p-4 flex justify-between">
                    <span className="text-muted-foreground">{t.propertyDetails.floor}</span>
                    <span className="text-primary font-medium">{pick(property.floorInfo)}</span>
                  </div>
                  <Link
                    to={`/buildings/${property.buildingSlug}`}
                    className="border border-border p-4 flex justify-between hover:border-primary transition-colors"
                  >
                    <span className="text-muted-foreground">{t.propertyDetails.building}</span>
                    <span className="text-primary font-medium underline underline-offset-4">
                      {pick(property.buildingName)}
                    </span>
                  </Link>
                </div>
              </div>

              {/* Highlights */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.propertyDetails.highlightsTitle}
                </h2>
                <ul className="space-y-3 pt-2">
                  {property.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm md:text-base text-foreground/85"
                    >
                      <span className="mt-2 h-1.5 w-1.5 bg-accent shrink-0" aria-hidden="true" />
                      <span>{pick(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Amenities */}
              <div className="space-y-4">
                <h2
                  className={`text-primary pb-3 border-b border-border ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.propertyDetails.amenitiesTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {property.amenities.map((amenity, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 border border-border px-4 py-3.5 text-sm text-primary"
                    >
                      <Check className="h-4 w-4 text-accent shrink-0" strokeWidth={1.75} />
                      <span>{pick(amenity)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Inquiry Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[90px] bg-secondary p-7 md:p-8 space-y-6">
              <div className="space-y-2 pb-4 border-b border-primary/15">
                <h2
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
                  }`}
                >
                  {t.propertyDetails.inquiryTitle}
                </h2>
                <p className="text-xs leading-relaxed text-primary/80">
                  {t.propertyDetails.inquirySubtitle}
                </p>
              </div>

              <InquiryForm
                surface="sand"
                defaultSubject={pick(property.title)}
                defaultMessage={`${t.propertyDetails.inquiryDefaultMessage} ${pick(property.title)}`}
              />

              <div className="pt-4 border-t border-primary/15 space-y-2 text-xs text-primary/80">
                <div className="flex justify-between">
                  <span>{t.contactSection.phoneLabel}</span>
                  <a href="tel:+966555458305" dir="ltr" className="font-medium hover:text-accent">
                    {t.contactSection.phoneValue}
                  </a>
                </div>
                <div className="flex justify-between">
                  <span>{t.contactSection.emailLabel}</span>
                  <a href="mailto:kkaseem@hotmail.com" className="font-medium hover:text-accent">
                    {t.contactSection.emailValue}
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Properties */}
      <section className="border-t border-border py-14 md:py-20 bg-background">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="flex items-center justify-between pb-8 border-b border-border mb-10">
            <h2
              className={`text-primary ${
                lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-light'
              }`}
            >
              {t.propertyDetails.relatedTitle}
            </h2>
            <Link
              to="/properties"
              className={`text-muted-foreground hover:text-primary transition-colors ${
                lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-semibold'
              }`}
            >
              {t.featuredProperties.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {related.map((item) => (
              <PropertyCard key={item.id} property={item} aspectClass="aspect-[4/3]" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
