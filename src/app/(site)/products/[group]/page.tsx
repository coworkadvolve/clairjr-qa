import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Band } from '@/components/products/Band';
import { CategorySidebar, MobileCategories } from '@/components/products/CategorySidebar';
import { CategoryTiles } from '@/components/products/CategoryTiles';
import { LegacyRedirect } from '@/components/products/LegacyRedirect';
import { ProductIndexSearch } from '@/components/products/ProductIndexSearch';
import { RangeCatalogueCard } from '@/components/products/RangeCatalogueCard';
import { getCatalog, GROUP_COPY, groupLabel, GROUPS, productsRobots, type Group } from '@/lib/catalog';
import legacyProducts from '@/data/products.json';

export const dynamicParams = false;

const LEDE = (g: Group) => GROUP_COPY[g].lede;

// Old single-level product addresses (/products/<slug>) from the previous catalogue.
const LEGACY = (legacyProducts as { slug: string }[]).map((p) => p.slug).filter((s) => !GROUPS.includes(s as Group));

export async function generateStaticParams() {
  // Groups without any categories yet (before an import) get no page.
  const { categories } = await getCatalog().catch(() => ({ categories: [] as { group: string }[] }));
  const live = GROUPS.filter((g) => g === 'indoor' || g === 'outdoor' || categories.some((c) => c.group === g));
  return [...live, ...LEGACY].map((group) => ({ group }));
}

type Props = { params: Promise<{ group: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { group } = await params;
  if (!GROUPS.includes(group as Group)) {
    return { title: 'Products', robots: { index: false, follow: true }, alternates: { canonical: '/products' } };
  }
  return {
    title: group === 'wires-and-cables' ? 'Wires & Cables | Tortek by Clair' : groupLabel(group),
    description:
      group === 'wires-and-cables' || group === 'general-lighting'
        ? LEDE(group as Group)
        : `${groupLabel(group)} from Clair Lighting. ${LEDE(group as Group)}`,
    alternates: { canonical: `/products/${group}` },
    robots: productsRobots,
  };
}

export default async function GroupPage({ params }: Props) {
  const { group } = await params;

  if (!GROUPS.includes(group as Group)) {
    if (!LEGACY.includes(group)) notFound();
    return (
      <div className="cp">
        <LegacyRedirect to="/products" />
        <div className="shell">
          <div className="wrap">
            <p>
              This product has moved. <Link href="/products">See all products</Link>.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const g = group as Group;
  const { categories, products, catalogues } = await getCatalog();
  const pool = products.filter((p) => p.primary.group === g);
  const catalogue = catalogues.find((c) => c.group === g);

  return (
    <div className="cp">
      <Band
        title={groupLabel(g)}
        text={LEDE(g)}
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Products', href: '/products' }, { label: groupLabel(g) }]}
      />
      <div className="shell">
        <div className="wrap layout">
          <CategorySidebar categories={categories} total={products.length} />
          <div>
            <MobileCategories categories={categories} />
            {catalogue && <RangeCatalogueCard catalogue={catalogue} />}
            <ProductIndexSearch
              products={pool}
              placeholder={g === 'general-lighting' ? 'Search general lighting or item codes' : `Search ${groupLabel(g).toLowerCase()}`}
            >
              {g === 'general-lighting' ? (
                <>
                  <CategoryTiles categories={categories} group={g} section="Lighting" total={pool.length} />
                  <CategoryTiles
                    categories={categories}
                    group={g}
                    section="Electrical"
                    title="Electrical"
                    id="electrical"
                    total={pool.length}
                  />
                </>
              ) : (
                <CategoryTiles categories={categories} group={g} total={pool.length} />
              )}
            </ProductIndexSearch>
          </div>
        </div>
      </div>
    </div>
  );
}
