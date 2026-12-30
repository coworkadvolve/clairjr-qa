'use client';

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CardCarouselProps {
  children: ReactNode;
  label: string;
  /** Cards per view from the lg breakpoint (default 3). */
  desktopPerView?: 3 | 4;
}

/**
 * Horizontal card carousel: swipe or use the arrows. One card per view on phones (with the next one
 * peeking in), two on tablets, three on desktop. Arrows hide when every card already fits.
 */
export function CardCarousel({ children, label, desktopPerView = 3 }: CardCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [update]);

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const distance = first ? first.getBoundingClientRect().width + gap : el.clientWidth;
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  const showArrows = canPrev || canNext;
  const arrowClass =
    'flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white disabled:pointer-events-none disabled:opacity-40';

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1 [scrollbar-width:none] md:gap-6 [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <div
            className={`flex shrink-0 basis-[86%] snap-start [&>*]:w-full sm:basis-[60%] md:basis-[calc((100%-1.5rem)/2)] ${
              desktopPerView === 4 ? 'lg:basis-[calc((100%-4.5rem)/4)]' : 'lg:basis-[calc((100%-3rem)/3)]'
            }`}
          >
            {child}
          </div>
        ))}
      </div>

      {showArrows ? (
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" className={arrowClass} onClick={() => step(-1)} disabled={!canPrev} aria-label="Previous">
            <ChevronLeft size={20} />
          </button>
          <button type="button" className={arrowClass} onClick={() => step(1)} disabled={!canNext} aria-label="Next">
            <ChevronRight size={20} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
