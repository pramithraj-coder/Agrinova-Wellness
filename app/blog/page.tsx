import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';
import { blogPosts } from '../../lib/content';

export default function BlogPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Insights</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Articles that empower wellness distributors.</h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">Explore expert content on direct selling, team leadership, organic living and financial freedom.</p>
      </section>

      <section className="section-container mx-auto grid gap-8 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article key={post.slug} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <img src={post.image} alt={post.title} className="h-56 w-full object-cover" />
            <div className="p-8">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-600">{post.category}</p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900 dark:text-white">{post.title}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
                <span>{post.date}</span>
                <span>{post.readingTime}</span>
              </div>
              <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-900 dark:text-brand-300">
                Read full article
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
