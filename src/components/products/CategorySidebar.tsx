import Link from 'next/link';

import { HEADINGS } from '@/lib/catalog/headings';
import { categoryPath } from '@/lib/catalog/paths';
import type { Category } from '@/lib/catalog/types';

import { MobileCategorySelect } from './MobileCategorySelect';

interface Props {
  categories: Category[];
  total: number;
  current?: string | null;
}

/** "Filter by Category" sidebar on desktop; a drop-down on mobile. */
export function CategorySidebar({ categories, total, current = null }: Props) {
  return (
    <aside className="side" aria-label="Product categories">
      <h4>Filter by Category</h4>
      <Link href="/products" className={!current ? 'on' : ''}>
        All Products <span className="ct">{total}</span>
      </Link>
      {HEADINGS.map((h) => {
        const list = categories.filter(h.match);
        if (!list.length) return null;
        return (
          <div key={h.key}>
            <h5>{h.label}</h5>
            {list.map((c) => (
              <Link key={c.slug} href={categoryPath(c)} className={current === c.slug ? 'on' : ''}>
                {c.title} <span className="ct">{c.count}</span>
              </Link>
            ))}
          </div>
        );
      })}
    </aside>
  );
}

export function MobileCategories({ categories, current = null }: Omit<Props, 'total'>) {
  return (
    <MobileCategorySelect
      current={current}
      groups={HEADINGS.map((h) => ({
        label: h.label,
        options: categories.filter(h.match).map((c) => ({ value: categoryPath(c), label: c.title, slug: c.slug })),
      })).filter((g) => g.options.length)}
    />
  );
}
