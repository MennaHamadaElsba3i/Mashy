import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

export function DirectionalArrow({ className = 'h-4 w-4' }: { className?: string }) {
  const { isRtl } = useLanguage();
  return isRtl ? (
    <ArrowUpLeft className={className} strokeWidth={1.5} aria-hidden="true" />
  ) : (
    <ArrowUpRight className={className} strokeWidth={1.5} aria-hidden="true" />
  );
}
