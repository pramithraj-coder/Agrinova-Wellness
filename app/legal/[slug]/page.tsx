import { notFound } from 'next/navigation';
import { legalPages } from '../../../lib/legalContent';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return legalPages.map((page) => ({ slug: page.slug }));
}

export default function LegalPage({ params }: Props) {
  const page = legalPages.find((item) => item.slug === params.slug);
  if (!page) notFound();

  return (
    <main className="space-y-12 py-16">
      <section className="section-container mx-auto max-w-4xl rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <p className="text-sm uppercase tracking-[0.32em] text-brand-600">Legal</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">{page.title}</h1>
        <div className="space-y-6 pt-6 text-sm leading-7 text-slate-600 dark:text-slate-300">
          {page.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    </main>
  );
}
