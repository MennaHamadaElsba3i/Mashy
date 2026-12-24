import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/useLanguage';
import { neighborhoodsData } from '../data/neighborhoods';
import { buildingsData } from '../data/buildings';
import { propertiesData } from '../data/properties';
import { PageHeader } from '../components/PageHeader';
import { DirectionalArrow } from '../components/DirectionalArrow';

export function SitemapPage() {
  const { lang, t, pick } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.sitemapPage.eyebrow}
        title={t.sitemapPage.title}
        subtitle={t.sitemapPage.subtitle}
      />

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 space-y-14">
          {/* Summary Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border border-border divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-border">
            <div className="p-6">
              <p className="font-latin-num text-4xl text-primary">06</p>
              <p className="mt-1 text-xs text-muted-foreground">{t.sitemapPage.mainPagesStat}</p>
            </div>
            <div className="p-6">
              <p className="font-latin-num text-4xl text-primary">05</p>
              <p className="mt-1 text-xs text-muted-foreground">{t.sitemapPage.infoPagesStat}</p>
            </div>
            <div className="p-6">
              <p className="font-latin-num text-4xl text-primary">190</p>
              <p className="mt-1 text-xs text-muted-foreground">{t.sitemapPage.unitsStat}</p>
            </div>
          </div>

          {/* Main + Info Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="border border-border p-7 space-y-4">
              <h2 className="text-lg font-semibold text-primary pb-3 border-b border-border">
                {t.sitemapPage.mainNavHeading}
              </h2>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/" className="text-primary hover:text-accent">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link to="/properties" className="text-primary hover:text-accent">
                    {t.nav.properties}
                  </Link>
                </li>
                <li>
                  <Link to="/buildings" className="text-primary hover:text-accent">
                    {t.nav.buildings}
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="text-primary hover:text-accent">
                    {t.nav.blog}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-primary hover:text-accent">
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="border border-border p-7 space-y-4">
              <h2 className="text-lg font-semibold text-primary pb-3 border-b border-border">
                {t.sitemapPage.infoLinksHeading}
              </h2>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/story" className="text-primary hover:text-accent">
                    {t.footer.story}
                  </Link>
                </li>
                <li>
                  <Link to="/team" className="text-primary hover:text-accent">
                    {t.footer.team}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="text-primary hover:text-accent">
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-primary hover:text-accent">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-primary hover:text-accent">
                    {t.footer.terms}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Neighborhoods */}
          <div className="space-y-6">
            <h2
              className={`text-primary pb-3 border-b border-border ${
                lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
              }`}
            >
              {t.sitemapPage.neighborhoodsHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {neighborhoodsData.map((n) => (
                <Link
                  key={n.slug}
                  to={`/properties?neighborhood=${n.slug}`}
                  className="border border-border p-5 flex items-center justify-between hover:border-primary transition-colors"
                >
                  <div>
                    <p className="font-semibold text-primary">{pick(n.name)}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {n.reportedCount} {t.featuredByLocation.propertiesCountLabel}
                    </p>
                  </div>
                  <DirectionalArrow className="h-4 w-4 text-accent" />
                </Link>
              ))}
            </div>
          </div>

          {/* Buildings */}
          <div className="space-y-6">
            <h2
              className={`text-primary pb-3 border-b border-border ${
                lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
              }`}
            >
              {t.sitemapPage.buildingsHeading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {buildingsData.map((b) => (
                <Link
                  key={b.slug}
                  to={`/buildings/${b.slug}`}
                  className="border border-border p-4 hover:border-primary transition-colors flex items-center justify-between"
                >
                  <span className="text-sm font-medium text-primary">{pick(b.name)}</span>
                  <span className="text-xs text-muted-foreground">{pick(b.neighborhoodLabel)}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Listed Units */}
          <div className="space-y-6">
            <h2
              className={`text-primary pb-3 border-b border-border ${
                lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
              }`}
            >
              {t.sitemapPage.propertiesHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {propertiesData.map((p) => (
                <Link
                  key={p.slug}
                  to={`/properties/${p.slug}`}
                  className="border border-border p-4 hover:border-primary transition-colors flex items-center justify-between gap-4"
                >
                  <span className="text-sm text-primary">{pick(p.title)}</span>
                  <span className="text-xs font-semibold text-accent shrink-0">
                    {p.monthlyPriceSar.toLocaleString('en-US')} {t.featuredProperties.sar}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
