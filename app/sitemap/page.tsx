import Link from 'next/link';

const sitemapSections = [
  { title: 'Main pages', links: [{ label: 'Home', href: '/' }, { label: 'About Us', href: '/about' }, { label: 'Opportunity', href: '/opportunity' }, { label: 'Products', href: '/products' }, { label: 'Blog', href: '/blog' }] },
  { title: 'Support', links: [{ label: 'Download App', href: '/download' }, { label: 'FAQ', href: '/faq' }, { label: 'Contact', href: '/contact' }, { label: 'Legal', href: '/legal' }] }
];

export default function SitemapPage() {
  return (
    <main className="space-y-12 py-16">
      <section className="section-container mx-auto rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.32em] text-brand-600">Sitemap</p>
          <h1 className="text-4xl font-semibold text-slate-900 dark:text-white">Visual sitemap</h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">Navigate through our site structure with direct links to every major section and support page.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sitemapSections.map((section) => (
            <div key={section.title} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-900/80">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{section.title}</h2>
              <ul className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition hover:text-brand-700 dark:hover:text-brand-300">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
