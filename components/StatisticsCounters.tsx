'use client';

import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Distributors onboarded', value: 1850 },
  { label: 'Products launched', value: 72 },
  { label: 'Regions served', value: 28 },
  { label: 'Partner brands', value: 14 }
];

function AnimatedNumber({ value }: { value: number }) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let start = 0;
    const duration = 1200;
    const stepTime = Math.max(Math.floor(duration / value), 10);
    const interval = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= value) clearInterval(interval);
    }, stepTime);
    return () => clearInterval(interval);
  }, [value]);

  return <span className="text-4xl font-semibold text-brand-700 dark:text-brand-300">{count}+</span>;
}

export default function StatisticsCounters() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-[2rem] border border-slate-200 bg-white/90 px-6 py-8 text-center shadow-soft dark:border-slate-700 dark:bg-slate-900/85">
          <AnimatedNumber value={stat.value} />
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
