import Link from 'next/link';

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-6 py-20 dark:bg-slate-950">
      <section className="w-full max-w-4xl rounded-[2rem] bg-white p-10 shadow-2xl dark:bg-slate-900">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Distributor registration</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-white">Become a partner with Agrinova Wellness</h1>
          <p className="mt-4 mx-auto max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300">Complete each step to receive your distributor ID, sponsor details and KYC verification.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-6 rounded-[2rem] bg-brand-50 p-8 dark:bg-slate-800">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Registration steps</h2>
            <ol className="space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
              <li>1. Personal details</li>
              <li>2. Sponsor and distributor ID</li>
              <li>3. Address details</li>
              <li>4. KYC upload</li>
              <li>5. Mobile verification</li>
              <li>6. Terms acceptance</li>
            </ol>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <form className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Full name</span>
                  <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Name as on ID" />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Email</span>
                  <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Email address" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Sponsor code</span>
                <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="Sponsor code or distributor ID" />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Address</span>
                <input className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" placeholder="City, state, PIN" />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Upload KYC</span>
                <input type="file" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
              </label>
              <label className="inline-flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                I agree to the terms and conditions and privacy policy.
              </label>
              <button type="submit" className="w-full rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-lg">Complete registration</button>
            </form>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">Already registered? <Link href="/login" className="font-semibold text-brand-700 hover:text-brand-900">Login here</Link></p>
      </section>
    </main>
  );
}
