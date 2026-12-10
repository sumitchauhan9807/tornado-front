'use client';
import Header from '@/src/layout/Header';
import Footer from '@/src/layout/Footer';
import { PRICING_QUERY } from '@/src/graphql/pricing';
import { useQuery } from '@apollo/client/react';
import { useParams } from 'next/navigation';
import { PageSkeleton } from '@/src/components/Skeletons';
import DynamicZone from '@/src/components/dynamic-zone/product';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import PBXPlans from './components/PBXPlans';
import Hero from './components/Hero';
import CTA1 from './components/CTA1';
import CTA2 from './components/CTA2';
import FeatureComparison from './components/FeatureComparison';
import CLIRoutes from './components/CLIRoutes';





export default function Pricing() {
  //  const params = useParams();

  // const id = params.id;
  const { data, loading, error } = useQuery(PRICING_QUERY);

  if (loading) return <PageSkeleton />;
  if (error) return <p>Error</p>;
  // console.log(data?.home.content[0].)
  console.log(data.test, 'pricing page data');
  // console.log(data?.products[0],"data?.products[0]")
  // // return null
  if (!data?.test) return <h1>error</h1>;

  if (!data?.test) return <PageSkeleton />;

  const pbxPlans = data?.test.pbxPlans;
  const hero = data?.test.hero;
  const cta = data?.test.cta;
  const cta2 = data?.test.cta1;
  const cta3 = data?.test.cta2;
  const featureComparison = data?.test.featureComparison;
  const cliRoutes = data?.test.cliRoutes;
  const content = data?.test.content;





  return (
    <>
      <div>
        <div className="min-h-screen bg-background text-ink reveal-ready">
          <Header />
          <main>
            <Hero data={hero}/>
            <CTA1 data={cta}/>

            <PBXPlans data={pbxPlans} />
            <CTA2 data={cta2}/>
            <FeatureComparison data={featureComparison}/>
            <CLIRoutes data={cliRoutes}/>
            <CTA2 data={cta3}/>
            <DynamicZone data={content}/>
          </main>
          {/* <DestinationTable />
          <PricingCards /> */}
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
      features: ['Basic components access', 'Limited templates', 'Open-source usage'],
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
      features: ['Full components access', 'Unlimited templates', 'Custom animations', 'Priority support', 'Free lifetime updates'],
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
      features: ['Full components access', 'Unlimited templates', 'Everything in Growth', 'Dedicated support', 'Team collaboration'],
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
            <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 bg-clip-text text-transparent">with your business.</span>
          </h2>

          <p className="mx-auto max-w-xl text-base leading-7 text-slate-500">Choose the perfect plan for your needs. Get premium features, powerful tools, and everything you need to succeed.</p>
        </div>

        {/* Pricing cards */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {pricingPlans.map((plan) => {
            const theme = themes[plan.theme];

            return (
              <div key={plan.id} className={`group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-2 ${plan.popular ? 'border-purple-300 bg-white shadow-2xl shadow-purple-200/60 lg:scale-105 lg:hover:scale-[1.07]' : 'border-slate-200 bg-white/90 shadow-xl shadow-slate-200/50 hover:shadow-2xl'}`}>
                {/* Gradient top border */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${theme.glow}`} />

                {/* Popular label */}
                {plan.popular && (
                  <div className="absolute right-5 top-6">
                    <span className="rounded-full bg-gradient-to-r from-purple-600 to-pink-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-purple-200">★ Most Popular</span>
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

                    <div className={`mb-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${theme.tag}`}>{plan.tagline}</div>

                    <h3 className="mb-3 text-2xl font-bold text-slate-900">{plan.name}</h3>

                    <p className="min-h-[52px] text-sm leading-6 text-slate-500">{plan.description}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-7 rounded-2xl bg-slate-50 p-5 transition-colors group-hover:bg-slate-100/80">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-semibold text-slate-500">$</span>
                      <span className="text-5xl font-extrabold tracking-tight text-slate-900">{plan.price}</span>
                      {plan.price > 0 && <span className="ml-1 text-xs font-medium text-slate-400">USD</span>}
                    </div>

                    <p className="mt-2 text-xs font-medium text-slate-500">{plan.price === 0 ? 'No payment required' : 'One-time payment · Lifetime access'}</p>
                  </div>

                  {/* CTA */}
                  <button style={{ color: 'purple' }} className={`mb-3 w-full rounded-xl px-5 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] ${theme.button}`}>
                    {plan.buttonText}
                    <span className="ml-2">→</span>
                  </button>

                  <p className="mb-7 text-center text-xs text-slate-400">{plan.subtext}</p>

                  {/* Divider */}
                  <div className="mb-6 h-px bg-slate-200" />

                  {/* Features */}
                  <div className="mb-4">
                    <p className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-400">What's included</p>

                    <ul className="space-y-4">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${theme.tag}`}>
                            <svg className={`h-3 w-3 ${theme.check}`} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m5 12 4 4L19 6" />
                            </svg>
                          </span>
                          <span className="text-sm leading-5 text-slate-600">{feature}</span>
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

const destinations = [
  {
    destination: 'Afghanistan',
    price: '0.2700',
    homePrice: '-',
    smsPrice: '0.0700',
    faxPrice: '0.3310',
    flatRate: false,
  },
  {
    destination: 'Afghanistan Mobile',
    price: '0.2700',
    homePrice: '-',
    smsPrice: '0.2700',
    faxPrice: '0.3310',
    flatRate: false,
  },
  {
    destination: 'Albania',
    price: '0.1900',
    homePrice: '0.1200',
    smsPrice: '0.0500',
    faxPrice: '0.2000',
    flatRate: true,
  },
  {
    destination: 'Algeria',
    price: '0.2200',
    homePrice: '-',
    smsPrice: '0.0800',
    faxPrice: '0.2500',
    flatRate: false,
  },
];

function DestinationTable() {
  const [search, setSearch] = useState('afg');

  const filteredData = useMemo(() => {
    return destinations.filter((item) => item.destination.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const columns = [
    { label: 'Price', subtitle: '€ / min' },
    { label: 'Home price', subtitle: '€ / min' },
    { label: 'SMS price', subtitle: '€ / SMS' },
    { label: 'Fax price', subtitle: '€ / min' },
  ];

  return (
    <div className="container w-full overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
      {/* Search */}
      <div className="flex items-center px-4 py-3">
        <div className="flex w-full max-w-sm items-center border-b border-gray-400 transition-colors focus-within:border-blue-600">
          <Search className="h-5 w-5 shrink-0 text-gray-600" />

          <input type="text" placeholder="Search ..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full border-0 bg-transparent px-3 py-2 text-sm text-gray-800 outline-none placeholder:text-gray-400" />

          {search && (
            <button onClick={() => setSearch('')} className="shrink-0 text-gray-500 hover:text-gray-800" aria-label="Clear search">
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[750px] border-collapse text-sm">
          <thead>
            <tr className="border-y border-gray-200 bg-white text-gray-800">
              <th className="px-4 py-3 text-left font-medium">Destination</th>

              {columns.map((column) => (
                <th key={column.label} className="px-4 py-3 text-center font-medium whitespace-nowrap">
                  <div className="flex flex-col">
                    <span>{column.label}</span>
                    <span className="text-xs italic text-gray-500">{column.subtitle}</span>
                  </div>
                </th>
              ))}

              <th className="px-4 py-3 text-center font-medium whitespace-nowrap">Flat rate</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.destination} className="border-b border-gray-200 last:border-b-0 hover:bg-gray-50">
                  <td className="px-4 py-3 text-left text-gray-800">{item.destination}</td>

                  <td className="px-4 py-3 text-center tabular-nums">{item.price}</td>

                  <td className="px-4 py-3 text-center tabular-nums">{item.homePrice}</td>

                  <td className="px-4 py-3 text-center tabular-nums">{item.smsPrice}</td>

                  <td className="px-4 py-3 text-center tabular-nums">{item.faxPrice}</td>

                  <td className="px-4 py-3 text-center">
                    <span className={`text-xl ${item.flatRate ? 'text-green-600' : 'text-red-500'}`}>{item.flatRate ? '✔' : '✘'}</span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-gray-500">
                  No matching records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
