import type { Metadata } from 'next';

import { Band } from '@/components/products/Band';
import { CategorySidebar, MobileCategories } from '@/components/products/CategorySidebar';
import { CategoryTiles } from '@/components/products/CategoryTiles';
import { ProductIndexSearch } from '@/components/products/ProductIndexSearch';
import { getCatalog, productsRobots } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'Products',
  description:
    'Clair architectural indoor and outdoor LED luminaires, the Clair General Lighting range, and Tortek by Clair wires and cables. Specifications, item codes, catalogues and datasheets for every product.',
  alternates: { canonical: '/products' },
  robots: productsRobots,
};

export default async function ProductsIndex() {
  const { categories, products } = await getCatalog();
  const count = (g: string) => products.filter((p) => p.primary.group === g).length;

  return (
    <div className="cp">
      <Band
        title="Our Products"
        text="Architectural luminaires, everyday lighting, and wires and cables: engineered for performance, efficiency and reliability across all applications."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Products' }]}
      />
      <div className="shell">
        <div className="wrap layout">
          <CategorySidebar categories={categories} total={products.length} />
          <div>
            <MobileCategories categories={categories} />
            <ProductIndexSearch products={products}>
              <CategoryTiles categories={categories} group="indoor" total={count('indoor')} />
              <CategoryTiles categories={categories} group="outdoor" total={count('outdoor')} />
              <CategoryTiles categories={categories} group="general-lighting" section="Lighting" total={count('general-lighting')} />
              <CategoryTiles
                categories={categories}
                group="general-lighting"
                section="Electrical"
                title="Electrical"
                total={count('general-lighting')}
              />
              <CategoryTiles categories={categories} group="wires-and-cables" total={count('wires-and-cables')} />
            </ProductIndexSearch>
          </div>
        </div>
      </div>
    </div>
  );
}
