import SectionHeading from '../../components/SectionHeading';
import ProductCatalog from '../../components/ProductCatalog';

export default function ProductsPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Product catalog</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Explore our health, wellness and FMCG portfolio</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">Search, filter and view detailed product information to build your distributor offering and fulfil customer demand.</p>
          </div>
          <div className="rounded-[2rem] bg-brand-50 p-8 dark:bg-slate-900/70">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Catalog categories</h2>
            <div className="mt-6 grid gap-3 text-sm text-slate-600 dark:text-slate-300">
              <p>Health Care</p>
              <p>Personal Care</p>
              <p>Agro Care</p>
              <p>Nutrition</p>
              <p>Wellness</p>
              <p>Organic Products</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto">
        <ProductCatalog />
      </section>
    </main>
  );
}
