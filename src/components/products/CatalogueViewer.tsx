'use client';

import { useCallback, useEffect, useState } from 'react';

import { sized } from '@/lib/catalog/format';
import type { CatalogImage } from '@/lib/catalog/types';

interface Trigger {
  label: string;
  className?: string;
  /** Page index (0-based) to open at. */
  start?: number;
}

/**
 * Catalogue pages as thumbnails that open full screen, with previous / next and keyboard support.
 * With `trigger`, a single button opens the viewer at `trigger.start` instead of the thumbnail grid.
 * `labelOffset` is added to the page number shown (printed page numbering).
 */
export function CatalogueViewer({
  pages,
  trigger,
  labelOffset = 0,
}: {
  pages: CatalogImage[];
  trigger?: Trigger;
  labelOffset?: number;
}) {
  const [k, setK] = useState<number | null>(null);
  const n = pages.length;
  const show = useCallback((i: number) => setK(((i % n) + n) % n), [n]);

  useEffect(() => {
    if (k === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setK(null);
      if (e.key === 'ArrowRight') show(k + 1);
      if (e.key === 'ArrowLeft') show(k - 1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [k, show]);

  return (
    <>
      {trigger ? (
        <button type="button" className={trigger.className ?? 'btn alt'} onClick={() => show(trigger.start ?? 0)}>
          {trigger.label}
        </button>
      ) : (
        <div className="catpages">
          {pages.map((p, i) => (
            <button key={i} type="button" aria-label={`Open catalogue page ${i + 1 + labelOffset}`} onClick={() => show(i)}>
              <img src={sized(p, 360)} alt="" loading="lazy" />
              <span>{i + 1 + labelOffset}</span>
            </button>
          ))}
        </div>
      )}
      {k !== null && (
        <div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={`Catalogue page ${k + 1} of ${n}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setK(null);
          }}
        >
          <button type="button" className="lb-x" aria-label="Close" onClick={() => setK(null)}>
            ×
          </button>
          {n > 1 && (
            <button type="button" className="lb-p" aria-label="Previous page" onClick={() => show(k - 1)}>
              ‹
            </button>
          )}
          <img src={sized(pages[k], 1600)} alt={`Catalogue page ${k + 1}`} />
          {n > 1 && (
            <button type="button" className="lb-n" aria-label="Next page" onClick={() => show(k + 1)}>
              ›
            </button>
          )}
          <span className="lb-c">
            {n > 1 ? `Page ${k + 1} of ${n}` : `Page ${k + 1 + labelOffset}`}
          </span>
        </div>
      )}
    </>
  );
}
