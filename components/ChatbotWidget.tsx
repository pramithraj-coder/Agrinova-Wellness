'use client';

import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-4 lg:bottom-8 lg:right-8">
      {open ? (
        <div className="w-[320px] rounded-[2rem] border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-950/95">
          <div className="flex items-center justify-between rounded-t-[2rem] bg-brand-600 px-5 py-4 text-white">
            <div>
              <p className="text-sm font-semibold">AI Chat Assistant</p>
              <p className="text-xs text-brand-100/90">Placeholder for chatbot UI</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25">
              <X size={16} />
            </button>
          </div>
          <div className="space-y-4 p-5 text-sm text-slate-700 dark:text-slate-200">
            <p className="rounded-3xl bg-slate-100 p-4 dark:bg-slate-900">Hello! I am Agrinova Support Assistant. Ask about products, distributor onboarding, or income model.</p>
            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-3 text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
              <p>AI chatbot placeholder.</p>
              <p className="mt-2">Coming soon: conversational support, product guidance, and distributor FAQs.</p>
            </div>
          </div>
        </div>
      ) : null}
      <button type="button" onClick={() => setOpen((current) => !current)} className="inline-flex items-center gap-3 rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-600/20 transition hover:bg-brand-700">
        <MessageSquare size={18} />
        {open ? 'Close Chat' : 'Chat with support'}
      </button>
    </div>
  );
}
