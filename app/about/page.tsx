import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

export default function AboutPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">About Agrinova</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">A legacy built for wellness, entrepreneurship and Indian markets.</h1>
          <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">Agrinova Wellness is a corporate direct selling platform delivering premium personal care, health, agro and nutrition products backed by an ethical income model, modern digital tools and trusted distribution training.</p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link href="/register" className="rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-lg">Join the opportunity</Link>
            <Link href="/products" className="rounded-full border border-slate-300 px-6 py-4 text-sm font-semibold text-slate-900 transition hover:border-brand-500 dark:border-slate-700 dark:text-slate-100">View catalog</Link>
          </div>
        </div>
        <div className="rounded-[2.5rem] bg-gradient-to-br from-brand-50 via-white to-gold/20 p-8 shadow-soft dark:from-slate-900 dark:to-slate-950">
          <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white/90 p-8 shadow-xl dark:border-slate-700 dark:bg-slate-950/90">
            <p className="text-sm uppercase tracking-[0.32em] text-brand-700">Our journey</p>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">From trusted wellness sourcing to national distributor empowerment.</h2>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">We combine product excellence, FMCG efficiency and direct selling guidance so every distributor earns with confidence.</p>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Mission, vision and founder message" subtitle="A modern corporate vision for wellness, community and business ownership." />
        <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] xl:grid-cols-[0.9fr_0.9fr]">
          <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Mission</h3>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">Enable millions of Indian households to access premium wellness goods while creating sustainable careers for distributors through ethical marketing and digital empowerment.</p>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Vision</h3>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">Be the leading direct selling platform for FMCG wellness that inspires health, financial freedom and community success across India.</p>
          </div>
          <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <p className="text-sm uppercase tracking-[0.28em] text-brand-700">Founder’s Message</p>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">"Our growth is rooted in trust, transparency and long-term partnerships."</h3>
            <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">Agrinova was founded to bring wellness products that Indian families can trust. Our distributor-first culture means every partner receives mentoring, rewards, and a path to build generational wealth.</p>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Our core values" subtitle="The principles that drive every product, partnership and policy." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {['Integrity', 'Quality', 'Support', 'Sustainability'].map((value) => (
            <div key={value} className="rounded-[2rem] bg-white p-6 text-center shadow-soft dark:bg-slate-950/80">
              <p className="text-3xl font-bold text-brand-700">{value.charAt(0)}</p>
              <h4 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">{value}</h4>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{value === 'Integrity' ? 'Transparent business and honest product claims.' : value === 'Quality' ? 'Premium formulations and manufacturing standards.' : value === 'Support' ? 'Training, mentoring and customer care.' : 'Eco-friendly sourcing and packaging.'}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Achievements and certifications" subtitle="Corporate recognition, product standards and quality credentials." />
        <div className="grid gap-6 xl:grid-cols-3">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Industry Awards</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Multiple distributor excellence awards for leadership and retail growth.</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Certifications</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">FSSAI registered, GMP compliant manufacturing, and quality assurance audits.</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Corporate offices</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Headquartered in Bangalore with PAN India distribution and support centers.</p>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Team and growth journey" subtitle="Meet the leadership and see how the company evolved." />
        <div className="grid gap-6 lg:grid-cols-3">
          {['Founder & CEO', 'Operations Head', 'Training Director'].map((role, index) => (
            <div key={role} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-600/10 text-brand-700">{index + 1}</div>
                <div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{role}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Experienced leadership driving distributor success.</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-[2rem] bg-brand-50 p-8 dark:bg-slate-900/80">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Corporate office</h3>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">Office 402, Emerald Business Park, MG Road, Bangalore, Karnataka, India.</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Email: contact@agrinovawellness.com | Phone: +91 98765 43210</p>
        </div>
      </section>
    </main>
  );
}
