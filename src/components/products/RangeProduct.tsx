import Link from 'next/link';

import { downloadUrl, fmtSize } from '@/lib/catalog/format';
import { categoryPath, groupLabel, groupPath, productPath } from '@/lib/catalog/paths';
import type { Category, DataTable, Product, ProductSummary } from '@/lib/catalog/types';
import { breadcrumbJsonLd, JsonLd } from '@/lib/seo/jsonld';
import { siteConfig } from '@/lib/seo/metadata';

import { Band } from './Band';
import { CatalogueViewer } from './CatalogueViewer';
import { ProductCard } from './ProductCard';
import { ProductGallery } from './ProductGallery';
import { QuoteButton } from './QuoteButton';

interface Props {
  p: Product;
  category: Category | undefined;
  /** Products picked as "Works with" (related), in order. */
  picked: ProductSummary[];
  /** "More from this category". */
  more: ProductSummary[];
}

const datasheetName = (name: string) => `Tortek-${name.replace(/[^\w&+.-]+/g, '-').replace(/-+/g, '-')}-datasheet.pdf`;

function TableBlock({ t, codes = false }: { t: DataTable; codes?: boolean }) {
  return (
    <>
      <div className="rt-wrap">
        <table className={`rt${codes ? ' codes' : ''}`}>
          <thead>
            <tr>
              {t.columns.map((c, i) => (
                <th key={i}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, i) => (
              <tr key={i}>
                {r.cells.map((v, j) => (
                  <td key={j}>{v}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {t.note && <p className="note">{t.note}</p>}
    </>
  );
}

/** Product page for General Lighting and Wires & Cables (Tortek by Clair). */
export function RangeProduct({ p, category, picked, more }: Props) {
  const wires = p.primary.group === 'wires-and-cables';
  const brand = p.brand || (wires ? 'Tortek by Clair' : 'Clair');
  const url = `${siteConfig.url}${productPath(p)}`;
  const catalogueName = wires ? 'Tortek Wires & Cables catalogue' : '2026 General Lighting catalogue';
  const pageImages = p.cataloguePageImage ? [p.cataloguePageImage] : [];
  const pdfHref = p.catalogue ? `${p.catalogue.url}${p.cataloguePdfPage ? `#page=${p.cataloguePdfPage}` : ''}` : '';
  const sheetDownload = p.datasheet
    ? `${p.datasheet.url}${/cdn\.sanity\.io/.test(p.datasheet.url) ? `?dl=${encodeURIComponent(datasheetName(p.name))}` : ''}`
    : '';
  const requestHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(`Datasheet request: ${p.name}`)}`;
  const models = p.itemCodes?.rows.length ?? 0;
  const alternatives = category?.architecturalAlternatives ?? [];

  return (
    <div className="cp">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: p.name,
            description: p.tagline || undefined,
            url,
            image: p.photos.slice(0, 3).map((x) => (x.url.startsWith('/') ? `${siteConfig.url}${x.url}` : `${x.url}?w=1200&auto=format`)),
            category: p.primary.title,
            brand: { '@type': 'Brand', name: wires ? 'Tortek' : 'Clair' },
            manufacturer: { '@type': 'Organization', name: wires ? 'Tortek (J. G. Group)' : 'Clair Electronics Limited' },
            ...(p.codes?.length ? { sku: p.codes[0] } : {}),
            additionalProperty: p.specList.slice(0, 12).map((r) => ({ '@type': 'PropertyValue', name: r.label, value: r.value })),
          },
          breadcrumbJsonLd([
            { name: 'Home', url: siteConfig.url },
            { name: 'Products', url: `${siteConfig.url}/products` },
            { name: groupLabel(p.primary.group), url: `${siteConfig.url}${groupPath(p.primary.group)}` },
            { name: p.primary.title, url: `${siteConfig.url}${categoryPath(p.primary)}` },
            { name: p.name, url },
          ]),
        ]}
      />
      <Band
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Products', href: '/products' },
          { label: groupLabel(p.primary.group), href: groupPath(p.primary.group) },
          { label: p.primary.title, href: categoryPath(p.primary) },
          { label: p.name },
        ]}
      />
      <div className="shell">
        <div className="wrap">
          <section className="pd">
            <ProductGallery photos={p.photos} name={p.name} />
            <div>
              <Link className="tag" href={categoryPath(p.primary)} style={{ textDecoration: 'none' }}>
                {p.primary.title}
              </Link>{' '}
              <span className="tag brand">{wires ? brand : 'General Lighting'}</span>
              <h1>{p.name}</h1>
              {p.tagline && <p className="lede">{p.tagline}</p>}
              {p.keyFigures.length > 0 && (
                <div className="keys">
                  {p.keyFigures.slice(0, 6).map((k) => (
                    <div key={k.label}>
                      <b>{k.value}</b>
                      <small>{k.label}</small>
                    </div>
                  ))}
                </div>
              )}
              <div className="btns" style={{ marginTop: 20 }}>
                <QuoteButton productName={p.name} className="btn" label="Get a Quote" />
                {wires ? (
                  p.datasheet ? (
                    <>
                      <a className="btn alt" href={p.datasheet.url} target="_blank" rel="noopener">
                        View datasheet
                      </a>
                      <a className="btn alt" href={sheetDownload} download={datasheetName(p.name)}>
                        Download datasheet
                      </a>
                    </>
                  ) : (
                    <a className="btn alt" href={requestHref}>
                      Request datasheet
                    </a>
                  )
                ) : (
                  <>
                    {pageImages.length > 0 && (
                      <CatalogueViewer
                        pages={pageImages}
                        labelOffset={p.cataloguePage ? p.cataloguePage - 1 : 0}
                        trigger={{ label: 'View catalogue page', className: 'btn alt' }}
                      />
                    )}
                    {p.catalogue && (
                      <a className="btn alt" href={downloadUrl(p.catalogue)}>
                        Download catalogue
                      </a>
                    )}
                  </>
                )}
              </div>
              {wires && !p.datasheet && p.datasheetNote && <p className="note">{p.datasheetNote}</p>}
            </div>
          </section>

          {p.intro.length > 0 && (
            <section className="specs prose">
              <h2>Overview</h2>
              {p.intro.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </section>
          )}

          {p.features.length > 0 && (
            <section className="specs">
              <h2>{p.featuresTitle || 'Description'}</h2>
              <ul className="feat cols">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          )}

          {p.itemCodes && (
            <section className="specs">
              <div className="sec-h">
                <h2>{p.itemCodes.title || 'Item codes'}</h2>
                <span>
                  {models} {models === 1 ? 'model' : 'models'}
                </span>
              </div>
              <TableBlock t={p.itemCodes} codes />
            </section>
          )}

          {p.construction.length > 0 && (
            <section className="specs">
              <h2>Cable construction</h2>
              <ol className="layers">
                {p.construction.map((c, i) => (
                  <li key={i}>
                    <span className="n">{i + 1}</span>
                    <div>
                      <b>{c.layer}</b>
                      {c.detail && <small>{c.detail}</small>}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {p.specList.length > 0 && (
            <section className="specs">
              <h2>Technical specifications</h2>
              <dl className="spec-list">
                {p.specList.map((r, i) => (
                  <div key={i}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {p.tables.map((t, i) => (
            <section key={i} className="specs">
              {t.title && <h2>{t.title}</h2>}
              <TableBlock t={t} />
            </section>
          ))}

          {wires && p.datasheet && (
            <section className="specs">
              <div className="sec-h">
                <h2>Datasheet</h2>
                <span>Tortek technical datasheet, PDF{p.datasheet.bytes ? `, ${fmtSize(p.datasheet.bytes)}` : ''}</span>
              </div>
              <div className="btns">
                <a className="btn" href={p.datasheet.url} target="_blank" rel="noopener">
                  View datasheet
                </a>
                <a className="btn alt" href={sheetDownload} download={datasheetName(p.name)}>
                  Download datasheet
                </a>
              </div>
            </section>
          )}

          {pageImages.length > 0 && (
            <section className="specs">
              <div className="sec-h">
                <h2>Catalogue</h2>
                <span>
                  {p.cataloguePage ? `Page ${p.cataloguePage} of the ${catalogueName}` : `From the ${catalogueName}`}
                </span>
              </div>
              <div className="cat-one">
                <CatalogueViewerThumb image={pageImages} label={p.cataloguePage} />
                {pdfHref && (
                  <a className="more" href={pdfHref} target="_blank" rel="noopener">
                    Open this page in the PDF
                  </a>
                )}
              </div>
            </section>
          )}

          {picked.length > 0 && (
            <section className="rel">
              <h2>Works with</h2>
              <div className="grid">
                {picked.map((q) => (
                  <ProductCard key={q.slug} product={q} />
                ))}
              </div>
            </section>
          )}

          {alternatives.length > 0 && (
            <p className="arch-alt">
              <b>Specifying for a project?</b> See the architectural range:{' '}
              {alternatives.map((a, i) => (
                <span key={a.url}>
                  {i > 0 && ', '}
                  <Link href={a.url}>{a.title}</Link>
                </span>
              ))}
              .
            </p>
          )}

          {more.length > 0 && (
            <section className="rel">
              <h2>More {p.primary.title.toLowerCase()}</h2>
              <div className="grid">
                {more.map((q) => (
                  <ProductCard key={q.slug} product={q} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

/** A single catalogue page thumbnail that opens full screen. */
function CatalogueViewerThumb({ image, label }: { image: Product['cataloguePages']; label: number | null }) {
  return (
    <div className="cat-thumb">
      <CatalogueViewer pages={image} labelOffset={label ? label - 1 : 0} />
    </div>
  );
}
