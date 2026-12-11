export type Group = 'indoor' | 'outdoor' | 'general-lighting' | 'wires-and-cables';
export type Line = 'architectural' | 'general-lighting' | 'wires-and-cables';

/** Groups in menu and page order. */
export const GROUPS: Group[] = ['indoor', 'outdoor', 'general-lighting', 'wires-and-cables'];
export const RANGE_GROUPS: Group[] = ['general-lighting', 'wires-and-cables'];
export const isRangeGroup = (g: string | null | undefined) => g === 'general-lighting' || g === 'wires-and-cables';

export interface CatalogImage {
  /** Base URL of the image (Sanity CDN). Size with `sized()`. */
  url: string;
  lqip?: string | null;
  width?: number | null;
  height?: number | null;
}

export interface CatalogFile {
  url: string;
  bytes: number | null;
  filename: string | null;
  ext: string | null;
}

export interface Specifications {
  power?: string;
  optionalPower?: string;
  efficacy?: string;
  beamAngle?: string;
  optic?: string;
  distribution?: string;
  cri?: string;
  cct?: string;
  sdcm?: string;
  lifetime?: string;
  inputVoltage?: string;
  powerFactor?: string;
  thd?: string;
  ugr?: string;
  ip?: string;
  ik?: string;
  body?: string;
  mounting?: string;
  dimensions?: string;
  control?: string;
  application?: string;
  note?: string;
}

export interface LabelValue {
  label: string;
  value: string;
}

export interface SpecGroup {
  heading: string;
  rows: LabelValue[];
}

export interface Version {
  name?: string;
  mounting?: string;
  power?: string;
  dimensions?: string;
  efficacy?: string;
}

export interface ProductDocument {
  type: 'lm79' | 'tm30' | 'ies' | 'lm80' | 'bim' | string;
  label: string;
  file: CatalogFile | null;
}

export interface CategoryRef {
  slug: string;
  title: string;
  group: Group;
}

export interface LinkItem {
  title: string;
  url: string;
}

export interface Category extends CategoryRef {
  /** General Lighting only: "Lighting" or "Electrical". */
  section: string | null;
  architecturalAlternatives: LinkItem[];
  description: string;
  icon: string | null;
  order: number;
  count: number;
  preview: CatalogImage | null;
}

/** Light record used for cards, filters, menus and search. */
export interface ProductSummary {
  slug: string;
  name: string;
  kind: string | null;
  primary: CategoryRef;
  categories: string[];
  photo: CatalogImage | null;
  mounting: string | null;
  optic: string | null;
  power: string | null;
  /** General Lighting and Wires & Cables only. */
  line?: Line | null;
  tagline?: string | null;
  brand?: string | null;
  /** General Lighting item codes, for search. */
  codes?: string[] | null;
}

export interface DataTable {
  title?: string | null;
  columns: string[];
  rows: { cells: string[] }[];
  note?: string | null;
}

export interface RangeCatalogue {
  group: Group;
  title: string;
  file: CatalogFile | null;
  /** Page images in PDF order. */
  pages: CatalogImage[];
}

export interface Product extends ProductSummary {
  features: string[];
  specifications: Specifications;
  specificationGroups: SpecGroup[];
  iconStrip: LabelValue[];
  versions: Version[];
  moreVersionsInCatalogue: boolean;
  finishes: string[];
  lightDistribution: string[];
  colourTemperatures: string[];
  photos: CatalogImage[];
  dimensionDrawings: CatalogImage[];
  cataloguePages: CatalogImage[];
  catalogue: CatalogFile | null;
  datasheet: CatalogFile | null;
  documents: ProductDocument[];
  allCategories: CategoryRef[];

  // General Lighting and Wires & Cables
  intro: string[];
  featuresTitle: string | null;
  keyFigures: { value: string; label: string }[];
  specList: LabelValue[];
  construction: { layer: string; detail?: string | null }[];
  itemCodes: DataTable | null;
  tables: DataTable[];
  cataloguePage: number | null;
  cataloguePdfPage: number | null;
  cataloguePageImage: CatalogImage | null;
  datasheetNote: string | null;
  related: string[];
}
