'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, X } from 'lucide-react';

import s from './WinterPopup.module.css';

const PDF_URL = '/catalogue/clair-room-heaters.pdf';
const PDF_NAME = 'Clair-Room-Heaters.pdf';
const SEEN_KEY = 'clair-winter-popup-seen';
const DELAY_MS = 1500;

/** Welcome popup for the Blazo fan heater; shows once per browser session. The button downloads the Room Heaters PDF. */
export function WinterPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      // Storage blocked: still show it once on this page view.
    }
    const id = window.setTimeout(() => setOpen(true), DELAY_MS);
    return () => window.clearTimeout(id);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div className={s.overlay} onClick={close}>
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="winter-popup-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className={s.close} onClick={close} aria-label="Close">
          <X size={20} />
        </button>

        <div className={s.picture}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={s.bg} src="/banners/winter-popup.webp" alt="Clair Blazo fan room heater" width={800} height={600} />
          <h2 id="winter-popup-title" className={s.headline}>
            <span className={s.q1}>Heater or fan?</span>
            <span className={s.q2}>Why not both?</span>
          </h2>
        </div>

        <div className={s.details}>
          <div className={s.product}>
            <span className={s.bar} aria-hidden="true" />
            <p className={s.name}>BLAZO</p>
          </div>
          <p className={s.sub}>2000W Fan Room Heater</p>
          <ul className={s.list}>
            <li>2 Heat Settings</li>
            <li>Adjustable Thermostat</li>
            <li>Heater + Fan</li>
          </ul>
          <a className={s.button} href={PDF_URL} download={PDF_NAME} onClick={() => window.setTimeout(close, 300)}>
            Explore Winter Products
            <Download size={16} aria-hidden="true" />
          </a>
          <p className={s.note}>Room heaters catalogue · PDF, 1.5 MB</p>
        </div>
      </div>
    </div>
  );
}
