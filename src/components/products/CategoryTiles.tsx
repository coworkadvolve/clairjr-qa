import Link from 'next/link';

import { sized } from '@/lib/catalog/format';
import { categoryPath, groupLabel, groupPath } from '@/lib/catalog/paths';
import type { Category, Group } from '@/lib/catalog/types';

interface Props {
  categories: Category[];
  group: Group;
  total: number;
  /** Heading override, e.g. "Electrical" for the General Lighting electrical categories. */
  title?: string;
  /** Section filter for General Lighting ("Lighting" or "Electrical"). */
  section?: 'Lighting' | 'Electrical';
  id?: string;
}

export function CategoryTiles({ categories, group, total, title, section, id }: Props) {
  const list = categories.filter(
    (c) =>
      c.group === group &&
      (!section || (section === 'Electrical' ? c.section === 'Electrical' : c.section !== 'Electrical')),
  );
  if (!list.length) return null;
  const count = section ? list.reduce((n, c) => n + c.count, 0) : total;
  return (
    <section id={id}>
      <div className="grp-h">
        <h2>
          <Link href={groupPath(group)} style={{ textDecoration: 'none' }}>
            {title ?? groupLabel(group)}
          </Link>
        </h2>
        <span>
          {list.length} {list.length === 1 ? 'category' : 'categories'} · {count} {count === 1 ? 'product' : 'products'}
        </span>
      </div>
      <div className="tiles">
        {list.map((c) => (
          <Link key={c.slug} className="tile" href={categoryPath(c)}>
            <span className="ic">
              {c.preview ? <img src={sized(c.preview, 160)} alt="" loading="lazy" /> : <span className="gl-ph">—</span>}
            </span>
            <span>
              <b>{c.title}</b>
              <small>
                {c.count} {c.count === 1 ? 'product' : 'products'}
              </small>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
