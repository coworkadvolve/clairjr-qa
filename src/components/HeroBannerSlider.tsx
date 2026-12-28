'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Award, ChevronLeft, ChevronRight, SearchCheck, Wrench } from 'lucide-react';

import { routes } from '@/lib/routes';

import s from './HeroBannerSlider.module.css';

const AUTOPLAY_MS = 6000;
const SLIDE_COUNT = 3;

/** Winter product catalogues: each winter banner's button downloads its own PDF. */
const IMMERSION_PDF = { url: '/catalogue/clair-immersion-rods.pdf', name: 'Clair-Heato-Immersion-Rods.pdf' };
const HEATER_PDF = { url: '/catalogue/clair-room-heaters.pdf', name: 'Clair-Room-Heaters.pdf' };

/** Desktop (>= 1024px) and mobile artwork; text and buttons are live HTML on top. */
function Background({ name, eager }: { name: 'lighting' | 'immersion' | 'heater'; eager: boolean }) {
  // Lighting desktop art was re-exported without its painted line (now drawn in CSS); new name so browsers don't reuse the old cached file.
  const desktopFile = name === 'lighting' ? 'lighting-desktop-v2' : `${name}-desktop`;
  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        srcSet={`/banners/${desktopFile}-1280.webp 1280w, /banners/${desktopFile}-1920.webp 1920w`}
        sizes="100vw"
      />
      <img
        className={s.bg}
        src={`/banners/${name}-mobile-1080.webp`}
        srcSet={`/banners/${name}-mobile-720.webp 720w, /banners/${name}-mobile-1080.webp 1080w`}
        sizes="(min-width: 640px) 640px, 100vw"
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}

function LightingBanner({ onDownloadCatalogue }: { onDownloadCatalogue: () => void }) {
  return (
    <div className={s.frame}>
      <Background name="lighting" eager={false} />
      <div className={`${s.content} ${s.lt}`}>
        <p className={s.ltEyebrow}>Since 2006 • Trusted by industry leaders</p>
        <h1 className={`${s.heading} ${s.ltTitle}`}>
          <span>India&apos;s Trusted</span>
          <span className={s.orange}>Lighting Manufacturing</span>
          <span>Partner</span>
        </h1>
        <p className={`${s.body} ${s.ltSub}`}>
          For distributors, retailers, architects,
          <br />
          project consultants and OEM buyers.
        </p>
        <div className={`${s.body} ${s.ltCtas}`}>
          <Link href={routes.products} className={s.ltButton}>
            Explore Products
          </Link>
          <div className={s.ltLinks}>
            <button type="button" className={s.ltLink} onClick={onDownloadCatalogue}>
              Download Catalogue
            </button>
            <span className={s.ltDivider} aria-hidden="true" />
            <Link href={routes.franchise} className={s.ltLink}>
              Become a Distributor
            </Link>
          </div>
        </div>
      </div>
      <span className={s.ltRule} aria-hidden="true" />
      <ul className={`${s.body} ${s.ltTrust}`}>
        <li className={s.ltTrustItem}>
          <Award className={s.ltTrustIcon} strokeWidth={1.5} aria-hidden="true" />
          <span>
            ISO 9001
            <br />
            Certified
          </span>
        </li>
        <li className={s.ltTrustItem}>
          <Wrench className={s.ltTrustIcon} strokeWidth={1.5} aria-hidden="true" />
          <span>
            50,000+
            <br />
            Installations
          </span>
        </li>
        <li className={s.ltTrustItem}>
          <SearchCheck className={s.ltTrustIcon} strokeWidth={1.5} aria-hidden="true" />
          <span>
            In-house R&amp;D
            <br />
            and Testing
          </span>
        </li>
      </ul>
    </div>
  );
}

function ImmersionBanner() {
  return (
    <div className={s.frame}>
      <Background name="immersion" eager />
      <div className={`${s.content} ${s.wt} ${s.im}`}>
        <h2 className={`${s.heading} ${s.wtTitle}`}>
          <span>Hot water,</span>
          <span>right when you</span>
          <span>need it.</span>
        </h2>
        <p className={`${s.body} ${s.wtSub}`}>Explore Clair Heato &amp; Heato Pro</p>
        <div className={s.wtSpacer} aria-hidden="true" />
        <a href={IMMERSION_PDF.url} download={IMMERSION_PDF.name} className={`${s.body} ${s.wtButton}`}>
          Explore The Winter Range
        </a>
        <p className={`${s.body} ${s.wtTagline}`}>Clair Ka Bharosa, Warmth Hamesha!</p>
      </div>
    </div>
  );
}

function HeaterBanner() {
  return (
    <div className={s.frame}>
      <Background name="heater" eager={false} />
      <div className={`${s.content} ${s.wt} ${s.ht}`}>
        <h2 className={`${s.heading} ${s.wtTitle}`}>
          <span>Switch on</span>
          <span>the warmth</span>
        </h2>
        <p className={`${s.body} ${s.wtSub} ${s.htSub}`}>
          Clair Room Heaters
          <br />
          for winter days
        </p>
        <div className={s.wtSpacer} aria-hidden="true" />
        <a href={HEATER_PDF.url} download={HEATER_PDF.name} className={`${s.body} ${s.wtButton}`}>
          Discover The Winter Comfort
        </a>
        <p className={`${s.body} ${s.wtTagline}`}>Clair Ka Bharosa, Warmth Hamesha!</p>
      </div>
    </div>
  );
}

/** Home page hero: Immersion Rods banner first, then Room Heaters, then Lighting; auto-advances, pauses on hover or focus. */
export function HeroBannerSlider({ onDownloadCatalogue }: { onDownloadCatalogue: () => void }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const touchX = useRef<number | null>(null);
  const rootRef = useRef<HTMLElement | null>(null);

  const go = useCallback((next: number) => setIndex((next + SLIDE_COUNT) % SLIDE_COUNT), []);

  // Hidden slides can't be tabbed into or read out.
  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (!el) return;
      if (i === index) el.removeAttribute('inert');
      else el.setAttribute('inert', '');
    });
  }, [index]);

  // The desktop banner is capped to the screen height below the sticky header (see the CSS module);
  // measure the header so the cap stays right if its height changes (116px is the CSS fallback).
  useEffect(() => {
    const header = document.querySelector('header');
    const root = rootRef.current;
    if (!header || !root) return;
    const update = () => root.style.setProperty('--hero-offset', `${header.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setTimeout(() => {
      if (document.visibilityState === 'visible') setIndex((i) => (i + 1) % SLIDE_COUNT);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, paused]);

  const slides = [
    { key: 'immersion', label: 'Clair Heato and Heato Pro immersion rods', cls: s.winterSlide, node: <ImmersionBanner /> },
    { key: 'heater', label: 'Clair room heaters for winter days', cls: s.winterSlide, node: <HeaterBanner /> },
    { key: 'lighting', label: 'India’s trusted lighting manufacturing partner', cls: s.lightingSlide, node: <LightingBanner onDownloadCatalogue={onDownloadCatalogue} /> },
  ];

  return (
    <section
      ref={rootRef}
      className={s.root}
      aria-roledescription="carousel"
      aria-label="Featured"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      <div className={s.track}>
        {slides.map((slide, i) => (
          <div
            key={slide.key}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className={`${s.slide} ${slide.cls} ${i === index ? s.active : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDE_COUNT}: ${slide.label}`}
            aria-hidden={i !== index}
          >
            {slide.node}
          </div>
        ))}
      </div>

      <button type="button" className={`${s.arrow} ${s.prev}`} onClick={() => go(index - 1)} aria-label="Previous banner">
        <ChevronLeft size={22} />
      </button>
      <button type="button" className={`${s.arrow} ${s.next}`} onClick={() => go(index + 1)} aria-label="Next banner">
        <ChevronRight size={22} />
      </button>

      <div className={s.dots}>
        {slides.map((slide, i) => (
          <button
            key={slide.key}
            type="button"
            className={`${s.dot} ${i === index ? s.dotActive : ''}`}
            onClick={() => go(i)}
            aria-label={`Show banner ${i + 1}`}
            aria-current={i === index}
          />
        ))}
      </div>
    </section>
  );
}
