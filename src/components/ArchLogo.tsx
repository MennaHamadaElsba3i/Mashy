import { useLanguage } from '../i18n/useLanguage';

interface ArchLogoProps {
  variant?: 'dark' | 'light';
}

export function ArchLogo({ variant = 'dark' }: ArchLogoProps) {
  const { t } = useLanguage();
  const isLight = variant === 'light';
  const strokeColor = isLight ? '#f5f2eb' : '#172b3a';
  const titleColor = isLight ? 'text-primary-foreground' : 'text-primary';
  const subColor = isLight ? 'text-primary-foreground/75' : 'text-muted-foreground';

  return (
    <div className="inline-flex items-center gap-3 select-none" dir="ltr">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="28" height="28" stroke={strokeColor} strokeWidth="1.25" />
        <path
          d="M10.5 30V15.5C10.5 12.1863 12.9624 9.5 16 9.5C19.0376 9.5 21.5 12.1863 21.5 15.5V30"
          stroke={strokeColor}
          strokeWidth="1.25"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-latin-wordmark text-[15px] sm:text-[17px] font-medium uppercase ${titleColor}`}
        >
          {t.brand.wordmark}
        </span>
        <span
          lang="ar"
          className={`mt-1 text-[10px] font-normal tracking-normal ${subColor}`}
          style={{ fontFamily: 'var(--font-arabic)' }}
        >
          {t.brand.arabicSubtitle}
        </span>
      </div>
    </div>
  );
}
