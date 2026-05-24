'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../lib/content';

export default function FAQAccordion() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const open = activeIndex === index;
        return (
          <button key={faq.question} type="button" onClick={() => setActiveIndex(open ? null : index)} className="group w-full rounded-[2rem] border border-slate-200 bg-white/90 px-6 py-5 text-left shadow-soft transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-900/80">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-base font-semibold text-slate-900 dark:text-white">{faq.question}</p>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{faq.answer.slice(0, 90)}...</p>
              </div>
              <ChevronDown className={`h-6 w-6 text-brand-600 transition ${open ? 'rotate-180' : ''}`} />
            </div>
            {open ? <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400">{faq.answer}</p> : null}
          </button>
        );
      })}
    </div>
  );
}
