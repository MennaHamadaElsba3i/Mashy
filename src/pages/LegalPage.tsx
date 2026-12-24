import { useLanguage } from '../i18n/useLanguage';
import { PageHeader } from '../components/PageHeader';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const { lang, t } = useLanguage();
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? t.legalPage.privacyTitle : t.legalPage.termsTitle;
  const sections = isPrivacy ? t.legalPage.privacySections : t.legalPage.termsSections;

  return (
    <>
      <PageHeader eyebrow={t.legalPage.eyebrow} title={title} />

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="max-w-3xl space-y-8">
            {sections.map((section, idx) => (
              <div key={idx} className="border-b border-border pb-6 space-y-2">
                <h2
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-2xl' : 'text-xl font-semibold'
                  }`}
                >
                  {section.heading}
                </h2>
                <p className="text-sm md:text-base leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
