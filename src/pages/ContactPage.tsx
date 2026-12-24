import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { neighborhoodsData } from '../data/neighborhoods';
import { PageHeader } from '../components/PageHeader';
import { InquiryForm } from '../components/InquiryForm';

export function ContactPage() {
  const { lang, t, pick } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.contactPage.eyebrow}
        title={t.contactPage.title}
        subtitle={t.contactPage.subtitle}
      />

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-10">
              <div className="space-y-4 pb-8 border-b border-border">
                <h2
                  className={`text-primary ${
                    lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                  }`}
                >
                  {t.contactPage.officeTitle}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t.contactPage.officeDesc}
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p
                      className={`text-muted-foreground mb-1 ${
                        lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
                      }`}
                    >
                      {t.contactSection.phoneLabel}
                    </p>
                    <a
                      href="tel:+966555458305"
                      dir="ltr"
                      className="text-base font-medium text-primary hover:text-accent transition-colors inline-block"
                    >
                      {t.contactSection.phoneValue}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p
                      className={`text-muted-foreground mb-1 ${
                        lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
                      }`}
                    >
                      {t.contactSection.emailLabel}
                    </p>
                    <a
                      href="mailto:kkaseem@hotmail.com"
                      className="text-base font-medium text-primary hover:text-accent transition-colors inline-block"
                    >
                      {t.contactSection.emailValue}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p
                      className={`text-muted-foreground mb-1 ${
                        lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
                      }`}
                    >
                      {t.contactSection.addressLabel}
                    </p>
                    <p className="text-base text-primary">{t.contactSection.addressValue}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p
                      className={`text-muted-foreground mb-1 ${
                        lang === 'en' ? 'text-[10px] tracking-[0.2em] uppercase' : 'text-xs'
                      }`}
                    >
                      {t.contactSection.hoursLabel}
                    </p>
                    <p className="text-sm text-primary/85">{t.contactSection.hoursValue}</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-border space-y-4">
                <p
                  className={`text-muted-foreground ${
                    lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs font-semibold'
                  }`}
                >
                  {t.contactPage.neighborhoodsCovered}
                </p>
                <div className="flex flex-wrap gap-2">
                  {neighborhoodsData.map((district) => (
                    <Link
                      key={district.slug}
                      to={`/properties?neighborhood=${district.slug}`}
                      className="border border-border px-3.5 py-2 text-xs text-primary bg-background hover:border-primary hover:text-accent transition-colors"
                    >
                      {pick(district.name)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-secondary p-8 md:p-12">
              <InquiryForm surface="sand" showExtendedFields />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
