import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

interface ImageGalleryProps {
  images: string[];
  alt: string;
  badge?: string;
}

export function ImageGallery({ images, alt, badge }: ImageGalleryProps) {
  const { isRtl, lang } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const safeImages = images.length > 0 ? images : ['/images/hero-residence.jpg'];
  const current = safeImages[activeIndex] ?? safeImages[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeImages.length);
  };

  return (
    <>
      <div className="space-y-4">
        {/* Main Image Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
          <img
            src={current}
            alt={`${alt} (${activeIndex + 1})`}
            className="h-full w-full object-cover transition-opacity duration-300"
          />

          {badge && (
            <span
              className={`absolute top-5 start-5 bg-background/95 px-3.5 py-1.5 text-primary border border-border/60 ${
                lang === 'en'
                  ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                  : 'text-xs font-semibold'
              }`}
            >
              {badge}
            </span>
          )}

          {/* Controls */}
          <div className="absolute bottom-4 end-4 flex items-center gap-2">
            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-10 w-10 items-center justify-center bg-background/90 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  aria-label={isRtl ? 'الصورة السابقة' : 'Previous image'}
                >
                  {isRtl ? (
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-10 w-10 items-center justify-center bg-background/90 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
                  aria-label={isRtl ? 'الصورة التالية' : 'Next image'}
                >
                  {isRtl ? (
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="flex h-10 w-10 items-center justify-center bg-background/90 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
              aria-label={isRtl ? 'تكبير الصورة' : 'Expand image'}
            >
              <Maximize2 className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Thumbnails */}
        {safeImages.length > 1 && (
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            {safeImages.map((src, idx) => (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-[4/3] overflow-hidden bg-muted transition-opacity cursor-pointer ${
                  idx === activeIndex
                    ? 'ring-2 ring-accent opacity-100'
                    : 'opacity-65 hover:opacity-100'
                }`}
                aria-label={`View image ${idx + 1}`}
                aria-current={idx === activeIndex}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 end-6 p-2 text-primary-foreground hover:text-accent transition-colors cursor-pointer"
            aria-label="Close gallery"
          >
            <X className="h-7 w-7" strokeWidth={1.5} />
          </button>

          <div
            className="relative max-h-[85vh] max-w-5xl w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current}
              alt={alt}
              className="max-h-[82vh] w-auto max-w-full object-contain"
            />
            {safeImages.length > 1 && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="bg-background/90 px-4 py-2 text-xs text-primary hover:bg-accent transition-colors cursor-pointer"
                >
                  {isRtl ? 'السابق' : 'Prev'}
                </button>
                <span className="bg-primary/80 px-3 py-2 text-xs text-primary-foreground">
                  {activeIndex + 1} / {safeImages.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-background/90 px-4 py-2 text-xs text-primary hover:bg-accent transition-colors cursor-pointer"
                >
                  {isRtl ? 'التالي' : 'Next'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
