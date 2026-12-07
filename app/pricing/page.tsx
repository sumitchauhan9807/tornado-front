'use client';
import Header from '@/src/layout/Header';
import Footer from '@/src/layout/Footer';
import { PRODUCTS_QUERY } from '@/src/graphql/products';
import { useQuery } from '@apollo/client/react';
import { useParams } from 'next/navigation';
import { PageSkeleton } from '@/src/components/Skeletons';
import DynamicZone from '@/src/components/dynamic-zone/product';

export default function Pricing() {
  //  const params = useParams();

  // const id = params.id;
  // const { data, loading, error } = useQuery(PRODUCTS_QUERY,{
  //    variables: {
  //     slug: id,
  //   },
  // });

  // if (loading) return <PageSkeleton/>;
  // if (error) return <p>Error</p>;
  // // console.log(data?.home.content[0].)
  // // console.log(data)
  // console.log(data?.products[0],"data?.products[0]")
  // // return null
  // if(data?.products.length == 0) return <h1>{id} product not found</h1>

  // if(!data?.products[0]) return <PageSkeleton/>

  return (
    <>
      <div>
        <div className="min-h-screen bg-background text-ink reveal-ready">
          <Header />
          <main>
            <section className="relative overflow-hidden">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[120%] bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,hsl(var(--accent)/0.10),transparent_60%)]" />
              <div className="container pt-14 pb-12 md:pt-20 md:pb-16">
                <div className="mx-auto max-w-4xl text-center">
                  <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">
                    <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent align-middle animate-pulse" />
                    Pricing
                  </p>
                  <h1 className="reveal mt-6 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.025em] text-ink-strong text-balance is-visible">PBX plans, wholesale routes and numbers — all on the page.</h1>
                  <p className="reveal mx-auto mt-6 max-w-2xl text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.6] text-ink-muted text-pretty is-visible">Pick your market, pick your plan tier, and see exactly what's included. Wholesale CLI rates, DID and toll-free pricing are published further down.</p>
                  <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-3 is-visible">
                    <a className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-[14.5px] font-medium text-accent-foreground shadow-[0_8px_24px_-8px_hsl(var(--accent)/0.6)] transition-all hover:bg-accent-strong hover:shadow-[0_12px_32px_-8px_hsl(var(--accent)/0.7)] active:scale-[0.98]" href="/talk-to-sales">
                      Talk to sales
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </a>
                    <a href="#features" className="inline-flex items-center gap-2 rounded-full border border-border bg-transparent px-6 py-3 text-[14.5px] font-medium text-ink transition-all hover:bg-surface-muted active:scale-[0.98]">
                      Compare features
                    </a>
                  </div>
                  <ul className="reveal mt-10 mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[12.5px] text-ink-muted is-visible">
                    <li className="inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-3.5 w-3.5 text-accent">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>Free DID on every plan</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-3.5 w-3.5 text-accent">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>STIR/SHAKEN A-attestation</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-3.5 w-3.5 text-accent">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>Plans from $15 / mo</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-3.5 w-3.5 text-accent">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>Wholesale from $0.0095 / min</span>
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check h-3.5 w-3.5 text-accent">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>Carrier-grade switching</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </main>
          <PricingCards/>
          <Footer />
        </div>
      </div>
    </>
  );
}


const PricingCards = () => {
  const pricingPlans = [
    {
      id: 1,
      name: 'Starter',
      tagline: 'Get started today',
      description: 'Perfect for trying out the platform and validating your first idea.',
      price: 0,
      buttonText: 'Start for free',
      subtext: 'Free forever. No credit card required.',
      theme: 'blue',
      features: [
        'Basic components access',
        'Limited templates',
        'Open-source usage',
      ],
    },
    {
      id: 2,
      name: 'Growth',
      tagline: 'Most popular',
      description: 'Everything you need to build and grow your product faster.',
      price: 199,
      buttonText: 'Unlock full access',
      subtext: 'One-time payment with lifetime access.',
      theme: 'purple',
      popular: true,
      features: [
        'Full components access',
        'Unlimited templates',
        'Custom animations',
        'Priority support',
        'Free lifetime updates',
      ],
    },
    {
      id: 3,
      name: 'Scale',
      tagline: 'For growing teams',
      description: 'Powerful tools for teams and agencies shipping products together.',
      price: 399,
      buttonText: 'Get team access',
      subtext: 'One-time team license with lifetime access.',
      theme: 'orange',
      features: [
        'Full components access',
        'Unlimited templates',
        'Everything in Growth',
        'Dedicated support',
        'Team collaboration',
      ],
    },
  ];

  const themes = {
    blue: {
      icon: 'bg-blue-100 text-blue-600',
      glow: 'from-blue-500 to-cyan-400',
      button: 'bg-blue-600 hover:bg-blue-700 shadow-blue-200',
      check: 'text-blue-500',
      tag: 'bg-blue-50 text-blue-700',
    },
    purple: {
      icon: 'bg-purple-100 text-purple-600',
      glow: 'from-purple-600 via-violet-500 to-pink-500',
      button: 'bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 shadow-purple-200',
      check: 'text-purple-500',
      tag: 'bg-purple-100 text-purple-700',
    },
    orange: {
      icon: 'bg-orange-100 text-orange-600',
      glow: 'from-orange-500 to-amber-400',
      button: 'bg-orange-500 hover:bg-orange-600 shadow-orange-200',
      check: 'text-orange-500',
      tag: 'bg-orange-50 text-orange-700',
    },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 px-4 py-24 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-purple-200/30 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-purple-700">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-500" />
            Simple & Transparent Pricing
          </span>

          <h2 className="mb-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Plans that grow
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">
              with your business.
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-base leading-7 text-slate-500">
            Choose the perfect plan for your needs. Get premium features,
            powerful tools, and everything you need to succeed.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">

          {pricingPlans.map((plan) => {
            const theme = themes[plan.theme];

            return (
              <div
                key={plan.id}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-2 ${
                  plan.popular
                    ? 'border-purple-300 bg-white shadow-2xl shadow-purple-200/60 lg:scale-105 lg:hover:scale-[1.07]'
                    : 'border-slate-200 bg-white/90 shadow-xl shadow-slate-200/50 hover:shadow-2xl'
                }`}
              >
                {/* Gradient top border */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.glow}`} />

                {/* Popular label */}
                {plan.popular && (
                  <div className="absolute right-5 top-6">
                    <span className="rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-200">
                      ★ Most Popular
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-7 sm:p-8">

                  {/* Plan title */}
                  <div className="mb-7">
                    <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${theme.icon}`}>
                      {plan.id === 1 && (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m9-9H3" />
                        </svg>
                      )}
                      {plan.id === 2 && (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m12 3 2.8 5.7L21 9.6l-4.5 4.4 1.1 6.3L12 17.3l-5.6 3 1.1-6.3L3 9.6l6.2-.9L12 3Z" />
                        </svg>
                      )}
                      {plan.id === 3 && (
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-9M15 6h6v6" />
                        </svg>
                      )}
                    </div>

                    <div className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${theme.tag}`}>
                      {plan.tagline}
                    </div>

                    <h3 className="mb-3 text-2xl font-bold text-slate-900">
                      {plan.name}
                    </h3>

                    <p className="min-h-[52px] text-sm leading-6 text-slate-500">
                      {plan.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-7 rounded-2xl bg-slate-50 p-5 transition-colors group-hover:bg-slate-100/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-semibold text-slate-500">$</span>
                      <span className="text-5xl font-extrabold tracking-tight text-slate-900">
                        {plan.price}
                      </span>
                      {plan.price > 0 && (
                        <span className="ml-1 text-xs font-medium text-slate-400">
                          USD
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-xs font-medium text-slate-500">
                      {plan.price === 0 ? 'No payment required' : 'One-time payment · Lifetime access'}
                    </p>
                  </div>

                  {/* CTA */}
                  <button style={{color:"purple"}} className={`mb-3 w-full rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] ${theme.button}`}>
                    {plan.buttonText}
                    <span className="ml-2">→</span>
                  </button>

                  <p className="mb-7 text-center text-xs text-slate-400">
                    {plan.subtext}
                  </p>

                  {/* Divider */}
                  <div className="mb-6 h-px bg-slate-200" />

                  {/* Features */}
                  <div className="mb-4">
                    <p className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-400">
                      What's included
                    </p>

                    <ul className="space-y-4">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${theme.tag}`}>
                            <svg className={`h-3 w-3 ${theme.check}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
                            </svg>
                          </span>
                          <span className="text-sm leading-5 text-slate-600">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Bottom decorative glow */}
                <div className={`h-1 w-0 bg-gradient-to-r ${theme.glow} transition-all duration-500 group-hover:w-full`} />
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-14 text-center">
          <p className="text-sm text-slate-500">
            Need a custom solution?
            <a href="/talk-to-sales" className="ml-1 font-semibold text-purple-600 transition hover:text-purple-800">
              Talk to our sales team →
            </a>
          </p>
        </div>

      </div>
    </section>
  );
};
