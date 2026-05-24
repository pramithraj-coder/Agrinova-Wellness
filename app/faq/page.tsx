import FAQAccordion from '../../components/FAQAccordion';
import SectionHeading from '../../components/SectionHeading';

export default function FAQPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <SectionHeading title="Frequently asked questions" subtitle="Answers for registration, products, income plans and distributor policies." />
        <p className="max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">Get quick clarity on the most common questions distributors ask before joining and during early growth phases.</p>
      </section>
      <section className="section-container mx-auto max-w-4xl">
        <FAQAccordion />
      </section>
    </main>
  );
}
