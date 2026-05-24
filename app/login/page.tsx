import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-brand-600 to-slate-900 px-6 py-20">
      <div className="w-full max-w-md rounded-[2rem] bg-white/95 p-10 shadow-2xl dark:bg-slate-950/95">
        <div className="mb-8 space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Distributor login</p>
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-white">Sign in and manage your network</h1>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">Use your email or mobile number with OTP option for quick access.</p>
        </div>
        <form className="space-y-6">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Email or mobile</span>
            <input type="text" placeholder="Email or mobile number" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
          <label className="block">
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">Password</span>
            <input type="password" placeholder="Enter your password" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white" />
          </label>
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
            <label className="inline-flex items-center gap-2">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
              Remember me
            </label>
            <Link href="#" className="font-semibold text-brand-700 hover:text-brand-900">Forgot password?</Link>
          </div>
          <button type="submit" className="w-full rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-6 py-4 text-sm font-semibold text-white shadow-lg">Login now</button>
        </form>
        <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <p className="font-semibold">Need quick access?</p>
          <p className="mt-3">Select OTP login to receive a secure verification code on your phone.</p>
        </div>
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">New to Agrinova? <Link href="/register" className="font-semibold text-brand-700 hover:text-brand-900">Create account</Link></p>
      </div>
    </main>
  );
}
