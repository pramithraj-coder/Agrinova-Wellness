'use client';

import Link from 'next/link';
import { ArrowRight, Phone, ShoppingBag } from 'lucide-react';

export default function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-4 border-t border-slate-200 bg-white/95 px-5 py-4 shadow-xl backdrop-blur-xl lg:hidden dark:border-slate-800 dark:bg-slate-950/95">
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-600 text-white shadow-lg">
          <ShoppingBag size={24} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-white">Ready to start?</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Distributor onboarding made easy</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link href="/register" className="rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-4 py-3 text-xs font-semibold text-white shadow-lg">
          Register
        </Link>
        <a href="tel:+919876543210" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg dark:bg-slate-100 dark:text-slate-900" aria-label="Call support">
          <Phone size={20} />
        </a>
      </div>
    </div>
  );
}
