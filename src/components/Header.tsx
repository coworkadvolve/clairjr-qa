'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from './Button';
import { headerNavItems as navItems, pathnameToNavKey, routes } from '@/lib/routes';
import type { SiteSettings } from '@/lib/content-types';
import type { Menu as ProductMenu } from '@/lib/catalog';
import { GROUP_COPY, TORTEK_ABOUT, TORTEK_BADGES } from '@/lib/catalog/headings';

interface HeaderProps {
  siteSettings: SiteSettings;
  productMenu?: ProductMenu | null;
}

type MenuCategory = ProductMenu['groups'][number]['categories'][number];
type MenuGroup = ProductMenu['groups'][number];

const GROUP_TITLES: Record<string, string> = {
  indoor: 'Indoor Lights',
  outdoor: 'Outdoor Lights',
  'general-lighting': 'General Lighting',
  'wires-and-cables': 'Wires & Cables',
};
const groupTitle = (g: string) => GROUP_TITLES[g] ?? 'Products';
const catHref = (g: string, slug: string) => `/products/${g}/${slug}`;
const fmtMb = (b: number | null) => (b ? `PDF, ${Math.max(1, Math.round(b / 1048576))} MB` : 'PDF');

type TabKey = 'architectural' | 'general' | 'wires';
interface Column {
  key: string;
  title: string;
  href: string;
  group: string;
  categories: MenuCategory[];
  single?: boolean;
}
interface Tab {
  key: TabKey;
  label: string;
  sub: string;
  columns: Column[];
  catalogue?: { url: string; bytes: number | null };
}

/** The Products drop-down as three tabs: Architectural Lighting, General Lighting, Wires & Cables. */
function buildTabs(menu: ProductMenu): Tab[] {
  const g = (k: string) => menu.groups.find((x) => x.group === k);
  const col = (grp: MenuGroup | undefined, title: string, filter: (c: MenuCategory) => boolean = () => true, single = false, href?: string): Column[] =>
    grp && grp.categories.some(filter)
      ? [{ key: `${grp.group}-${title}`, title, href: href ?? `/products/${grp.group}`, group: grp.group, categories: grp.categories.filter(filter), single }]
      : [];
  const cat = (k: string) => menu.catalogues.find((c) => c.group === k && c.url);
  const tabs: Tab[] = [
    {
      key: 'architectural',
      label: 'Architectural Lighting',
      sub: 'Specification-grade luminaires for projects',
      columns: [...col(g('indoor'), 'Indoor Lights'), ...col(g('outdoor'), 'Outdoor Lights')],
    },
    {
      key: 'general',
      label: 'General Lighting',
      sub: GROUP_COPY['general-lighting'].tab ?? '',
      columns: [
        ...col(g('general-lighting'), 'General Lighting', (c) => c.section !== 'Electrical'),
        ...col(g('general-lighting'), 'Electrical', (c) => c.section === 'Electrical', true, '/products/general-lighting#electrical'),
      ],
      catalogue: cat('general-lighting'),
    },
    {
      key: 'wires',
      label: 'Wires & Cables',
      sub: GROUP_COPY['wires-and-cables'].tab ?? '',
      columns: col(g('wires-and-cables'), 'Wires & Cables', () => true, true),
      catalogue: cat('wires-and-cables'),
    },
  ];
  return tabs.filter((t) => t.columns.length);
}

export function Header({ siteSettings, productMenu }: HeaderProps) {
  const primaryPhone = siteSettings.phones[0];
  const pathname = usePathname();
  const currentPage = pathnameToNavKey(pathname);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const tabs = productMenu ? buildTabs(productMenu) : [];
  const [tabKey, setTabKey] = useState<TabKey>(tabs[0]?.key ?? 'architectural');
  const tab = tabs.find((t) => t.key === tabKey) ?? tabs[0];
  const firstOf = (t?: Tab) => (t?.columns[0]?.categories[0] ? { group: t.columns[0].group, cat: t.columns[0].categories[0] } : null);
  const [preview, setPreview] = useState<{ group: string; cat: MenuCategory } | null>(firstOf(tabs[0]));
  const switchTab = (t: Tab) => {
    if (t.key === tabKey) return;
    setTabKey(t.key);
    setPreview(firstOf(t));
  };
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasMega = !!productMenu && productMenu.total > 0;

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const closeMegaSoon = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [megaOpen]);

  useEffect(() => {
    setMegaOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="bg-brand-orange border-b border-brand-orange sticky top-0 z-50 shadow-sm">
        <div className="bg-neutral-800 text-white py-2">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex justify-between items-center text-sm">
              <div className="flex gap-6">
                {primaryPhone && (
                  <a href={`tel:${primaryPhone.tel}`} className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                    <Phone size={14} />
                    <span className="hidden md:inline">{primaryPhone.number}</span>
                  </a>
                )}
                <a href={`mailto:${siteSettings.primaryEmail}`} className="flex items-center gap-2 text-white/90 hover:text-white transition-colors">
                  <Mail size={14} />
                  <span className="hidden md:inline">{siteSettings.primaryEmail}</span>
                </a>
              </div>
              <div className="text-xs text-white/80">
                {siteSettings.headerTagline}
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex items-center justify-between gap-4 xl:gap-6 h-20">
              <Link
                href={routes.home}
                onClick={handleNavClick}
                className="flex items-center gap-3 group shrink-0"
              >
                <img
                  src="/logo/clair-white-png.png"
                  alt="Clair Lighting Solutions"
                  className="h-10 xl:h-12 w-auto"
                />
              </Link>

              <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8 self-stretch text-sm xl:text-base whitespace-nowrap">
                {navItems.map((item) =>
                  item.value === 'products' && hasMega ? (
                    <div
                      key={item.value}
                      className="flex items-center self-stretch"
                      onMouseEnter={openMega}
                      onMouseLeave={closeMegaSoon}
                    >
                      <div
                        className={`relative py-2 flex items-center gap-1 ${
                          currentPage === item.value || megaOpen ? 'text-white' : 'text-white/90 hover:text-white'
                        }`}
                      >
                        <Link
                          href={item.href}
                          onClick={handleNavClick}
                          className="font-medium uppercase transition-colors"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-label="Show product categories"
                          aria-expanded={megaOpen}
                          aria-controls="products-mega"
                          onClick={() => setMegaOpen((o) => !o)}
                          className="p-0.5 -mr-0.5"
                        >
                          <ChevronDown size={16} className={`transition-transform ${megaOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {(currentPage === item.value || megaOpen) && (
                          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white" />
                        )}
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={item.value}
                      href={item.href}
                      onClick={handleNavClick}
                      className={`font-medium transition-colors relative py-2 uppercase ${
                        currentPage === item.value
                          ? 'text-white'
                          : 'text-white/90 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {currentPage === item.value && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-white" />
                      )}
                    </Link>
                  ),
                )}
              </nav>

              <div className="hidden lg:flex items-center gap-4 shrink-0">
                <Link href={routes.contact} onClick={handleNavClick}>
                  <Button variant="primary" size="md" className="whitespace-nowrap !px-4 !py-2.5 !text-sm xl:!px-6 xl:!py-3 xl:!text-base">
                    Get a Quote
                  </Button>
                </Link>
              </div>

              <button
                className="lg:hidden p-2 text-white hover:text-white/80 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {hasMega && tab && (
            <div className="cp-mega hidden lg:block" onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
              <div id="products-mega" className={`mega${megaOpen ? ' open' : ''}`} role="region" aria-label="Products menu">
                <div className="wrap">
                  {tabs.length > 1 && (
                    <div className="mega-tabs" role="tablist" aria-label="Product lines">
                      {tabs.map((t) => (
                        <button
                          key={t.key}
                          type="button"
                          role="tab"
                          aria-selected={t.key === tab.key}
                          className={t.key === tab.key ? 'on' : ''}
                          onMouseEnter={() => switchTab(t)}
                          onFocus={() => switchTab(t)}
                          onClick={() => switchTab(t)}
                        >
                          <b>{t.label}</b>
                          <small>{t.sub}</small>
                        </button>
                      ))}
                    </div>
                  )}
                  <div className={`mega-grid t-${tab.key}`} role="tabpanel">
                    {tab.columns.map((col, i) => (
                      <div key={col.key}>
                        <h3>
                          <Link href={col.href} onClick={handleNavClick}>
                            {col.title}
                          </Link>
                        </h3>
                        <ul className={col.single ? 'one' : ''}>
                          {col.categories.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={catHref(col.group, c.slug)}
                                onClick={handleNavClick}
                                onMouseEnter={() => setPreview({ group: col.group, cat: c })}
                                onFocus={() => setPreview({ group: col.group, cat: c })}
                                className={preview?.cat.slug === c.slug ? 'hot' : ''}
                              >
                                <span>{c.title}</span>
                                <span className="ct">{c.count}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {i === tab.columns.length - 1 && tab.key === 'general' && tab.catalogue && (
                          <a className="mega-dl" href={`${tab.catalogue.url}?dl=`}>
                            Download the catalogue ({fmtMb(tab.catalogue.bytes)})
                          </a>
                        )}
                      </div>
                    ))}
                    {tab.key === 'wires' && (
                      <div className="mega-about">
                        <h3>Tortek by Clair</h3>
                        <p>{TORTEK_ABOUT}</p>
                        <ul className="badges" aria-label="Certifications">
                          {TORTEK_BADGES.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                        {tab.catalogue && (
                          <a className="mega-dl" href={`${tab.catalogue.url}?dl=`}>
                            Download the catalogue ({fmtMb(tab.catalogue.bytes)})
                          </a>
                        )}
                      </div>
                    )}
                    {preview && (
                      <div className="preview">
                        <div className="art">
                          {preview.cat.preview ? (
                            <img
                              src={
                                preview.cat.preview.includes('cdn.sanity.io')
                                  ? `${preview.cat.preview}?w=320&fit=max&auto=format`
                                  : preview.cat.preview
                              }
                              alt=""
                            />
                          ) : null}
                        </div>
                        <h4>{preview.cat.title}</h4>
                        <p>{preview.cat.blurb}</p>
                        <Link className="go" href={catHref(preview.group, preview.cat.slug)} onClick={handleNavClick}>
                          View all {preview.cat.count} {preview.cat.count === 1 ? 'product' : 'products'}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[120px] bg-white z-40 border-t border-neutral-200 animate-fade-in overflow-y-auto">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navItems.map((item) =>
              item.value === 'products' && hasMega ? (
                <details key={item.value} className="group/p">
                  <summary
                    className={`list-none cursor-pointer flex items-center justify-between px-4 py-3 font-medium transition-colors border-l-4 uppercase [&::-webkit-details-marker]:hidden ${
                      currentPage === item.value
                        ? 'border-brand-orange text-brand-orange bg-orange-50'
                        : 'border-transparent text-neutral-700 hover:border-brand-orange hover:text-brand-orange'
                    }`}
                  >
                    {item.label}
                    <span className="text-brand-orange text-xl leading-none group-open/p:hidden">+</span>
                    <span className="text-brand-orange text-xl leading-none hidden group-open/p:inline">−</span>
                  </summary>
                  <div className="pl-4">
                    {productMenu!.groups.map((g) => (
                      <details key={g.group} className="group/g border-b border-neutral-100">
                        <summary className="list-none cursor-pointer flex items-center justify-between px-4 py-3 text-neutral-800 font-medium [&::-webkit-details-marker]:hidden">
                          {groupTitle(g.group)}
                          <span className="text-brand-orange text-xl leading-none group-open/g:hidden">+</span>
                          <span className="text-brand-orange text-xl leading-none hidden group-open/g:inline">−</span>
                        </summary>
                        <div className="pl-4 pb-2">
                          <Link
                            href={`/products/${g.group}`}
                            onClick={handleNavClick}
                            className="flex justify-between px-4 py-2.5 text-neutral-800 font-medium"
                          >
                            <span>All {g.group === 'wires-and-cables' ? 'wires & cables' : groupTitle(g.group).toLowerCase()}</span>
                            <span className="text-neutral-400 text-sm">{g.total}</span>
                          </Link>
                          {g.categories.map((c, i) => (
                            <div key={c.slug}>
                              {c.section === 'Electrical' && g.categories[i - 1]?.section !== 'Electrical' && (
                                <div className="px-4 pt-3 pb-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                                  Electrical
                                </div>
                              )}
                              <Link
                                href={catHref(g.group, c.slug)}
                                onClick={handleNavClick}
                                className="flex justify-between gap-4 px-4 py-2.5 text-neutral-600 hover:text-brand-orange"
                              >
                                <span>{c.title}</span>
                                <span className="text-neutral-400 text-sm">{c.count}</span>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </details>
                    ))}
                  </div>
                </details>
              ) : (
                <Link
                  key={item.value}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-left px-4 py-3 font-medium transition-colors border-l-4 uppercase ${
                    currentPage === item.value
                      ? 'border-brand-orange text-brand-orange bg-orange-50'
                      : 'border-transparent text-neutral-700 hover:border-brand-orange hover:text-brand-orange'
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
            <div className="px-4 pt-4">
              <Link href={routes.contact} onClick={handleNavClick} className="block">
                <Button variant="primary" size="lg" className="w-full">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
