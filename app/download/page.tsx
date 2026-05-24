import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export default function DownloadPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Mobile app</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Download the Agrinova distributor app</h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">Stay connected with orders, team insights, income snapshots and product launches from your phone.</p>
          <div className="flex flex-wrap gap-4">
            <Link href="#" className="rounded-full bg-slate-900 px-6 py-4 text-sm font-semibold text-white shadow-lg">Download for Android</Link>
            <Link href="#" className="rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-semibold text-slate-900 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white">Download for iOS</Link>
          </div>
        </div>
        <div className="rounded-[2.5rem] bg-brand-50 p-8 shadow-soft dark:bg-slate-900/80">
          <div className="rounded-[2rem] bg-white p-6 shadow-xl dark:bg-slate-950/85">
            <div className="h-96 rounded-[2rem] bg-slate-100 p-6 dark:bg-slate-900">
              <div className="flex h-full flex-col justify-between">
                <div className="space-y-5">
                  <div className="h-14 w-28 rounded-3xl bg-gradient-to-r from-brand-600 via-emerald-500 to-gold" />
                  <div className="space-y-3">
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">Live order tracking</p>
                    <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">Monitor orders, inventory and delivery status in one mobile dashboard.</p>
                  </div>
                </div>
                <div className="grid gap-4">
                  {['Sales goals', 'Team updates', 'Campaign reminders'].map((feature) => (
                    <div key={feature} className="rounded-[1.5rem] bg-white p-4 text-sm text-slate-700 shadow-sm dark:bg-slate-950/80 dark:text-slate-200">{feature}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="App features for distributor success" subtitle="Everything you need to grow, support customers, and manage your direct selling business." />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {['Quick product ordering', 'Income dashboard', 'Team management', 'Training resources', 'Campaign notifications', 'Secure wallet'].map((feature) => (
            <div key={feature} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{feature}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{feature} keeps your network active, informed and earning with every interaction.</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-container mx-auto rounded-[2rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Scan the QR code to install instantly</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Use the scanner to access the mobile app download page and start your wellness business on the go.</p>
          </div>
          <div className="mx-auto rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
            <div className="mx-auto h-56 w-56 rounded-[2rem] bg-gradient-to-br from-brand-600 via-emerald-500 to-gold" />
          </div>
        </div>
      </section>
    </main>
  );
}
