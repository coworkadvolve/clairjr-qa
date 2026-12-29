import { BlogCard } from '@/components/BlogCard';
import blogService from '@/lib/blog';
import { pageMetadata } from '@/lib/seo/metadata';
import { DESC, HERO_PY, SECTION_PY, TITLE } from '@/lib/ui';

export const metadata = pageMetadata.blog;

export default async function BlogPage() {
  const posts = await blogService.getAllPosts();
  return (
    <main>
      <section className={`bg-neutral-950 text-white ${HERO_PY}`}>
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <p className="mb-3 text-[0.875rem] font-semibold uppercase tracking-[0.2em] text-brand-orange">Clair Insights</p>
          <h1 className={`max-w-4xl ${TITLE}`}>Ideas and guidance for better lighting decisions</h1>
          <p className={`mt-3 max-w-2xl text-neutral-300 ${DESC}`}>Explore practical guides, energy-saving advice and applications from the Clair Lighting team.</p>
        </div>
      </section>
      <section className={`bg-neutral-50 ${SECTION_PY}`}>
        <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          {posts.length ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              {posts.map((post) => <BlogCard key={post.id} post={post} compact />)}
            </div>
          ) : (
            <div className="rounded-xl border border-neutral-200 bg-white p-12 text-center">
              <h2 className="text-2xl font-bold text-neutral-900">Articles are coming soon</h2>
              <p className="mt-3 text-neutral-600">We’re preparing useful lighting guides and industry insights.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
