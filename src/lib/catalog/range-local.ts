/**
 * General Lighting and Wires & Cables from the client's package, bundled with the site:
 * data in content/range/data (products.json, categories.json from clair-general-lighting-and-wires-package),
 * photos, catalogues, catalogue pages and datasheets in public/range, served from clairjg.com.
 *
 * Sanity always wins: once these products are imported into Sanity (scripts/import-to-sanity.mjs in the
 * package), any category or product with the same slug is taken from Sanity and becomes editable in the Studio.
 * After a full import, this folder and public/range can be deleted.
 */
import fs from 'node:fs';
import path from 'node:path';

import type { CatalogFile, CatalogImage, Group, Line, Product, ProductSummary, RangeCatalogue } from './types';

const DIR = path.join(process.cwd(), 'content/range');
const PUBLIC = path.join(process.cwd(), 'public/range');

interface FxTable {
  title?: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

interface FxProduct {
  slug: string;
  name: string;
  group: Group;
  category: string;
  brand: string;
  tagline: string;
  intro: string[];
  featuresTitle: string;
  features: string[];
  keyFigures: { value: string; label: string }[];
  specifications: { label: string; value: string }[];
  construction: { layer: string; detail: string }[];
  itemCodes: FxTable | null;
  tables: FxTable[];
  photos: string[];
  catalogue: { file: string; page: number; pdfPage: number; pageImage: string } | null;
  datasheet: string | null;
  datasheetNote: string | null;
  related: string[];
}

interface FxCategory {
  slug: string;
  title: string;
  group: Group;
  section: string | null;
  description: string;
  icon: string;
  order: number;
  architecturalAlternatives: { title: string; url: string }[];
}

const media = (p: string) => `/range/${p}`;
const img = (p?: string | null): CatalogImage | null => (p ? { url: media(p) } : null);
const file = (p?: string | null): CatalogFile | null => {
  if (!p) return null;
  const abs = path.join(PUBLIC, p);
  return {
    url: media(p),
    bytes: fs.existsSync(abs) ? fs.statSync(abs).size : null,
    filename: path.basename(p),
    ext: path.extname(p).slice(1),
  };
};
const table = (t: FxTable | null | undefined) => (t ? { ...t, rows: t.rows.map((cells) => ({ cells })) } : null);

let cache: {
  categories: FxCategory[];
  products: ProductSummary[];
  catalogues: RangeCatalogue[];
  full: Map<string, Product>;
} | null = null;

export function localRange() {
  if (!fs.existsSync(path.join(DIR, 'data/products.json'))) return null;
  if (cache) return cache;
  const read = <T,>(f: string) => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) as T;
  const categories = read<FxCategory[]>('data/categories.json');
  const raw = read<FxProduct[]>('data/products.json');
  const byCat = new Map(categories.map((c) => [c.slug, c]));
  const full = new Map<string, Product>();

  const products: ProductSummary[] = raw.map((p) => {
    const c = byCat.get(p.category) as FxCategory;
    const primary = { slug: c.slug, title: c.title, group: c.group };
    const summary: ProductSummary = {
      slug: p.slug,
      name: p.name,
      kind: null,
      primary,
      categories: [c.slug],
      photo: img(p.photos[0]),
      mounting: null,
      optic: null,
      power: null,
      line: p.group as Line,
      tagline: p.tagline,
      brand: p.brand,
      codes: p.itemCodes ? p.itemCodes.rows.map((r) => r[0]) : [],
    };
    full.set(p.slug, {
      ...summary,
      features: p.features,
      specifications: {},
      specificationGroups: [],
      iconStrip: [],
      versions: [],
      moreVersionsInCatalogue: false,
      finishes: [],
      lightDistribution: [],
      colourTemperatures: [],
      photos: p.photos.map((x) => img(x) as CatalogImage),
      dimensionDrawings: [],
      cataloguePages: [],
      catalogue: file(p.catalogue?.file),
      datasheet: file(p.datasheet),
      documents: [],
      allCategories: [primary],
      intro: p.intro,
      featuresTitle: p.featuresTitle,
      keyFigures: p.keyFigures,
      specList: p.specifications,
      construction: p.construction,
      itemCodes: table(p.itemCodes),
      tables: p.tables.map((t) => table(t)!),
      cataloguePage: p.catalogue?.page ?? null,
      cataloguePdfPage: p.catalogue?.pdfPage ?? null,
      cataloguePageImage: img(p.catalogue?.pageImage),
      datasheetNote: p.datasheetNote,
      related: p.related,
    });
    return summary;
  });

  const pages = (g: string) =>
    fs
      .readdirSync(path.join(PUBLIC, 'catalogue-pages', g))
      .filter((f) => f.endsWith('.jpg'))
      .sort()
      .map((f) => img(`catalogue-pages/${g}/${f}`) as CatalogImage);
  const catalogues: RangeCatalogue[] = [
    {
      group: 'general-lighting',
      title: 'General Lighting catalogue',
      file: file('catalogues/clair-general-lighting-catalogue-2026.pdf'),
      pages: pages('general-lighting'),
    },
    {
      group: 'wires-and-cables',
      title: 'Wires & Cables catalogue',
      file: file('catalogues/tortek-wires-and-cables-catalogue.pdf'),
      pages: pages('wires-and-cables'),
    },
  ];

  cache = { categories, products, catalogues, full };
  return cache;
}
