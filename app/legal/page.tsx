import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';
import { legalPages } from '../../lib/legalContent';

export default function LegalIndexPage() {
  return (
    <main className="space-y-16 py-16">
      <section className="section-container mx-auto rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <SectionHeading title="Legal and compliance" subtitle="Explore our policies, terms and consumer protection documents." />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {legalPages.map((page) => (
            <Link key={page.slug} href={`/legal/${page.slug}`} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-6 text-sm text-slate-700 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{page.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">Read the full policy and compliance details.</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
