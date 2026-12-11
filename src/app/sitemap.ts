import type { MetadataRoute } from 'next';

import { categoryPath, getCatalog, productPath } from '@/lib/catalog';
import { SHOW_PRODUCTS_IN_HEADER } from '@/lib/routes';
import { siteConfig } from '@/lib/seo/metadata';
import blogService from '@/lib/blog';

export const dynamic = 'force-static';

// lastModified is set only where a real date is known (blog posts). Stamping every page with the
// build time tells search engines everything changed on each deploy, so they learn to ignore it.

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ categories, products }, blogPosts] = await Promise.all([getCatalog(), blogService.getAllPosts()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/products',
    '/catalogue',
    '/about',
    '/services',
    '/franchise',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-policy',
    '/blog',
  ]
    .filter((path) => SHOW_PRODUCTS_IN_HEADER || path !== '/products')
    .map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  // Product addresses are listed only once Products is shown in the menus.
  const productRoutes: MetadataRoute.Sitemap = !SHOW_PRODUCTS_IN_HEADER ? [] : [
    ...[...new Set(categories.map((c) => c.group))].map((g) => `/products/${g}`).map((path) => ({
      url: `${siteConfig.url}${path}`,
        changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...categories.map((c) => ({
      url: `${siteConfig.url}${categoryPath(c)}`,
        changeFrequency: 'weekly' as const,
      priority: 0.75,
    })),
    ...products.map((p) => ({
      url: `${siteConfig.url}${productPath(p)}`,
        changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
