import { downloadUrl, fmtSize, sized } from '@/lib/catalog/format';
import { TORTEK_ABOUT, TORTEK_BADGES } from '@/lib/catalog/headings';
import type { RangeCatalogue } from '@/lib/catalog/types';

import { CatalogueViewer } from './CatalogueViewer';

/** Catalogue banner on the General Lighting and Wires & Cables landing pages. */
export function RangeCatalogueCard({ catalogue }: { catalogue: RangeCatalogue }) {
  const wires = catalogue.group === 'wires-and-cables';
  const name = wires ? 'Tortek Wires & Cables catalogue' : 'Clair General Lighting catalogue 2026';
  const size = fmtSize(catalogue.file?.bytes);
  return (
    <section className="rcat">
      {catalogue.pages[0] && (
        <div className="rcat-cover">
          <img src={sized(catalogue.pages[0], 300)} alt={`Cover of the ${name}`} />
        </div>
      )}
      <div>
        <h2>{name}</h2>
        <p>
          {wires ? TORTEK_ABOUT : 'Every General Lighting product with its item codes, sizes and packing.'}
          {catalogue.pages.length ? ` ${catalogue.pages.length} pages.` : ''}
        </p>
        {wires && (
          <ul className="badges" aria-label="Certifications">
            {TORTEK_BADGES.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        <div className="btns">
          {catalogue.pages.length > 0 && (
            <CatalogueViewer pages={catalogue.pages} trigger={{ label: 'Browse the catalogue', className: 'btn alt' }} />
          )}
          {catalogue.file && (
            <a className="btn alt" href={downloadUrl(catalogue.file)}>
              Download PDF{size ? ` (${size})` : ''}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
