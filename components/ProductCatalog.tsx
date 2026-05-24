'use client';

import { useMemo, useState } from 'react';
import { products, type Product } from '../lib/content';
import { Search, Heart, X, Filter } from 'lucide-react';

const categories = ['All', 'Health Care', 'Personal Care', 'Agro Care', 'Nutrition', 'Wellness', 'Organic Products'];

export default function ProductCatalog() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase()) || product.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const toggleWishlist = (id: string) => {
    setWishlist((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900/90 md:grid-cols-[1.5fr_1fr]">
        <div className="flex items-center gap-3 rounded-3xl bg-brand-50/80 p-4 text-slate-900 dark:bg-slate-800/80 dark:text-slate-100">
          <Filter size={22} className="text-brand-600" />
          <div>
            <p className="text-sm font-semibold">Filter your product search</p>
            <p className="text-sm text-slate-600 dark:text-slate-400">Use category search and smart suggestions for products.</p>
          </div>
        </div>
        <div className="grid gap-3">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">Search products</span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search wellness products, nutrition, care..."
                className="w-full rounded-3xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-900 shadow-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          </label>
          <div className="grid gap-2 sm:grid-cols-2">
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${category === item ? 'bg-brand-700 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'}`}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((product) => (
          <article key={product.id} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900/85">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-slate-100">
              <img src={product.image} alt={product.name} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
              <button type="button" onClick={() => toggleWishlist(product.id)} className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-600 shadow-lg dark:bg-slate-950/90 dark:text-brand-300">
                <Heart className={`${wishlist.includes(product.id) ? 'fill-brand-600 text-brand-600' : ''}`} size={20} />
              </button>
            </div>
            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-brand-700">{product.category}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{product.name}</h3>
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-brand-700 dark:bg-green-900/20">{product.rating}★</span>
              </div>
              <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">{product.description}</p>
              <div className="flex flex-wrap gap-2">
                {product.benefits.map((benefit) => (
                  <span key={benefit} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{benefit}</span>
                ))}
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xl font-semibold text-slate-900 dark:text-white">{product.price}</span>
                <button type="button" onClick={() => setSelected(product)} className="rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-500/20">
                  View details
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-[2rem] bg-white p-8 shadow-2xl dark:bg-slate-950">
            <button type="button" onClick={() => setSelected(null)} className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-900 shadow-sm transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100">
              <X size={20} />
            </button>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
              <img src={selected.image} alt={selected.name} className="h-80 w-full rounded-[1.5rem] object-cover" />
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-brand-600">{selected.category}</p>
                  <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">{selected.name}</h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{selected.description}</p>
                </div>
                <div className="grid gap-3">
                  {selected.benefits.map((benefit) => (
                    <div key={benefit} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">{benefit}</div>
                  ))}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-3xl font-semibold text-slate-900 dark:text-white">{selected.price}</span>
                  <div className="flex flex-wrap gap-3">
                    <button className="rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white">Add to cart</button>
                    <button className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">Save for later</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
