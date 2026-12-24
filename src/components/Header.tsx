import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { ArchLogo } from './ArchLogo';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === location.pathname;

  const setMobileOpen = (open: boolean) => {
    setOpenPath(open ? location.pathname : null);
  };

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/properties', label: t.nav.properties, end: false },
    { to: '/buildings', label: t.nav.buildings, end: false },
    { to: '/about', label: t.nav.about, end: true },
    { to: '/blog', label: t.nav.blog, end: false },
    { to: '/contact', label: t.nav.contact, end: true },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 h-[65px] w-full bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-5 md:px-10">
          {/* Logo */}
          <Link
            to="/"
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
            aria-label="MASHY Home"
          >
            <ArchLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center h-full"
          >
            {navItems.map((item, idx) => (
              <div key={item.to} className="flex items-center h-full">
                {idx > 0 && <span className="h-4 w-px bg-border mx-1" aria-hidden="true" />}
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative flex items-center h-full px-4 transition-colors duration-200 ${
                      lang === 'en'
                        ? 'text-[11px] font-normal tracking-[0.18em] uppercase'
                        : 'text-[13px] font-medium'
                    } ${
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-primary'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="absolute bottom-0 inset-x-4 h-[2px] bg-accent"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </div>
            ))}
          </nav>

          {/* Language Switcher + Mobile Toggle */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div
              className="flex items-center gap-3 sm:gap-4 border-s border-border ps-3 sm:ps-5"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`relative py-1 text-[13px] transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'text-primary font-semibold'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                style={{ fontFamily: 'var(--font-arabic)' }}
                aria-pressed={lang === 'ar'}
              >
                العربية
                {lang === 'ar' && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-accent" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`relative py-1 text-[12px] tracking-[0.06em] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'text-primary font-medium'
                    : 'text-muted-foreground hover:text-primary'
                }`}
                style={{ fontFamily: 'var(--font-sans)' }}
                aria-pressed={lang === 'en'}
              >
                English
                {lang === 'en' && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-accent" aria-hidden="true" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center p-2 text-primary hover:text-accent transition-colors cursor-pointer"
              aria-label={t.nav.openMenu}
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-background px-5 py-5 md:px-10 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <ArchLogo variant="dark" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center p-2 text-primary hover:text-accent transition-colors cursor-pointer"
              aria-label={t.nav.closeMenu}
            >
              <X className="h-6 w-6" strokeWidth={1.5} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center overflow-y-auto py-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-border py-4 transition-colors ${
                    lang === 'en' ? 'font-display text-2xl sm:text-3xl' : 'text-2xl font-medium'
                  } ${isActive ? 'text-accent' : 'text-primary hover:text-accent'}`
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <span
              className={`text-muted-foreground ${
                lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
              }`}
            >
              {t.brand.locationTag}
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setLang('ar')}
                className={`text-xs cursor-pointer ${
                  lang === 'ar' ? 'text-primary font-semibold underline decoration-accent underline-offset-4' : 'text-muted-foreground'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`text-xs cursor-pointer ${
                  lang === 'en' ? 'text-primary font-semibold underline decoration-accent underline-offset-4' : 'text-muted-foreground'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
