import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { propertiesData } from '../data/properties';
import { neighborhoodsData } from '../data/neighborhoods';
import { buildingsData } from '../data/buildings';
import { articlesData } from '../data/articles';
import { testimonialsData } from '../data/testimonials';
import { PropertyCard } from '../components/PropertyCard';
import { NeighborhoodCard } from '../components/NeighborhoodCard';
import { BuildingCard } from '../components/BuildingCard';
import { ArticleCard } from '../components/ArticleCard';
import { InquiryForm } from '../components/InquiryForm';
import { ScrollReveal } from '../components/ScrollReveal';
import { DirectionalArrow } from '../components/DirectionalArrow';
import { formatMonthlyPrice } from '../utils/formatters';

export function HomePage() {
  const { lang, t, pick } = useLanguage();
  const navigate = useNavigate();
  const [aboutExpanded, setAboutExpanded] = useState(false);

  // Quick hero search state
  const [heroNeighborhood, setHeroNeighborhood] = useState('all');
  const [heroClassification, setHeroClassification] = useState('all');
  const [heroStatus, setHeroStatus] = useState('all');

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroNeighborhood !== 'all') params.set('neighborhood', heroNeighborhood);
    if (heroClassification !== 'all') params.set('classification', heroClassification);
    if (heroStatus !== 'all') params.set('status', heroStatus);
    const qs = params.toString();
    navigate(qs ? `/properties?${qs}` : '/properties');
  };

  const featuredProperties = propertiesData.filter((p) => p.featured);
  const [prop1, prop2, prop3] = featuredProperties;
  const featuredBuildings = buildingsData.slice(0, 2);
  const [art1, art2, art3] = articlesData.slice(0, 3);

  return (
    <>
      {/* 2. HERO SECTION */}
      <section className="pt-6 pb-12 md:pt-10 md:pb-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative pb-4">
                <div className="hero-animate-up flex items-center justify-between">
                  <span
                    className={`text-muted-foreground ${
                      lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                    }`}
                  >
                    {t.hero.eyebrowLeft}
                  </span>
                  <span
                    className={`text-muted-foreground ${
                      lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                    }`}
                  >
                    {t.hero.eyebrowRight}
                  </span>
                </div>
                <div
                  className="hero-line-draw absolute bottom-0 inset-x-0 h-px bg-border"
                  aria-hidden="true"
                />
              </div>

              <h1
                style={{ animationDelay: '140ms' }}
                className={`hero-animate-up pt-8 md:pt-10 text-primary ${
                  lang === 'en'
                    ? 'font-display uppercase font-normal text-[clamp(2.6rem,6.5vw,5.75rem)] leading-[0.94] tracking-[-0.03em]'
                    : 'font-light text-[clamp(2.4rem,6vw,5.25rem)] leading-[1.15]'
                }`}
              >
                {t.hero.headlinePrefix}
                <span
                  className={
                    lang === 'en' ? 'italic text-primary font-normal lowercase' : 'text-accent'
                  }
                >
                  {t.hero.headlineAccent}
                </span>
                {lang === 'en' ? (
                  <>
                    {t.hero.headlineSuffix.replace('.', '')}
                    <span className="text-accent">.</span>
                  </>
                ) : (
                  <span className="text-accent">{t.hero.headlineSuffix}</span>
                )}
              </h1>

              <div className="pt-8 md:pt-10 grid grid-cols-1 sm:grid-cols-12 items-end gap-y-8">
                <div
                  className="hidden sm:flex sm:col-span-3 items-center gap-3 pb-2 hero-animate-up"
                  style={{ animationDelay: '520ms' }}
                >
                  <a
                    href="#properties"
                    aria-label={t.hero.primaryCta}
                    className="group/scroll inline-flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span className="hero-scroll-track block w-px h-12 bg-border">
                      <span className="hero-scroll-bar block w-full h-5 bg-accent" />
                    </span>
                    <span
                      className={
                        lang === 'en'
                          ? 'text-[9px] tracking-[0.24em] uppercase'
                          : 'text-[11px]'
                      }
                    >
                      {lang === 'ar' ? 'مرّر للاستكشاف' : 'SCROLL'}
                    </span>
                  </a>
                </div>

                <div className="sm:col-span-9 space-y-5">
                  <p
                    style={{ animationDelay: '280ms' }}
                    className={`hero-animate-up text-primary ${
                      lang === 'en'
                        ? 'font-display text-2xl md:text-[26px] leading-snug'
                        : 'text-xl md:text-2xl font-medium leading-relaxed'
                    }`}
                  >
                    {t.hero.subheadline}
                  </p>
                  <p
                    style={{ animationDelay: '360ms' }}
                    className="hero-animate-up text-sm md:text-base leading-relaxed text-muted-foreground max-w-lg"
                  >
                    {t.hero.description}
                  </p>

                  <div
                    style={{ animationDelay: '460ms' }}
                    className="hero-animate-up pt-2 flex flex-wrap items-center gap-6"
                  >
                    <Link
                      to="/properties"
                      className={`group/cta relative overflow-hidden inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 hover:bg-accent hover:text-primary transition-colors duration-300 ${
                        lang === 'en'
                          ? 'text-[11px] tracking-[0.2em] uppercase font-medium'
                          : 'text-sm font-semibold'
                      }`}
                    >
                      <span>{t.hero.primaryCta}</span>
                      <DirectionalArrow className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                    </Link>

                    <Link
                      to="/contact"
                      className={`editorial-link text-primary hover:text-accent transition-colors py-2 ${
                        lang === 'en'
                          ? 'text-[11px] tracking-[0.18em] uppercase font-medium'
                          : 'text-sm font-medium'
                      }`}
                    >
                      {t.hero.secondaryCta}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Architectural Smart Search Strip (from mashimarketing.com Hero) */}
              <form
                onSubmit={handleHeroSearch}
                style={{ animationDelay: '580ms' }}
                className="hero-animate-up mt-10 border border-border bg-muted/35 p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label
                    htmlFor="hero-neighborhood"
                    className={`block text-muted-foreground mb-1.5 ${
                      lang === 'en' ? 'text-[9px] tracking-[0.2em] uppercase' : 'text-[11px] font-semibold'
                    }`}
                  >
                    {t.propertiesPage.filterLocationLabel}
                  </label>
                  <select
                    id="hero-neighborhood"
                    name="neighborhood"
                    value={heroNeighborhood}
                    onChange={(e) => setHeroNeighborhood(e.target.value)}
                    className="w-full bg-background border border-border px-3 py-2.5 text-xs sm:text-sm text-primary focus:border-primary focus:outline-none cursor-pointer"
                  >
                    <option value="all">{t.propertiesPage.filterAll}</option>
                    {neighborhoodsData.map((n) => (
                      <option key={n.slug} value={n.slug}>
                        {pick(n.name)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-classification"
                    className={`block text-muted-foreground mb-1.5 ${
                      lang === 'en' ? 'text-[9px] tracking-[0.2em] uppercase' : 'text-[11px] font-semibold'
                    }`}
                  >
                    {t.propertiesPage.filterClassificationLabel}
                  </label>
                  <select
                    id="hero-classification"
                    name="classification"
                    value={heroClassification}
                    onChange={(e) => setHeroClassification(e.target.value)}
                    className="w-full bg-background border border-border px-3 py-2.5 text-xs sm:text-sm text-primary focus:border-primary focus:outline-none cursor-pointer"
                  >
                    <option value="all">{t.propertiesPage.classifications.all}</option>
                    <option value="studio">{t.propertiesPage.classifications.studio}</option>
                    <option value="one-bedroom">
                      {t.propertiesPage.classifications['one-bedroom']}
                    </option>
                    <option value="two-bedroom">
                      {t.propertiesPage.classifications['two-bedroom']}
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="hero-status"
                    className={`block text-muted-foreground mb-1.5 ${
                      lang === 'en' ? 'text-[9px] tracking-[0.2em] uppercase' : 'text-[11px] font-semibold'
                    }`}
                  >
                    {t.propertiesPage.filterAvailabilityLabel}
                  </label>
                  <select
                    id="hero-status"
                    name="status"
                    value={heroStatus}
                    onChange={(e) => setHeroStatus(e.target.value)}
                    className="w-full bg-background border border-border px-3 py-2.5 text-xs sm:text-sm text-primary focus:border-primary focus:outline-none cursor-pointer"
                  >
                    <option value="all">{t.propertiesPage.availabilities.all}</option>
                    <option value="available">{t.propertiesPage.availabilities.available}</option>
                    <option value="occupied">{t.propertiesPage.availabilities.occupied}</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className={`inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 hover:bg-accent hover:text-primary transition-colors cursor-pointer h-[42px] ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                      : 'text-xs font-semibold'
                  }`}
                >
                  <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>{t.hero.searchButton}</span>
                </button>
              </form>
            </div>

            {/* Hero Architectural Visual Column */}
            <div className="lg:col-span-5">
              <div className="hero-curtain group/heroimg relative overflow-hidden bg-muted aspect-[4/5]">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover/heroimg:scale-[1.04]">
                  <img
                    src="/images/hero-residence.jpg"
                    alt={t.hero.captionTitle}
                    className="hero-ken-burns h-full w-full object-cover"
                  />
                </div>
                <div
                  style={{ animationDelay: '650ms' }}
                  className="hero-animate-up absolute inset-x-4 bottom-4 bg-background/92 backdrop-blur-xs border border-border/70 px-4 py-3 flex items-center justify-between gap-3 transition-colors duration-300 group-hover/heroimg:border-accent"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 bg-accent shrink-0 animate-pulse"
                      aria-hidden="true"
                    />
                    <div>
                      <p
                        className={`text-primary ${
                          lang === 'en'
                            ? 'text-[10px] tracking-[0.22em] uppercase font-medium'
                            : 'text-xs font-semibold'
                        }`}
                      >
                        {t.hero.captionTitle}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {t.hero.captionLocation}
                      </p>
                    </div>
                  </div>
                  <Link
                    to="/properties/al-olaya-1-apt-615-studio"
                    className={`inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors shrink-0 ${
                      lang === 'en'
                        ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                        : 'text-xs font-semibold'
                    }`}
                  >
                    <span>{t.featuredProperties.viewDetails}</span>
                    <DirectionalArrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover/heroimg:translate-x-0.5 group-hover/heroimg:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <div
                style={{ animationDelay: '720ms' }}
                className="hero-animate-up pt-3 flex items-center justify-between text-muted-foreground"
              >
                <span
                  className={
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                  }
                >
                  {t.hero.captionTitle}
                </span>
                <span
                  className={
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                  }
                >
                  {t.hero.captionLocation}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COMPANY STATISTICS STRIP (111+ / 1940+ / 11+) */}
      <section className="border-y border-border bg-background">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-3 py-6 md:py-8 md:pe-6 md:border-e border-border flex items-center">
                <div className="w-full overflow-hidden bg-muted aspect-[16/10]">
                  <img
                    src="/images/interior-wide.jpg"
                    alt={t.stats.detailCaption}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="md:col-span-2 py-6 md:py-8 md:px-5 border-t md:border-t-0 md:border-e border-border flex flex-col justify-between">
                <span
                  className={`text-muted-foreground ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-medium'
                  }`}
                >
                  {t.stats.stat1Label}
                </span>
                <p
                  dir="ltr"
                  className="font-latin-num text-4xl md:text-5xl text-primary tracking-tight my-4 text-start"
                >
                  111<span className="text-primary font-sans font-normal text-3xl md:text-4xl">+</span>
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.stats.stat1Desc}</p>
              </div>

              <div className="md:col-span-2 py-6 md:py-8 md:px-5 border-t md:border-t-0 md:border-e border-border flex flex-col justify-between">
                <span
                  className={`text-muted-foreground ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-medium'
                  }`}
                >
                  {t.stats.stat2Label}
                </span>
                <p
                  dir="ltr"
                  className="font-latin-num text-4xl md:text-5xl text-primary tracking-tight my-4 text-start"
                >
                  1940<span className="text-primary font-sans font-normal text-3xl md:text-4xl">+</span>
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.stats.stat2Desc}</p>
              </div>

              <div className="md:col-span-2 py-6 md:py-8 md:px-5 border-t md:border-t-0 md:border-e border-border flex flex-col justify-between">
                <span
                  className={`text-muted-foreground ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-medium'
                  }`}
                >
                  {t.stats.stat3Label}
                </span>
                <p
                  dir="ltr"
                  className="font-latin-num text-4xl md:text-5xl text-primary tracking-tight my-4 text-start"
                >
                  11<span className="text-primary font-sans font-normal text-3xl md:text-4xl">+</span>
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.stats.stat3Desc}</p>
              </div>

              <div className="md:col-span-3 py-6 md:py-8 md:ps-6 border-t md:border-t-0 border-border flex flex-col justify-between">
                <div className="grid grid-cols-12 gap-4 items-end">
                  <div className="col-span-7 overflow-hidden bg-muted aspect-square">
                    <img
                      src="/images/detail-stair.jpg"
                      alt={t.stats.detailCaption}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-5 flex flex-col justify-between h-full">
                    <span
                      className={`text-muted-foreground ${
                        lang === 'en'
                          ? 'text-[10px] tracking-[0.2em] uppercase leading-relaxed'
                          : 'text-xs leading-relaxed'
                      }`}
                    >
                      {t.stats.detailCaption}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. FEATURED PROPERTIES SECTION */}
      <section id="properties" className="py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border items-end">
              <div className="md:col-span-3">
                <span
                  className={`text-muted-foreground ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-medium'
                  }`}
                >
                  {t.featuredProperties.eyebrow}
                </span>
              </div>
              <div className="md:col-span-5">
                <h2
                  className={`text-primary ${
                    lang === 'en'
                      ? 'font-display text-4xl md:text-6xl leading-[1.02]'
                      : 'text-3xl md:text-5xl font-light leading-tight'
                  }`}
                >
                  {t.featuredProperties.title}
                </h2>
              </div>
              <div className="md:col-span-4 space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t.featuredProperties.intro}
                </p>
                <Link
                  to="/properties"
                  className={`inline-flex items-center gap-2 text-primary hover:text-accent transition-colors ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                      : 'text-xs font-semibold'
                  }`}
                >
                  <span>{t.featuredProperties.viewAll}</span>
                  <DirectionalArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-10 items-start">
            {prop1 && (
              <ScrollReveal className="md:col-span-7">
                <PropertyCard property={prop1} aspectClass="aspect-[4/3]" />
              </ScrollReveal>
            )}
            {prop2 && (
              <ScrollReveal className="md:col-span-5 md:mt-14" delayMs={100}>
                <PropertyCard property={prop2} aspectClass="aspect-[4/5]" />
              </ScrollReveal>
            )}
            {prop3 && (
              <ScrollReveal className="md:col-span-10 md:col-start-2 pt-2" delayMs={120}>
                <article className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <Link
                    to={`/properties/${prop3.slug}`}
                    className="md:col-span-7 relative block overflow-hidden bg-muted aspect-[16/10]"
                  >
                    <img
                      src={prop3.image}
                      alt={pick(prop3.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      className={`absolute top-4 start-4 bg-background/95 px-3 py-1.5 text-primary border border-border/60 ${
                        lang === 'en'
                          ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                          : 'text-[11px] font-semibold'
                      }`}
                    >
                      {pick(prop3.statusLabel)}
                    </span>
                  </Link>

                  <div className="md:col-span-5 space-y-4">
                    <div className="pb-3 border-b border-border">
                      <h3
                        className={`text-primary group-hover:text-accent transition-colors ${
                          lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                        }`}
                      >
                        <Link to={`/properties/${prop3.slug}`}>{pick(prop3.title)}</Link>
                      </h3>
                    </div>

                    <p
                      className={`text-muted-foreground ${
                        lang === 'en'
                          ? 'text-[10px] tracking-[0.2em] uppercase'
                          : 'text-xs font-medium'
                      }`}
                    >
                      {pick(prop3.location)}
                    </p>

                    <p className="text-sm text-foreground/85">
                      {prop3.rooms} {t.featuredProperties.roomsLabel} · {prop3.lounges}{' '}
                      {t.featuredProperties.loungesLabel} · {prop3.bathrooms}{' '}
                      {t.featuredProperties.bathsLabel} · {prop3.areaSqm} {t.propertyDetails.sqm}
                    </p>

                    <p className="text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {pick(prop3.description)}
                    </p>

                    <div className="pt-3 flex items-center justify-between gap-4">
                      <span className="text-base font-semibold text-primary">
                        {formatMonthlyPrice(
                          prop3.monthlyPriceSar,
                          lang,
                          t.featuredProperties.sar,
                          t.featuredProperties.monthlySuffix
                        )}
                      </span>
                      <Link
                        to={`/properties/${prop3.slug}`}
                        className={`inline-flex items-center gap-1.5 text-primary hover:text-accent transition-colors ${
                          lang === 'en'
                            ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                            : 'text-xs font-semibold'
                        }`}
                      >
                        <span>{t.featuredProperties.viewDetails}</span>
                        <DirectionalArrow className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            )}
          </div>
        </div>
      </section>

      {/* 4B. FEATURED PROPERTIES BY LOCATION / NEIGHBOURHOOD */}
      <section id="locations" className="border-t border-border bg-muted/25 py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border items-end">
              <div className="md:col-span-3">
                <span
                  className={`text-accent ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.22em] uppercase font-medium'
                      : 'text-xs font-semibold'
                  }`}
                >
                  {t.featuredByLocation.eyebrow}
                </span>
              </div>
              <div className="md:col-span-5">
                <h2
                  className={`text-primary ${
                    lang === 'en'
                      ? 'font-display text-4xl md:text-5xl leading-[1.04]'
                      : 'text-3xl md:text-5xl font-light leading-tight'
                  }`}
                >
                  {t.featuredByLocation.title}
                </h2>
              </div>
              <div className="md:col-span-4 space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t.featuredByLocation.intro}
                </p>
                <Link
                  to="/properties"
                  className={`inline-flex items-center gap-2 text-primary hover:text-accent transition-colors ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                      : 'text-xs font-semibold'
                  }`}
                >
                  <span>{t.featuredByLocation.viewAllAreas}</span>
                  <DirectionalArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {neighborhoodsData.map((item, idx) => (
              <ScrollReveal key={item.slug} delayMs={idx * 50}>
                <NeighborhoodCard neighborhood={item} propertyCount={item.reportedCount} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESIDENTIAL BUILDINGS SECTION (DEEP NAVY) */}
      <section id="buildings" className="bg-primary text-primary-foreground py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal className="lg:col-span-4 space-y-6">
              <span
                className={`block text-accent ${
                  lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
                }`}
              >
                {t.buildingsSection.eyebrow}
              </span>

              <h2
                className={`${
                  lang === 'en'
                    ? 'font-display uppercase font-normal text-4xl sm:text-5xl xl:text-[54px] leading-[0.98]'
                    : 'text-3xl sm:text-4xl xl:text-5xl font-light leading-[1.2]'
                }`}
              >
                {t.buildingsSection.headlinePrefix}
                <span className={lang === 'en' ? 'italic lowercase text-accent' : 'text-accent'}>
                  {t.buildingsSection.headlineAccent}
                </span>
                {t.buildingsSection.headlineSuffix}
              </h2>

              <p className="text-sm md:text-base leading-relaxed text-primary-foreground/75 max-w-sm">
                {t.buildingsSection.description}
              </p>

              <div className="pt-2">
                <Link
                  to="/buildings"
                  className={`inline-flex items-center gap-2 border border-primary-foreground/30 px-6 py-3.5 text-primary-foreground hover:border-accent hover:bg-accent hover:text-primary transition-colors duration-300 ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.22em] uppercase font-medium'
                      : 'text-xs font-semibold'
                  }`}
                >
                  <span>{t.buildingsSection.cta}</span>
                  <DirectionalArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
              {featuredBuildings[0] && (
                <ScrollReveal className="md:col-span-5 md:mt-12" delayMs={80}>
                  <BuildingCard
                    building={featuredBuildings[0]}
                    theme="dark"
                    aspectClass="aspect-[4/5]"
                  />
                </ScrollReveal>
              )}
              {featuredBuildings[1] && (
                <ScrollReveal className="md:col-span-7" delayMs={160}>
                  <BuildingCard
                    building={featuredBuildings[1]}
                    theme="dark"
                    aspectClass="aspect-[4/3]"
                  />
                </ScrollReveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. ABOUT MASHY + 3 PILLARS + WHY CHOOSE US */}
      <section id="about" className="py-14 md:py-20 border-b border-border">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 space-y-14">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <div className="overflow-hidden bg-muted aspect-[4/5]">
                  <img
                    src="/images/about-interior.jpg"
                    alt={t.aboutSection.eyebrow}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 lg:ps-8">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span
                    className={`text-muted-foreground ${
                      lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                    }`}
                  >
                    {t.aboutSection.eyebrow}
                  </span>
                  <span
                    className={`text-muted-foreground ${
                      lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                    }`}
                  >
                    {t.aboutSection.cityLabel}
                  </span>
                </div>

                <h2
                  className={`pt-8 text-primary ${
                    lang === 'en'
                      ? 'font-display text-4xl md:text-5xl leading-[1.08]'
                      : 'text-3xl md:text-4xl font-light leading-[1.3]'
                  }`}
                >
                  {t.aboutSection.headline}
                </h2>

                <div className="pt-6 space-y-4 max-w-2xl text-sm md:text-base leading-relaxed text-muted-foreground">
                  <p>{t.aboutSection.paragraph1}</p>
                  {aboutExpanded && <p>{t.aboutSection.paragraph2}</p>}
                </div>

                {/* 3 Numbered Pillars from mashimarketing.com */}
                <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-border mt-8">
                  {t.aboutSection.pillars.map((pillar) => (
                    <div key={pillar.number} className="space-y-2">
                      <span className="font-latin-num text-xl text-accent">{pillar.number}</span>
                      <h3 className="text-sm font-semibold text-primary">{pillar.title}</h3>
                      <p className="text-xs leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-8 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={() => setAboutExpanded((prev) => !prev)}
                    className={`inline-flex items-center gap-2 text-primary hover:text-accent transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'text-xs tracking-[0.14em] uppercase font-medium'
                        : 'text-sm font-semibold'
                    }`}
                    aria-expanded={aboutExpanded}
                  >
                    {aboutExpanded ? t.aboutSection.readLess : t.aboutSection.learnMore}
                  </button>

                  <Link
                    to="/about"
                    className={`inline-flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors ${
                      lang === 'en'
                        ? 'text-[10px] tracking-[0.2em] uppercase'
                        : 'text-xs font-medium'
                    }`}
                  >
                    <span>{t.aboutSection.fullPageCta}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Why Choose Us — 4 Features Band */}
          <ScrollReveal>
            <div className="pt-12 border-t border-border space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <span
                    className={`text-accent block ${
                      lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-semibold'
                    }`}
                  >
                    {t.whyChooseUs.eyebrow}
                  </span>
                  <h2
                    className={`text-primary ${
                      lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-light'
                    }`}
                  >
                    {t.whyChooseUs.title}
                  </h2>
                </div>
                <p className="text-sm text-muted-foreground max-w-md">{t.whyChooseUs.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-border divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-border">
                {t.whyChooseUs.items.map((item) => (
                  <div key={item.number} className="p-6 space-y-3">
                    <span className="font-latin-num text-sm text-accent">{item.number}</span>
                    <h3
                      className={`text-primary ${
                        lang === 'en' ? 'font-display text-xl' : 'text-base font-semibold'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 7. LATEST BLOG / JOURNAL SECTION */}
      <section id="journal" className="py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border items-end">
              <div className="md:col-span-7">
                <span
                  className={`block text-muted-foreground mb-4 ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
                  }`}
                >
                  {t.journalSection.eyebrow}
                </span>
                <h2
                  className={`text-primary ${
                    lang === 'en'
                      ? 'font-display uppercase text-4xl md:text-6xl leading-none'
                      : 'text-3xl md:text-5xl font-light leading-tight'
                  }`}
                >
                  {t.journalSection.title}
                  <span className="text-accent">.</span>
                </h2>
              </div>

              <div className="md:col-span-5 space-y-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t.journalSection.subtitle}
                </p>
                <Link
                  to="/blog"
                  className={`inline-flex items-center gap-2 text-primary hover:text-accent transition-colors ${
                    lang === 'en'
                      ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                      : 'text-xs font-semibold'
                  }`}
                >
                  <span>{t.journalSection.viewAllArticles}</span>
                  <DirectionalArrow className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {art1 && (
              <ScrollReveal className="lg:col-span-7">
                <ArticleCard article={art1} variant="featured" />
              </ScrollReveal>
            )}
            <ScrollReveal className="lg:col-span-5 space-y-8" delayMs={100}>
              {art2 && <ArticleCard article={art2} variant="compact" />}
              {art3 && <ArticleCard article={art3} variant="compact" />}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 7B. CLIENT TESTIMONIALS */}
      <section className="border-t border-border bg-muted/25 py-14 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <ScrollReveal>
            <div className="pb-8 border-b border-border mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span
                  className={`block text-accent mb-2 ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-semibold'
                  }`}
                >
                  {t.testimonialsSection.eyebrow}
                </span>
                <h2
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-3xl md:text-4xl' : 'text-2xl md:text-3xl font-light'
                  }`}
                >
                  {t.testimonialsSection.title}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonialsData.map((review) => (
                <blockquote
                  key={review.id}
                  className="border border-border bg-background p-7 flex flex-col justify-between gap-6"
                >
                  <p className="text-base leading-relaxed text-primary">
                    “{pick(review.quote)}”
                  </p>
                  <footer className="flex items-center gap-3 pt-4 border-t border-border">
                    <span className="flex h-9 w-9 items-center justify-center bg-primary text-primary-foreground text-xs font-semibold shrink-0">
                      {review.initial}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary">{pick(review.name)}</p>
                      {review.city && (
                        <p className="text-xs text-muted-foreground">{pick(review.city)}</p>
                      )}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 8. CONTACT SECTION (WARM SAND) */}
      <section id="contact" className="bg-secondary text-secondary-foreground py-14 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-6 space-y-8">
                <span
                  className={`block text-primary/70 ${
                    lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs font-medium'
                  }`}
                >
                  {t.contactSection.eyebrow}
                </span>

                <h2
                  className={`text-primary ${
                    lang === 'en'
                      ? 'font-display uppercase font-normal text-4xl sm:text-5xl md:text-6xl leading-[0.98]'
                      : 'text-3xl sm:text-4xl md:text-5xl font-light leading-[1.2]'
                  }`}
                >
                  {t.contactSection.headlinePrefix}
                  <span
                    className={
                      lang === 'en' ? 'italic lowercase text-primary' : 'text-primary font-normal'
                    }
                  >
                    {t.contactSection.headlineAccent}
                  </span>
                  <span className="text-accent">{t.contactSection.headlineSuffix}</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-primary/15">
                  <div className="space-y-4">
                    <div>
                      <p
                        className={`text-primary/65 mb-1 ${
                          lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
                        }`}
                      >
                        {t.contactSection.phoneLabel}
                      </p>
                      <a
                        href="tel:+966555458305"
                        dir="ltr"
                        className="text-sm md:text-base font-medium text-primary hover:text-accent transition-colors inline-block"
                      >
                        {t.contactSection.phoneValue}
                      </a>
                    </div>

                    <div>
                      <p
                        className={`text-primary/65 mb-1 ${
                          lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
                        }`}
                      >
                        {t.contactSection.emailLabel}
                      </p>
                      <a
                        href="mailto:kkaseem@hotmail.com"
                        className="text-sm md:text-base font-medium text-primary hover:text-accent transition-colors inline-block"
                      >
                        {t.contactSection.emailValue}
                      </a>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-primary/75">
                    {t.contactSection.description}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <InquiryForm surface="sand" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
