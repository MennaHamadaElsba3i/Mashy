import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { ArchLogo } from './ArchLogo';

export function Footer() {
  const { lang, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const headingCls =
    lang === 'en'
      ? 'text-[10px] tracking-[0.22em] uppercase text-accent mb-5 font-medium'
      : 'text-xs font-semibold text-accent mb-5';

  const linkCls =
    'text-sm text-primary-foreground/80 hover:text-accent transition-colors duration-200';

  return (
    <footer className="bg-primary text-primary-foreground border-t border-primary-foreground/10">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10 pt-14 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10 pb-12 border-b border-primary-foreground/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <Link to="/" className="inline-block">
              <ArchLogo variant="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              {t.brand.bio}
            </p>
          </div>

          {/* About Company Column */}
          <div className="md:col-span-2">
            <h3 className={headingCls}>{t.footer.navigateHeading}</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/story" className={linkCls}>
                  {t.footer.story}
                </Link>
              </li>
              <li>
                <Link to="/team" className={linkCls}>
                  {t.footer.team}
                </Link>
              </li>
              <li>
                <Link to="/properties" className={linkCls}>
                  {t.nav.properties}
                </Link>
              </li>
              <li>
                <Link to="/buildings" className={linkCls}>
                  {t.nav.buildings}
                </Link>
              </li>
              <li>
                <Link to="/blog" className={linkCls}>
                  {t.nav.blog}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Info Column */}
          <div className="md:col-span-2">
            <h3 className={headingCls}>{t.footer.infoHeading}</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy" className={linkCls}>
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link to="/terms" className={linkCls}>
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link to="/contact" className={linkCls}>
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/sitemap" className={linkCls}>
                  {t.footer.sitemap}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className={headingCls}>{t.footer.contactHeading}</h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li>
                <a
                  href="tel:+966555458305"
                  dir="ltr"
                  className="hover:text-accent transition-colors inline-block"
                >
                  {t.contactSection.phoneValue}
                </a>
              </li>
              <li>
                <a
                  href="mailto:kkaseem@hotmail.com"
                  className="hover:text-accent transition-colors inline-block"
                >
                  {t.contactSection.emailValue}
                </a>
              </li>
              <li className="text-primary-foreground/65">{t.footer.cityLine}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back to top */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8">
          <p
            className={`text-primary-foreground/60 ${
              lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
            }`}
          >
            {t.brand.copyright}
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className={`inline-flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors cursor-pointer ${
              lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs font-medium'
            }`}
          >
            <span>{t.nav.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
}
