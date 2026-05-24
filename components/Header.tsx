'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { mainNavigation } from '../lib/siteData';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/80 backdrop-blur-xl shadow-sm dark:bg-slate-950/80 dark:border-slate-700/50">
      <div className="section-container mx-auto flex min-h-[72px] items-center justify-between gap-4 py-4">
        <Link href="/" className="flex items-center gap-3 text-brand-700 dark:text-brand-200">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-3xl bg-brand-600/10 text-2xl font-semibold shadow-soft">A</span>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] font-semibold">Agrinova Wellness</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Wellness | Direct Selling | FMCG</p>
          </div>
        </Link>

        <nav className="hidden items-center justify-center gap-8 lg:flex">
          {mainNavigation.slice(0, 8).map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-300">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-500 hover:text-brand-700 dark:border-slate-700 dark:text-slate-100 dark:hover:text-brand-300">
            Login
          </Link>
          <Link href="/register" className="rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/20">
            Register
          </Link>
        </div>

        <button type="button" className="inline-flex items-center rounded-full border border-slate-200 bg-white p-2 text-slate-800 shadow-sm transition hover:border-brand-500 hover:text-brand-700 lg:hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white/95 px-6 py-6 shadow-xl backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95 lg:hidden">
          <div className="grid gap-4">
            {mainNavigation.slice(0, 8).map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-base font-medium text-slate-700 transition hover:text-brand-700 dark:text-slate-200 dark:hover:text-brand-300">
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <Link href="/login" onClick={() => setOpen(false)} className="rounded-full border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-100">
                Login
              </Link>
              <Link href="/register" onClick={() => setOpen(false)} className="rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-4 py-2 text-center text-sm font-semibold text-white">
                Register
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
