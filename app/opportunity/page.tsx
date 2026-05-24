import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';

const steps = [
  { title: 'Register online', description: 'Complete the multi-step distributor registration with KYC and sponsor details.' },
  { title: 'Choose your products', description: 'Select wellness, FMCG and agro categories that match your customer base.' },
  { title: 'Build your team', description: 'Invite partners, track referrals and grow with support from your mentor.' },
  { title: 'Earn commissions', description: 'Gain retail margins, team commissions and leadership bonuses.' }
];

export default function OpportunityPage() {
  return (
    <main className="space-y-20 py-16">
      <section className="section-container mx-auto space-y-6 rounded-[2.5rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-600">Opportunity</p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">How direct selling works with Agrinova Wellness</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">A modern distribution model that blends premium wellness products with rewards, training and digital business tools for every distributor.</p>
            <Link href="/register" className="inline-flex rounded-full bg-brand-600 px-6 py-4 text-sm font-semibold text-white shadow-lg">Start your journey</Link>
          </div>
          <div className="grid gap-5 rounded-[2rem] bg-brand-600/10 p-8 dark:bg-slate-900/70">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-[1.75rem] bg-white p-6 shadow-sm dark:bg-slate-950/80">
                <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-600/10 text-brand-700 text-xl font-semibold">{index + 1}</span>
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{step.title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Income model explained" subtitle="A simple, progressive commission structure for distributors at every level." />
        <div className="grid gap-6 lg:grid-cols-3">
          {['Retail bonuses', 'Team commissions', 'Leadership growth'].map((item) => (
            <div key={item} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{item}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item === 'Retail bonuses' ? 'Earn margins from every customer purchase.' : item === 'Team commissions' ? 'Get a share of sales made by your network.' : 'Unlock extra rewards as you mentor and scale.'}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-container mx-auto grid gap-12 lg:grid-cols-[0.95fr_0.9fr] lg:items-center">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
          <SectionHeading title="Distributor journey" subtitle="A clear path from registration to leadership with training, rewards and support." />
          <ul className="space-y-5 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <li>1. Complete your profile and distributor ID.</li>
            <li>2. Learn the product portfolio and launch offers.</li>
            <li>3. Engage customers with digital sales assets.</li>
            <li>4. Build team members and earn from collective growth.</li>
          </ul>
        </div>
        <div className="rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-gold/20 p-10 shadow-soft dark:from-slate-900 dark:to-slate-950">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Rewards and incentives</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Annual incentives, trip rewards, rank bonuses and product credits motivate every distributor to keep moving forward.</p>
          <div className="mt-7 grid gap-4">
            {['Rank achievement bonuses', 'Monthly sales awards', 'Annual recognition trips'].map((item) => (
              <div key={item} className="rounded-[1.5rem] bg-white p-5 text-sm text-slate-700 shadow-sm dark:bg-slate-950/80 dark:text-slate-200">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Training, support and success stories" subtitle="Learn from mentors, grow with software tools, and strengthen your business fundamentals." />
        <div className="grid gap-6 lg:grid-cols-3">
          {['Live workshops', 'Mentor app', 'Success webinars'].map((item) => (
            <div key={item} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{item}</h3>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item === 'Live workshops' ? 'Regional training and skill-building sessions.' : item === 'Mentor app' ? 'In-app guidance, tracking and communication.' : 'Recorded sessions from top distributors.'}</p>
            </div>
          ))}
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Join process</h3>
          <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">Complete a simple registration, upload KYC, choose your starter kit, and receive your distributor ID to begin promoting products immediately.</p>
        </div>
      </section>
    </main>
  );
}
