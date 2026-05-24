import Link from 'next/link';
import SectionHeading from '../components/SectionHeading';
import { heroHighlights, productCategories } from '../lib/siteData';
import { products, blogPosts } from '../lib/content';
import StatisticsCounters from '../components/StatisticsCounters';

export default function HomePage() {
  return (
    <main className="space-y-24 py-10 lg:py-16">
      <section className="section-container mx-auto grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="max-w-xl rounded-[2rem] border border-brand-100/80 bg-white/90 p-6 shadow-soft dark:border-brand-900/40 dark:bg-slate-950/80">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-700 dark:text-brand-300">Premium network marketing</p>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">Trusted by distributors, entrepreneurs and wellness seekers across India.</p>
          </div>

          <div className="space-y-6">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl">Build Your Future With Wellness & Direct Selling</h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">Join Agrinova Wellness to access premium FMCG, organic health products and a high-growth business structure built for sustainable distributor income.</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link href="/register" className="rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-brand-500/20">
                Become Distributor
              </Link>
              <Link href="/products" className="rounded-full border border-slate-300 bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition hover:border-brand-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100">
                Explore Products
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {heroHighlights.map((item) => (
              <div key={item} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 px-5 py-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-emerald-500 to-gold p-8 text-white shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.24),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.08),transparent_30%)]" />
          <div className="relative grid gap-5">
            <div className="rounded-[2rem] bg-white/10 p-5">
              <p className="text-sm uppercase tracking-[0.32em] text-white/80">Distributor Growth</p>
              <h2 className="mt-3 text-3xl font-semibold">Fast onboarding support with field trainings</h2>
            </div>
            <div className="rounded-[2rem] bg-white/10 p-5">
              <h3 className="text-xl font-semibold">Exclusive partner advantages</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/90">
                <li>Dedicated regional mentorship</li>
                <li>Mobile sales toolkit and onboarding kits</li>
                <li>Leadership incentives and milestone bonuses</li>
              </ul>
            </div>
            <div className="rounded-[2rem] bg-white/10 p-5">
              <p className="text-sm uppercase tracking-[0.32em] text-white/80">Growth snapshot</p>
              <p className="mt-3 text-lg font-semibold">Building a wellness legacy with trusted FMCG products, ethical commissions, and modern distribution.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-12">
        <SectionHeading title="Featured products for modern wellness" subtitle="Explore curated products designed for Indian families, entrepreneurs and direct selling partners." />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-950/80">
              <img src={product.image} alt={product.name} className="h-56 w-full rounded-[1.5rem] object-cover" />
              <div className="mt-5 space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">{product.category}</p>
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{product.name}</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{product.description}</p>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xl font-semibold text-slate-900 dark:text-white">{product.price}</span>
                  <Link href="/products" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">Shop now</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-container mx-auto grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <SectionHeading title="Business opportunity with strong income potential" subtitle="Create your own legacy with a distributor model tailored for Indian wellness markets." />
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
              <p className="text-sm text-brand-700">Customer earnings</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">Retail margins & repeat sales</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">High-quality wellness products encourage repeat purchases and customer loyalty.</p>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
              <p className="text-sm text-brand-700">Team growth</p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">Commissions for every level</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">Earn business bonuses as your team succeeds and uplifts their communities.</p>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] bg-gradient-to-br from-brand-50 via-white to-gold/20 p-8 shadow-soft dark:from-slate-900 dark:to-slate-950">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Why choose Agrinova?</h3>
          <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <li>Modern wellness brands with Indian flavor and safe ingredients.</li>
            <li>App-enabled distribution, community support and digital partner kits.</li>
            <li>Transparent reward structure with matching, retail and leadership bonuses.</li>
            <li>Compliance-focused policies, training and fast customer delivery.</li>
          </ul>
        </div>
      </section>

      <section className="section-container mx-auto space-y-10">
        <SectionHeading title="Trusted by our distributor community" subtitle="Real success stories and income momentum from our premium network." />
        <div className="grid gap-6 lg:grid-cols-3">
          {['Leadership incentives', 'Mentor-led training', 'Ethical product portfolio'].map((item) => (
            <div key={item} className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-soft dark:border-slate-700 dark:bg-slate-950/80">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-700">{item}</p>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{item === 'Leadership incentives' ? 'Earn stronger bonuses as you promote leaders and help teams grow.' : item === 'Mentor-led training' ? 'Learn from experienced guides with digital tools and business blueprints.' : 'Offer premium products that customers love and keep coming back for more.'}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-container mx-auto space-y-10">
        <SectionHeading title="Our impact in numbers" subtitle="See the scale, trust and reach behind our direct selling platform." />
        <StatisticsCounters />
      </section>

      <section className="section-container mx-auto space-y-8 rounded-[2rem] bg-brand-600/10 p-8 shadow-soft dark:bg-slate-900/80">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-slate-900 dark:text-white">Download the app and manage your business from anywhere</h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-700 dark:text-slate-300">Track orders, team performance, income reports and customer follow-up in one modern mobile experience.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link href="/download" className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800">Get on Android</Link>
              <Link href="/download" className="rounded-full border border-slate-900 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-brand-500 dark:border-slate-200 dark:bg-slate-950 dark:text-white">Get on iOS</Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/80 bg-white/90 p-8 shadow-xl dark:border-slate-700 dark:bg-slate-950/95">
            <div className="grid gap-4">
              <div className="rounded-[1.5rem] bg-slate-50 p-6 dark:bg-slate-900/70">
                <p className="text-sm uppercase tracking-[0.24em] text-brand-700">Mobile-first experience</p>
                <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-300">A responsive app UI built for distributor productivity and customer service.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.5rem] bg-brand-600/10 p-4 text-sm text-slate-900 dark:bg-slate-800/80 dark:text-white">Live order updates</div>
                <div className="rounded-[1.5rem] bg-brand-600/10 p-4 text-sm text-slate-900 dark:bg-slate-800/80 dark:text-white">Sales pipeline dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-container mx-auto space-y-8">
        <SectionHeading title="Latest insights from our blog" subtitle="Articles on direct selling, wellness, leadership and financial freedom." />
        <div className="grid gap-6 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-950/85">
              <img src={post.image} alt={post.title} className="h-52 w-full rounded-[1.5rem] object-cover" />
              <div className="mt-5 space-y-3">
                <p className="text-sm uppercase tracking-[0.24em] text-brand-600">{post.category}</p>
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">{post.title}</h3>
                <p className="text-sm leading-7 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
                <p className="text-sm font-semibold text-brand-700">{post.readingTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-container mx-auto rounded-[2rem] border border-slate-200 bg-white/90 p-10 shadow-soft dark:border-slate-700 dark:bg-slate-950/85">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-700">Newsletter</p>
            <h2 className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">Stay updated with distributor news and product releases</h2>
          </div>
          <form className="grid gap-4 sm:grid-cols-[1.7fr_1fr]">
            <input type="email" placeholder="Enter your email" className="w-full rounded-full border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-900 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" />
            <button type="submit" className="rounded-full bg-gradient-to-r from-brand-600 via-emerald-500 to-gold px-6 py-4 text-sm font-semibold text-white shadow-xl">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
