import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export default function ContactPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <SectionHeading title="Get in touch with Agrinova wellness" subtitle="Our corporate support team is ready to help distributors, customers and partners." />
        <div className="grid gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-6 rounded-[2rem] bg-brand-50 p-8 dark:bg-slate-900/80">
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-brand-700">Office address</p>
              <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-slate-300">Office 402, Emerald Business Park, MG Road, Bangalore, Karnataka, India</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-brand-700">Support timings</p>
              <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-slate-300">Monday - Saturday, 9:00 AM to 7:00 PM IST</p>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.32em] text-brand-700">Contact</p>
              <p className="mt-4 text-sm leading-7 text-slate-700 dark:text-slate-300">Email: support@agrinovawellness.com</p>
              <p className="mt-1 text-sm leading-7 text-slate-700 dark:text-slate-300">Phone: +91 98765 43210</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-slate-700 dark:text-slate-300">
              <Link href="#" className="rounded-full bg-white px-4 py-3 shadow-sm">Facebook</Link>
              <Link href="#" className="rounded-full bg-white px-4 py-3 shadow-sm">Instagram</Link>
              <Link href="#" className="rounded-full bg-white px-4 py-3 shadow-sm">LinkedIn</Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <form className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Name</span>
                  <input type="text" placeholder="Your full name" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Email</span>
                  <input type="email" placeholder="name@example.com" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Message</span>
                <textarea rows={6} placeholder="Tell us about your enquiry" className="mt-2 w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
              </label>
              <button type="submit" className="rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-lg">Send message</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
