import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '../../../lib/content';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main className="space-y-16 py-16">
      <section className="section-container mx-auto max-w-4xl space-y-6">
        <div className="rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
          <p className="text-sm uppercase tracking-[0.32em] text-brand-600">{post.category}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">{post.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span>{post.author}</span>
            <span>{post.date}</span>
            <span>{post.readingTime}</span>
          </div>
          <img src={post.image} alt={post.title} className="mt-8 h-96 w-full rounded-[2rem] object-cover" />
          <p className="mt-8 text-base leading-8 text-slate-600 dark:text-slate-300">{post.content}</p>
        </div>
      </section>

      <section className="section-container mx-auto max-w-4xl space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Related posts</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {related.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-900/80">
                <p className="text-sm uppercase tracking-[0.24em] text-brand-700">{item.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
