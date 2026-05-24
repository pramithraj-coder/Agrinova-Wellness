import Link from 'next/link';
import { footerLinks } from '../lib/siteData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 py-16 text-slate-700 shadow-soft dark:bg-slate-950/90 dark:border-slate-800 dark:text-slate-300">
      <div className="section-container mx-auto grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-brand-800 dark:text-brand-300">Agrinova Wellness</h2>
          <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">Empowering sustainable health, direct selling progress and premium FMCG products for Indian distributors and modern consumers.</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Contact</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">support@agrinovawellness.com</p>
          <p className="text-sm text-slate-600 dark:text-slate-400">+91 98765 43210</p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            {footerLinks.quick.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-brand-700 dark:hover:text-brand-300">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Product Categories</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            {footerLinks.categories.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-brand-700 dark:hover:text-brand-300">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-white">Legal</h3>
          <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            {footerLinks.legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-brand-700 dark:hover:text-brand-300">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="section-container mx-auto mt-12 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p>© 2026 Agrinova Wellness. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
