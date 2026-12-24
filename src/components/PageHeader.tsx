import type { ReactNode } from 'react';
import { useLanguage } from '../i18n/useLanguage';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  rightSlot?: ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, rightSlot }: PageHeaderProps) {
  const { lang } = useLanguage();

  return (
    <section className="border-b border-border bg-background pt-10 pb-8 md:pt-14 md:pb-12">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex items-center justify-between border-b border-border pb-4 mb-8">
          <span
            className={`text-accent font-medium ${
              lang === 'en' ? 'text-[10px] tracking-[0.24em] uppercase' : 'text-xs'
            }`}
          >
            {eyebrow}
          </span>
          <span
            className={`text-muted-foreground ${
              lang === 'en' ? 'text-[10px] tracking-[0.22em] uppercase' : 'text-xs'
            }`}
          >
            {lang === 'ar' ? 'الرياض، السعودية' : 'RIYADH, KSA'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <h1
              className={`text-primary ${
                lang === 'en'
                  ? 'font-display text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-[-0.02em]'
                  : 'text-3xl sm:text-4xl md:text-5xl font-light leading-[1.18]'
              }`}
            >
              {title}
            </h1>
            {subtitle && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
          {rightSlot && <div className="md:col-span-4 md:text-end">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
