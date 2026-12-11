import { SHOW_PRODUCTS_IN_HEADER } from '@/lib/routes';
import type { CategoryRef, Group } from './types';

const LABELS: Record<string, string> = {
  indoor: 'Indoor Lights',
  outdoor: 'Outdoor Lights',
  'general-lighting': 'General Lighting',
  'wires-and-cables': 'Wires & Cables',
};

export const groupLabel = (g: Group | string) => LABELS[g] ?? 'Products';
export const groupPath = (g: Group | string) => `/products/${g}`;
export const categoryPath = (c: Pick<CategoryRef, 'group' | 'slug'>) => `/products/${c.group}/${c.slug}`;
/** A product's own address always uses its primary (first) category. */
export const productPath = (p: { slug: string; primary: Pick<CategoryRef, 'group' | 'slug'> }) =>
  `/products/${p.primary.group}/${p.primary.slug}/${p.slug}`;

/** While Products is hidden from the menus, keep its pages out of search results. */
export const productsRobots = SHOW_PRODUCTS_IN_HEADER ? undefined : { index: false, follow: true };
