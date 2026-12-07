'use client';
import Header from '@/src/layout/Header';
import Footer from '@/src/layout/Footer';
import { FEATURES_QUERY } from '@/src/graphql/features';
import { useQuery } from '@apollo/client/react';
import { useParams } from 'next/navigation';
import { PageSkeleton } from '@/src/components/Skeletons';

export default function Features() {
  const params = useParams();

  // const id = params.id;
  // const { data, loading, error } = useQuery(FEATURES_QUERY,{
  //    variables: {
  //     slug: id,
  //   },
  // });

  // if (loading) return <PageSkeleton/>;
  // if (error) return <p>Error</p>;
  // // console.log(data?.home.content[0].)
  // // console.log(data)
  // // console.log(data?.features[0],"data?.features[0]")
  // // return null
  // if(data?.features.length == 0) return <h1>{id} feature not found</h1>

  // if(!data?.features[0]) return <PageSkeleton/>

  return (
    <>
      <div>
        <div className="min-h-screen bg-background text-ink reveal-ready">
          <Header />
          <main>
            <BlogHeader />
            <BlogList/>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}

const BlogHeader = () => {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[120%] bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,hsl(var(--accent)/0.10),transparent_60%)]" />
      <div className="container pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent align-middle animate-pulse" />
            Blog
          </p>
          <h1 className="reveal mt-6 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.025em] text-ink-strong text-balance is-visible">Field notes from the NOC and the BD desk.</h1>
          <p className="reveal mx-auto mt-6 max-w-2xl text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.6] text-ink-muted text-pretty is-visible">No thought leadership. 112 articles on what we learned the hard way and decided to write down.</p>
        </div>
      </div>
    </section>
  );
};

const BlogList = () => {
  return (
    <section className="container-prose pb-24">
      <div className="reveal mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between is-visible">
        <div className="flex flex-wrap gap-2">
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-ink-strong bg-ink-strong text-white">All</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">3CX</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">AI</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Alternatives</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Call Monitoring</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Call Routing</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">CCaaS, CPaaS</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Cloud Voice</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Contact Center</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">IVR</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Numbers</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">Omnichannel</button>
          <button className="rounded-full border px-3 py-1.5 text-xs font-semibold transition border-border bg-surface text-ink-muted hover:text-ink-strong">SIP &amp; VoIP</button>
        </div>
        <input type="search" placeholder="Search articles…" className="w-full rounded-md border border-border bg-surface px-4 py-2 text-sm text-ink-strong placeholder:text-ink-subtle focus:border-ink-strong focus:outline-none md:w-72" defaultValue />
      </div>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-receptionist-high-call-volumes-multiple-lines">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="https://www.thetelephony.co/__l5e/assets-v1/0a251e1a-19a2-4e68-a7d4-9372a17663e8/ai-receptionist-high-call-volumes-multiple-lines.png" alt="Can AI Receptionists Handle High Call Volumes Across Multiple Lines? AI receptionist routing multiple calls" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Oct 2026</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Can AI Receptionists Handle High Call Volumes Across Multiple Lines?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Can AI receptionists handle high call volumes across multiple lines? Learn how they take many calls at once, route them and transfer them easily.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/pirg-stir-shaken-42-percent-2026">
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">STIR/SHAKEN</span>
              <span>Oct 2026</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Only 42% of US phone companies fully sign calls with STIR/SHAKEN: what the new PIRG report means for your traffic</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">PIRG's Ringing in Our Fears 2026 finds 42% of 11,467 Robocall Mitigation Database filers have complete STIR/SHAKEN, down from 44%. What it means for resellers, carriers and businesses.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/fake-itg-traceback-request-emails">
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Wholesale/carrier voice</span>
              <span>Oct 2026</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Anatomy of a fake ITG traceback request: the red flags, and how to answer the real ones</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Phishing emails posing as the Industry Traceback Group are hitting voice providers listed in the RMD. See an annotated fake, how to verify, and what to do if you clicked.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/pennsylvania-act-47-telemarketing-law-2026">
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">CCaaS, CPaaS</span>
              <span>Oct 2026</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Pennsylvania's new telemarketing law is live: AI-voice robocalls need written consent, calls stop at 7 p.m.</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Pennsylvania Act 47 of 2026 took effect 19 Oct 2026: written consent for AI-voice and prerecorded robocalls, a 9 a.m. to 7 p.m. calling window, and texts and business lines now covered.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-powered-ivr-solution">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/78d9152c-72fe-41d2-9a07-ff035c73b274/ai-powered-ivr-solution.png" alt="AI-Powered IVR robot answering customer calls" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">IVR</span>
              <span>Oct 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">AI-Powered IVR Solution: How It Works, Benefits, and Use Cases</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">With AI-powered IVR, there is no "Press 1" and no long menu, just a direct call and conversation. See how it works, and what its benefits and features are</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/fcc-international-section-214-rewrite-oct-29">
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Wholesale/carrier voice</span>
              <span>Oct 2026</span>
              <span>· 4 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">FCC tees up a major rewrite of international Section 214 rules for the Oct 29 meeting</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">The FCC votes 29 Oct 2026 on a draft overhaul of international Section 214 rules: 5% ownership disclosure, cybersecurity certifications and 30-day change reporting.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/fcc-political-ai-robocall-waiver-cellphones">
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">CCaaS, CPaaS</span>
              <span>Oct 2026</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">FCC weighs a waiver for political AI robocalls to cellphones before the midterms</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">The FCC is weighing a Club for Growth request to let political callers use AI or prerecorded voices on cellphones without prior consent. Reply comments due 19 Oct 2026.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-choose-business-voip-provider">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/cbb557d9-f764-4a50-a5dc-b46102e7946d/how-to-choose-business-voip-provider.png" alt="How to choose a business VoIP provider and questions to ask before deciding" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP &amp; VoIP</span>
              <span>Oct 2026</span>
              <span>· 12 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Choose a Business VoIP Provider: Questions to Ask Before You Decide</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Choosing a business VoIP provider? Explore important questions about pricing, call quality, features, security, integrations, scalability, support, and more.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-receptionist-for-small-businesses">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/fcbe657d-9a5b-4de8-87d8-671c17095b6e/ai-receptionist-for-small-businesses.jpg" alt="AI Receptionist for Small Business: What Can It Handle?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Sep 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">AI Receptionist for Small Business: What Can It Handle?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">AI Receptionist for small business helps save time, deliver better customer service, and book appointments. Use The Telephony Co's service today.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-human-future-customer-experience">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/ba9f3307-ee46-483b-9e5e-7a10288b8826/ai-human-future-customer-experience.png" alt="AI + Human — better conversations, brighter outcomes" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Sep 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why the Best Customer Experience May Be a Combination of AI + Human Agents</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">See how AI and human agents work together to create a better customer experience, and how The Telephony Co's AI agent can help make it happen.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-receptionist-for-healthcare">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/01b6eafe-4c0d-40ef-ad0f-4f3738822473/ai-receptionist-for-healthcare.png" alt="AI Receptionist for Healthcare: Automating Appointment Calls Without Losing the Human Touch" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Sep 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">AI Receptionist for Healthcare: Automate Appointment Calls Without Losing the Human Touch</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">See how an AI Receptionist for Healthcare can automate appointment calls, answer patient questions, and improve response times without losing the human touch.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-a-virtual-phone-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/fc0475c7-ad91-453d-b03e-f8daae85ac85/what-is-a-virtual-phone-number.jpg" alt="What Is a Virtual Phone Number and How Does It Work?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Numbers</span>
              <span>Sep 2026</span>
              <span>· 12 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is a Virtual Phone Number and How Does It Work for Businesses?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A virtual phone number gives you the flexibility to work from anywhere. Learn how it works and how to get one for your business.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-voice-agents-for-bpos">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/e365007d-7405-4851-9bba-f66ac8b876eb/ai-voice-agents-for-bpos.png" alt="How AI Voice Agents Can Help BPOs Handle More Calls Without Adding More Agents" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Sep 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How AI Voice Agents Can Help BPOs Handle More Calls Without Adding More Agents</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how AI voice agents help BPOs handle high call volumes, reduce repetitive work, improve agent productivity, and manage customer conversations more efficiently.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/sip-trunk-vs-voip">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/40ec3ed0-0bda-4d46-ae14-b4749671982f/sip-trunk-vs-voip.jpg" alt="SIP Trunk vs VoIP: Which Is Better for Business Communication?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Aug 2026</span>
              <span>· 11 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">SIP Trunk vs VoIP: Which Is Better for Business Communication?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn the difference between SIP Trunk and VoIP, how they work, their advantages and disadvantages, and which solution is the best fit for your communication needs.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-receptionist-vs-human-receptionist">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/ab6a78fa-4816-4fb3-8c1c-1e47443ee045/ai-receptionist-vs-human-receptionist.png" alt="AI Receptionist vs Human Receptionist: Pros, Cons and Business Impact" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Aug 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">AI Receptionist vs Human Receptionist: Pros, Cons and Business Impact</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Compare AI Receptionist vs Human Receptionist, including pros, cons, costs, and business impact. Learn how AI can automate tasks and improve productivity.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/why-businesses-miss-valuable-calls">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/71a6ef8e-2ac0-4bbb-9d89-0459f8b997dd/Why-Businesses-Miss-Valuable-Calls.jpg" alt="Why Businesses Miss Valuable Calls: 9 Hidden Gaps in Call Management" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Call Monitoring</span>
              <span>Aug 2026</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why Businesses Miss Valuable Calls: 9 Hidden Gaps in Call Management</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover 9 hidden call management gaps that cause businesses to miss valuable calls.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/cloud-telephony-service-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/59752cc7-026e-4227-bdee-00a63dc92d06/Cloud-Telephony-Service-Providers.jpg" alt="Top 10 Global Cloud Telephony Service Providers for Businesses in 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Jun 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 10 Global Cloud Telephony Service Providers for Businesses in 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Compare all 10 global cloud telephony service providers and choose the right and best one for your organization.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-receptionist-for-small-business">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/c64112f8-e961-4d56-890d-d636c3d74916/AI-Receptionist-for-Small-Business.jpg" alt="How AI Receptionist Improve Customer Service for Small Businesses" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Jun 2026</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How AI Receptionist Improve Customer Service for Small Businesses</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover how an AI receptionist answers calls 24/7, books appointments, and cuts costs for small businesses.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/youre-using-3cx-but-are-you-getting-the-insights-you-need">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/80126b46-08ee-42de-a398-f4ed1106788b/Youre-Using-3CX-Insights.jpg" alt="You’re Using 3CX — But Are You Getting the Insights You Need?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jun 2026</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">You’re Using 3CX — But Are You Getting the Insights You Need?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Using 3CX but missing key business insights? Learn how advanced analytics, monitoring, and reporting can help improve team performance and customer experience.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/security-alert-update-your-self-hosted-3cx-deployment-immediately">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/dd122b2f-c076-431f-b251-db8833e6d412/Security-Alert-Update-Your-Self-Hosted-3CX-Deployment-Immediately-June-2026-2.jpg" alt="Security Alert: Update Your Self-Hosted 3CX Deployment Immediately" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jun 2026</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Security Alert: Update Your Self-Hosted 3CX Deployment Immediately</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">3CX has released a critical security hotfix for self-hosted deployments. Learn the risks, recommended actions, and how to secure your PBX.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-an-ai-receptionist">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/2498495d-b9a1-4bbb-8e37-c4db41cba4e0/What-Is-an-AI-Receptionist.jpg" alt="What Is an AI Receptionist? Benefits, and How It Works" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Jun 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is an AI Receptionist? Benefits, and How It Works</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">What is an AI receptionist, and why are businesses adopting it? Learn about its key benefits and how it simplifies call handling.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-voice-agent-vs-ivr-system">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/c4597b78-08c5-464a-87aa-98f617ff99c2/AI-Voice-Agent-vs-IVR-System.png" alt="AI Voice Agent vs IVR System: Which Is Better for Businesses in 2026?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>Jun 2026</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">AI Voice Agent vs IVR System: Which Is Better for Businesses in 2026?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">AI Voice Agent and IVR System both help businesses manage customer calls, but the way they interact with customers is completely different.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/update-5-beta-2-released">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/04c4ae2f-901c-47ad-8de4-ab4959c27206/Update-5-BETA-2-Released-min.png" alt="Technical Analysis of a New 3CX Beta Release" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>May 2026</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Technical Analysis of a New 3CX Beta Release</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Dissecting the stability fixes and feature refinements in a new 3CX beta build, focusing on changes relevant to production environment planning.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/voip-advantages-and-disadvantages">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/c7c3a6ea-fa54-4e04-982a-7c6003ee95cb/Top-VoIP-Advantages-and-Disadvantages.jpg" alt="Top VoIP Advantages and Disadvantages Every Business Owner Should Understand" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>May 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top VoIP Advantages and Disadvantages Every Business Owner Should Understand</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Do you know the advantages and disadvantages of VoIP? Read our complete guide and explore everything about the VoIP before making the switch.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/voip-vs-landline-phone">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/2388bbfc-8434-4883-b17a-81d61bf048c8/VoIP-vs-Landline.jpg" alt="VoIP vs Landline Phone: Features, Differences & Performance" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>May 2026</span>
              <span>· 11 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">VoIP vs Landline Phone: Features, Differences &amp; Performance</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Thinking about switching your business phone service to VoIP? Learn the key differences, features, and performance of VoIP vs landline Phone.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/grok-ai-transcription">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/95fd9f34-2e32-46a2-aab6-6eece3489d27/Grok-AI-Powered-Call-Transcription.png" alt="3CX V20 Update 9 Beta Introduces Grok AI-Powered Call Transcription" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>May 2026</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX V20 Update 9 Beta Introduces Grok AI-Powered Call Transcription</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore 3CX V20 Update 9 Beta with Grok AI transcription, smarter call summaries, sentiment analysis, and multilingual support.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ai-voice-bots-reduce-wait-time">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/19a7d813-046f-4af1-9674-bf8b9062dccb/AI-Voice-bots-1.jpg" alt="How AI Voice Bots Reduce Customer Wait Time and Improve Experience" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>May 2026</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How AI Voice Bots Reduce Customer Wait Time and Improve Experience</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover how AI Voice Bots reduce customer wait time and improve experience with smart call handling and automation.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/intelligent-call-routing-guide">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/e315476a-31c3-4d7c-9658-5127acfb2fe8/Intelligent-Call-Routing.jpg" alt="Intelligent Call Routing: Route Every Call to the Right Agent or Department" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Routes</span>
              <span>May 2026</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Intelligent Call Routing: Route Every Call to the Right Agent or Department</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Use Intelligent Call Routing to direct calls to the right agent or department quickly and improve customer satisfaction and response time.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-an-ai-voice-bot">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/68093e0c-92d8-4a9c-991c-af68ecc98236/AI-Voice-Bot.jpg" alt="What Is an AI Voice Bot? A Complete Guide for Businesses" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">AI</span>
              <span>May 2026</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is an AI Voice Bot? A Complete Guide for Businesses</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Want to improve customer support? Learn how AI voice bot automate calls, answer customer queries, and help businesses save time and money.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/call-handling">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/d3a9460f-249a-4ffb-bbb2-a1c2c2b60da9/what-is-call-handling.jpg" alt="What Is Call Handling and Why Is It Important for Businesses?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>May 2026</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is Call Handling and Why Is It Important for Businesses?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Call handling is the process of managing inbound and outbound calls to improve customer service, communication, and business efficiency.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/australia-toll-free-number-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/3e9923aa-4c30-49b2-a82c-a96250052790/Australia-Toll-Free-Number-Providers.jpg" alt="Top Australia Toll-Free Number Providers for Businesses in 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Apr 2026</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top Australia Toll-Free Number Providers for Businesses in 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the best Australia toll-free number providers in 2026. Compare features &amp; pricing to choose the right solution for your business.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-call-barging">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/9f48c86e-2af4-4009-8e11-05f2f4490283/What-is-Call-Barging.jpg" alt="What is Call Barging? A Complete Guide for Customer Support Teams" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Apr 2026</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What is Call Barging? A Complete Guide for Customer Support Teams</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn what call barging is, how it works, and why customer support teams use it to improve service quality and resolve issues faster.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/top-aircall-alternatives">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/a903d2c7-1245-419a-ba73-35130dce200b/Aircall-Alternatives.jpg" alt="Top 11 Aircall Alternatives for Business Communication" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Alternatives</span>
              <span>Apr 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 11 Aircall Alternatives for Business Communication</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Looking for the best Aircall alternatives? Explore 11 platforms with features insights &amp; honest comparisons to help you choose the right fit.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ios-app-supports-apple-car-play">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/309f6424-fde4-4dc0-a378-549c4d132d80/The-Newest-iOS-App-Supports-Apple-Car-Play.png" alt="3CX on Apple CarPlay: Technical Integration Review" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Apr 2026</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX on Apple CarPlay: Technical Integration Review</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">An engineer's review of how the 3CX iOS app integrates with Apple CarPlay for safe, effective call handling and communications access while mobile.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/voip-features">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/6f9e3c18-4b66-4c6b-82b4-1615df4b943e/VoIP-Features.jpg" alt="Best VoIP Features Every Business Should Use" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Apr 2026</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Best VoIP Features Every Business Should Use</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the Top VoIP features every business should use to improve communication, reduce costs, and boost productivity.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-sip-trunking">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/1e023c69-1cc9-4d56-85db-22f7d8987cd7/What-is-SIP-Trunking.jpg" alt="What is SIP Trunking? How It Works, Features & Benefits" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Apr 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What is SIP Trunking? How It Works, Features &amp; Benefits</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how SIP trunking improves business communication with better scalability, cost savings, and flexibility.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/auto-dialer-software">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/fbf6656d-78f1-4edf-827e-2f910023808b/Auto-Dialer-Software.jpg" alt="What is an Auto Dialer Software? How It Works, Benefits & Features Explained" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Apr 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What is an Auto Dialer Software? How It Works, Benefits &amp; Features Explained</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover how auto dialer software improves outbound calling, boosts productivity, and increases conversions.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/auto-dialer-software-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/12f94c44-675a-4817-9d10-4a9d05875934/Auto-Dialer.jpg" alt="Top 10 Auto Dialer Software Providers in 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Apr 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 10 Auto Dialer Software Providers in 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Looking for the best auto dialer software provider? Boost agent productivity, automate calls, and transform your calling process with ease.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-v20-update-9-alpha-update">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/de2031a0-b3e4-4179-9d37-2324f80c3a0f/3CX-V20-Update-9-Alpha.png" alt="3CX V20 Update 9 Alpha – New Web Client Design & Advanced Features" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Apr 2026</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX V20 Update 9 Alpha – New Web Client Design &amp; Advanced Features</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">3CX V20 Update 9 Alpha introduces a redesigned Web Client, advanced call queue features, and improved AI performance for better business communication.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/top-grasshopper-alternatives">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/b107ef94-c19f-47b5-bf16-11591f0106e9/Grasshopper-Alternatives.png" alt="Top 11 Grasshopper Alternatives & Competitors with Advanced Features" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Alternatives</span>
              <span>Apr 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 11 Grasshopper Alternatives &amp; Competitors with Advanced Features</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">After in-depth research, we’ve identified the top 11 Grasshopper alternatives—choose the one that best fits your business needs.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/click-to-call-solution-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/bfe8f33c-981a-4766-90fa-4c0f6376d27a/Click-to-Call-Solution-Providers.png" alt="Top 10 Click to Call Solution Providers for Better Voice Communication in 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Mar 2026</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 10 Click to Call Solution Providers for Better Voice Communication in 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Top 10 click to call solution providers offering advanced features to reduce response time and drive more sales for businesses.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/voip-service-providers-in-usa">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/7a9a5f46-74be-4679-bdfb-7b0c989648a9/VoIP-Service-Providers-in-USA.jpg" alt="Top 11 VoIP Service Providers in USA" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Mar 2026</span>
              <span>· 13 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 11 VoIP Service Providers in USA</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Compare leading VoIP service providers in USA and choose the best service for your business with advanced features and solution.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-ios-app-ios26-support">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/86c63c23-fd0e-4495-9142-999ad5fd71c4/3CX-iOS-App-Beta.png" alt="3CX iOS App Beta: Now Supporting iOS 26" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Mar 2026</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX iOS App Beta: Now Supporting iOS 26</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">The latest 3CX iOS App Beta update with full iOS 26 support, faster performance, and improvements in calling, messaging, and contact features.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/cloud-telephony-features-for-ecommerce">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/77f6340c-205f-4b9d-a36f-fbaf935e26a1/Cloud-Telephony-Features-E-commerce.png" alt="Best Cloud Telephony Features Every E-commerce Business Should Use" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Mar 2026</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Best Cloud Telephony Features Every E-commerce Business Should Use</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Cloud telephony features for e-commerce businesses that improve customer communication, reduce missed calls, and boost support efficiency.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/did-number-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/0b9beea8-98af-425b-a05f-56c1f1ca45c4/DID-Number-Provider.png" alt="10 Best DID Number Providers for Global (2026)" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Mar 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">10 Best DID Number Providers for Global (2026)</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Compare the 10 best DID number providers in 2026. Features, pricing, pros &amp; cons, global coverage and expert recommendations for businesses.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/update-8-beta-smarter-communication-with-ai">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/f2a09dad-5454-470e-8105-a0a3fb992cdf/TTC-The-Telephony-Co.png" alt="3CX V20 Update 8 BETA: Advanced AI Tools Unified Voicemail and Intelligent Routing" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2026</span>
              <span>· 4 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX V20 Update 8 BETA: Advanced AI Tools Unified Voicemail and Intelligent Routing</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover 3CX V20 Update 8 BETA with new AI tools, smarter call routing, Boss–Secretary handling, and upgraded shared voicemail features.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-get-did-numbers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/42263ed5-1d59-4eeb-9fdc-a971a78d433c/How-to-get-DID-Numbers.jpg" alt="How to Get DID Numbers from a Trusted Telephony Provider" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Feb 2026</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Get DID Numbers from a Trusted Telephony Provider</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how to get DID numbers for local and international calling. A simple guide for businesses to choose the right DID number provider.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/google-integration-and-advanced-scripts">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/a1382afe-0f5a-4bd6-90ba-77d0d0c76e70/Update-4-Final-Cost-Effective-Call-Transcription-with-3CX-AI-1.png" alt="3CX Google Integration & Advanced Scripting Guide" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2026</span>
              <span>· 11 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Google Integration &amp; Advanced Scripting Guide</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Harness the power of 3CX's Call Flow Designer and Google API integrations to build custom data dips and sophisticated call routing scripts.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-cloud-telephony">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/831f322b-2597-4ac4-a0da-f3e222490dbf/What-Is-Cloud-Telephony.jpg" alt="What Is Cloud Telephony and How Does It Works" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Jan 2026</span>
              <span>· 16 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is Cloud Telephony and How Does It Works</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn what cloud telephony is, how it works, and why it is beneficial for businesses ranging from small companies to large enterprises.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ivr-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/47d8d9c0-cbe2-4b84-ae2c-c53584be05f5/IVR-Number.png" alt="IVR Number: The Smart Way to Manage Customer Calls" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">IVR</span>
              <span>Jan 2026</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">IVR Number: The Smart Way to Manage Customer Calls</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Know everything about IVR Number – its meaning, benefits, and how it works. Learn how IVR numbers help call centers improve call handling and customer experience.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/voip-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/12dcf8a3-053d-4e39-ba8a-6744527d1ca6/Voip-Number.jpg" alt="What is a VoIP Number, How Does It Work, and How Can It Benefit Your Business?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Dec 2025</span>
              <span>· 12 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What is a VoIP Number, How Does It Work, and How Can It Benefit Your Business?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Understand what a VoIP number is, how it works, and how businesses can lower local and international call costs using VoIP.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/benefits-of-ivr-solutions-across-industries">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/a979ba8f-b836-4a66-8824-04c020749fcf/Benefits-of-IVR-Solutions-Across-Different-Industries.jpg" alt="Benefits of IVR Technology Across Different Industries" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">IVR</span>
              <span>Dec 2025</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Benefits of IVR Technology Across Different Industries</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how IVR solutions benefit businesses across industries by reducing wait times, improving call routing, and enhancing customer support</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/direct-inward-dialing">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/e3819ce2-987f-442c-a1c3-b14fa3749cd3/Direct-Inward-Dialing.jpg" alt="What Is Direct Inward Dialing (DID) and How Does It Work?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Dec 2025</span>
              <span>· 12 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is Direct Inward Dialing (DID) and How Does It Work?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Direct Inward Dialing helps businesses manage calls efficiently with direct routing to teams and departments.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-call-routing-and-types">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/b05a7d8f-00dd-4998-86c4-18b5f32f00b6/What-Is-Call-Routing.jpg" alt="What Is Call Routing? Types, How It Works & Why Businesses Need It" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Nov 2025</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is Call Routing? Types, How It Works &amp; Why Businesses Need It</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Know about call routing, its working, and types. It makes customer calls faster, smoother, and connects them to the right support easily.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/call-reporting-updates-for-pro-users-2025">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/16ea49a2-4c97-419b-a794-bc21a5f80e7e/Call-Reporting-News-for-PRO-Users.png" alt="New Call Reporting in 3CX Pro for Ops Managers" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Nov 2025</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">New Call Reporting in 3CX Pro for Ops Managers</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A detailed look at the new reporting features in the 3CX Pro edition, designed for in-depth analysis of call queues and agent-level performance data.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/new-zealand-toll-free-number-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/b3bcf9aa-860d-4645-a1a6-292b701e8edc/New-Zealand-toll-free-number-providers.jpg" alt="Top 15 New Zealand Toll-Free Number Providers You Can Trust in 2025" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Nov 2025</span>
              <span>· 11 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 15 New Zealand Toll-Free Number Providers You Can Trust in 2025</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the top 15 New Zealand toll-free number providers offering reliable, secure, and scalable communication solutions.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/wholesale-voip-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/e5d4179a-cdfd-4572-be11-3095b240e673/Wholesale-VoIP-Providers.png" alt="Top 12 Global Wholesale VoIP Providers Offering Reliable Voice Solutions for Global Businesses" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Nov 2025</span>
              <span>· 11 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 12 Global Wholesale VoIP Providers Offering Reliable Voice Solutions for Global Businesses</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the top 12 global wholesale VoIP providers offering reliable voice solutions, SIP trunking for businesses, and wholesale VoIP termination services for global communication.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/update-5-alpha">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/48648ba5-b053-4d12-a36f-c7efb7819292/Update-5-Alpha.png" alt="First Look: Key Changes in a 3CX Alpha Update" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Nov 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">First Look: Key Changes in a 3CX Alpha Update</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A technical preview of an early 3CX alpha release, highlighting potential architectural changes and new features for developer and partner evaluation.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/alternate-phone-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/f0ab85fc-e719-4d69-82dc-a9cb1831a418/Alternate-Phone-Number-Providers.jpg" alt="11 Best Alternate Phone Number Providers Worldwide" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Oct 2025</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">11 Best Alternate Phone Number Providers Worldwide</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the top 11 alternate phone number providers offering secure, flexible, and affordable business communication solutions.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/omnichannel-contact-center-solution">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/99b1a441-3eeb-4c90-b8bb-53805eeab83e/Omnichannel-Contact-Center.jpg" alt="Omnichannel Contact Center: The Future of Customer Experience in 2025" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Contact Center</span>
              <span>Oct 2025</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Omnichannel Contact Center: The Future of Customer Experience in 2025</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore everything about AI-powered Omnichannel Contact Center that connect all your communication channels—voice, chat, email, and social media—for faster, smarter, and seamless customer experiences.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ivr-full-form">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/22baca8c-5675-4ee1-9919-54e7fc642388/IVR-full-form.jpg" alt="IVR Full Form: What is IVR, How It Works, Types, and Key Features" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">IVR</span>
              <span>Oct 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">IVR Full Form: What is IVR, How It Works, Types, and Key Features</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn IVR Full Form, what IVR is, how it works, key features, benefits, and why every business needs an IVR system in 2025.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/australia-virtual-number-provider">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/9cb1822d-0316-4d41-8ffb-00d0f499b831/Australia-Virtual-Phone-Number-Provider.png" alt="Top 10 Australia Virtual Phone Number Providers" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Sep 2025</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 10 Australia Virtual Phone Number Providers</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Top 10 Australia virtual phone number providers, compare features, pricing, and benefits. Get the best business phone solution today.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/us-virtual-phone-number-provider">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/47442943-c06a-432f-99ce-8819ef0dc5d4/Top-13-US-Virtual-Phone-Number-Providers.png" alt="Top 13 US Virtual Phone Number Providers" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Sep 2025</span>
              <span>· 13 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 13 US Virtual Phone Number Providers</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the top 13 US virtual phone number providers in 2025. Compare features, pros, cons, and learn how to get a USA VoIP number.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ssl-certificate-update">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/79e0e6cb-6261-40ea-a9c3-fa5deb5106bd/SSL-Certificate-Expiry-for-V18-U9A-or-earlier-V20-U2-or-earlier-min.png" alt="Managing SSL/TLS Certificates in 3CX Environments" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Security</span>
              <span>Sep 2025</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Managing SSL/TLS Certificates in 3CX Environments</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A guide for system administrators on the importance of SSL/TLS certificates for 3CX security, including renewal processes and troubleshooting.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-get-business-phone-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/be28f186-4f62-4b65-8fbf-0bf17f850a91/Business-Phone-Number.jpg" alt="How to Get a Business Phone Number: Quickly and Without Hassle" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Sep 2025</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Get a Business Phone Number: Quickly and Without Hassle</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how to get a business phone number quickly and hassle-free with The Telephony Co. Boost your professional image and improve customer communication.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-call-usa-from-uk">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/732c9a60-c4bb-4311-ae0b-f94abbd78b41/How-to-Call-USA-from-UK.jpg" alt="How to Call USA from UK: Easy Calling Methods" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Aug 2025</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Call USA from UK: Easy Calling Methods</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how to call USA from UK with step-by-step dialing codes, free VoIP apps, and advanced options like virtual numbers and VoIP.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/best-canada-virtual-phone-number-provider">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/548baed3-3c17-4c39-a2dd-1f2b9d0e6709/Canada-Virtual-Phone-Number.png" alt="11 Best Canada Virtual Phone Number Providers" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Aug 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">11 Best Canada Virtual Phone Number Providers</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Best Virtual Phone Number Providers in Canada. Get your business number today and connect with more customers anywhere in Canada.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/live-chat-wordpress-plugin-updates">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/233feb19-5dd7-4255-9513-20e99195d484/Update-4-Final-Cost-Effective-Call-Transcription-with-3CX-AI-3.png" alt="3CX Live Chat Plugin for WordPress: New Features" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Aug 2025</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Live Chat Plugin for WordPress: New Features</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Examine the latest updates to the 3CX Live Chat WordPress plugin, including enhanced queueing logic and integration with contact center reporting.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/best-call-monitoring-software">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/ea6bd4fc-cfa7-4efb-9bf0-5561cc985249/Best-Cal-Monitoring-Software.jpg" alt="15 Best Call Monitoring Software in 2025" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Call Monitoring</span>
              <span>Aug 2025</span>
              <span>· 14 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">15 Best Call Monitoring Software in 2025</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the 15 Best call monitoring software in 2025 with AI insights, real-time coaching, and recording. Perfect for sales, support, and call centers.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/cloud-based-phone-system-advantages-disadvantages">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/834a8a97-463b-4dad-91a7-882d8427dd67/Cloud-Based-Phone-System.jpg" alt="Cloud-Based Phone System: Key Advantages & Disadvantages" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Aug 2025</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Cloud-Based Phone System: Key Advantages &amp; Disadvantages</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the Advantages and Disadvantages of cloud based phone system and how they can transform modern business communication.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/uk-virtual-phone-number-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/52814b5a-354c-4faa-8076-c2e74583859e/UK-virtual-phone-number-provider.png" alt="15 Best UK Virtual Phone Number Providers in 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Jul 2025</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">15 Best UK Virtual Phone Number Providers in 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">We’ve explained the 15 best UK virtual phone number providers for 2026. Choose the one that best fits your business needs and offers advanced features.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-sip-trunk-setup">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/18543146-60e0-4447-8d00-98ff17680ea9/3CX-SIP-Trunk-Setup.jpg" alt="3CX SIP Trunk Setup: Everything You Need to Know" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jul 2025</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX SIP Trunk Setup: Everything You Need to Know</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A complete guide to 3CX SIP trunk setup. Step-by-step instructions for configuring SIP accounts, routing calls, and securing your VoIP system.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/top-omnichannel-platforms">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/d995b312-f2c8-4a80-932e-512f23cdf35f/omnichannel-platform.png" alt="Top Omnichannel Platforms for Unified Communications in 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Contact Center</span>
              <span>Jul 2025</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top Omnichannel Platforms for Unified Communications in 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Leading Omnichannel Platforms to Enhance Customer Experience, Automate Workflows, and Centralize All Communication Platforms.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/reasons-businesses-to-switch-to-voip-phone-service">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/96170b54-4a2c-4b14-9304-97d9f1e56491/VoIP-Phone-Service.jpg" alt="Top 13 Reasons Businesses to Switch to VoIP Phone Service" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Jun 2025</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 13 Reasons Businesses&nbsp;to&nbsp;Switch to VoIP Phone Service</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Switch your business to VoIP phone service and enjoy more features and improved communication to offer your customers a better experience.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/call-management-systems-for-business">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/c7d6f981-4557-4a95-b61c-983563c44dbc/Call-Management-System.jpg" alt="Best 12 Call Management Systems for Business in 2025" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Cloud Voice</span>
              <span>Jun 2025</span>
              <span>· 13 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Best 12 Call Management Systems for Business in 2025</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Compare the Top 12 call management systems and find the ideal communication platform. Explore features, pros, and cons to choose the best solution for your business.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/sip-trunk-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/97523e9c-0b8b-4ef2-93f3-782c30a6f337/SIP-Trunk-Providers.png" alt="Top 10 SIP Trunk Providers for 2026" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">SIP</span>
              <span>Jun 2025</span>
              <span>· 14 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 10 SIP Trunk Providers for 2026</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the top 10 SIP trunk providers and choose the one that best fits your business needs offering the features your business requires.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/v18-upgrade-deadlines">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/135d3686-b307-4a59-8e3d-1c3317d1b93a/V18-Update.png" alt="Navigating 3CX v18 End-of-Life & Upgrade Deadlines" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jun 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Navigating 3CX v18 End-of-Life &amp; Upgrade Deadlines</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A clear timeline for the 3CX v18 end-of-life, detailing cutoff dates for support, security updates, and the mandatory upgrade path for all users.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-call-canada-from-china">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/388a22a4-f42b-4951-8ecd-183c5e74f540/How-to-Call-Canada-from-China-Full-Guide-Simple-Step.jpg" alt="How to Call Canada from China – Use Simple Step" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>May 2025</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Call Canada from China – Use Simple Step</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Do not know how to call Canada from China? Just follow these simple steps to make a call easily and save both time and money.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-does-3cx-work">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/a87dced7-b3cc-40f6-be6a-9170b9260b87/How-Does-3CX-Work.png" alt="How Does 3CX Work? A Complete Guide Business Phone System" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>May 2025</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How Does 3CX Work? A Complete Guide Business Phone System</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">How does 3CX work as a powerful VoIP phone system, simplifying business communication with voice, video, and chat over the internet?</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/what-is-3cx">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/7a32559a-7107-4699-8ede-fb270918d1b6/What-Is-3CX.png" alt="What Is 3CX" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>May 2025</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">What Is 3CX</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Don't you know what 3CX is? 3CX is an advanced business phone system that provides all communication channels on a single platform.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/v18-update-9a">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/173a57a4-cf39-4c6e-92b3-7d83ff2d830f/Upgrade-to-V18-Update-9A.png" alt="Final Security Patch: 3CX v18 Update 9A Analyzed" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Security</span>
              <span>Apr 2025</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Final Security Patch: 3CX v18 Update 9A Analyzed</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">An analysis of the final security and stability patch for 3CX v18, marking the last update before the mandatory migration path to version 20.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/android-blf-support-queue-control">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/450f8ee4-cd1e-40cc-8488-7f41416ff6c4/Update-4-Final-Cost-Effective-Call-Transcription-with-3CX-AI-4.png" alt="3CX Android Beta: BLF Support and Queue Control" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Apr 2025</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Android Beta: BLF Support and Queue Control</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore BLF support and queue control in the 3CX Android Beta. Boost call handling and team visibility with powerful new mobile features.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/upgrading-from-debian-10-to-v20">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/533b547b-84c6-4afe-a381-cb139f714065/Upgrading-from-Debian-10-to-V20.png" alt="Upgrading Debian 10 for 3CX v20: A Sysadmin Guide" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Operations</span>
              <span>Mar 2025</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Upgrading Debian 10 for 3CX v20: A Sysadmin Guide</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A mandatory OS upgrade is required for 3CX v20; this guide provides the step-by-step process for migrating from Debian 10 to Debian 12.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-new-call-reports-update">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/e579b755-b326-4dc0-8a7f-441eb1db2693/3CX-New-Call-Reports-Update.png" alt="3CX New Call Reports Update" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Mar 2025</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX New Call Reports Update</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">3CX Call Reporting Update: Get 4 new call reports &amp; improved filters for better call tracking, insights, and VoIP analytics. Optimize your business today</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-pricing">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/d60aad7e-df08-48fe-9d06-98042fbbecdd/3CX-Pricing-Comparing-New-Plans-vs.-Old-Plans.png" alt="Deconstructing 3CX Pricing for Resellers & Partners" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Mar 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Deconstructing 3CX Pricing for Resellers &amp; Partners</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A detailed breakdown of the 3CX licensing model to help service providers build profitable, scalable hosted communication services for their clients.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/best-3cx-providers">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/f20c47fd-6428-46ed-b544-4d1e654f402a/3CX-Providers.jpg" alt="Top 5 Best 3CX Providers & Reseller" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Mar 2025</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 5 Best 3CX Providers &amp; Reseller</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Looking for the best 3CX provider? Explore the Top 5 Best 3CX Providers with advanced VoIP features, mobile apps, and seamless integration.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/team-iha-trusted-3cx-gold-partner">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/c9a23bcb-4d94-4b0d-9630-1b553b4735fd/Why-Your-Business-Needs-a-Cloud-Based-Phone-System-11.png" alt="Why a 3CX Gold Partner Matters for Your Deployment" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why a 3CX Gold Partner Matters for Your Deployment</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Understand the value of partnering with a 3CX Gold Partner, from certified engineering expertise to direct access to advanced support and resources.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-v20-update">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/fd296903-970c-400d-b62e-d915081bf787/3CX-V20-Update.png" alt="3CX v20: Core Architectural and Feature Updates" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2025</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX v20: Core Architectural and Feature Updates</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A technical deep dive into the significant changes in 3CX v20, from the new native Windows softphone to major shifts in system administration.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-version-18-license-update">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/a917a2f7-330b-4ac5-9034-1837114b324a/3CX-Version-18-Important-Update-for-License-Activation.png" alt="3CX Version 18: Important Update for License Activation" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2025</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Version 18: Important Update for License Activation</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Upgrade your 3CX Version 18 to extend license activation until September 2025. Learn how to update, key deadlines, and why migrating to Version 20 ensures long-term functionality and security.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/get-ready-for-v20-with-update-9-v18">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/f592f4b7-a166-4ee7-886e-b2116d7f1319/TTC-The-Telephony-Co.png" alt="Prepare for 3CX v20 Using the v18 Update 9 Tool" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jan 2025</span>
              <span>· 6 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Prepare for 3CX v20 Using the v18 Update 9 Tool</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A step-by-step guide on using the v18 Update 9 readiness checker to ensure your system meets all prerequisites for a smooth migration to 3CX v20.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/ultimate-guide-to-3cx-phone-system">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/1d23f23c-7079-4ff2-a58a-2d15cf8faec8/The-Ultimate-Guide-to-3CX-Phone-System-Features_-Benefits_-and-Setup.jpg" alt="The Ultimate Guide to 3CX Phone System for Business: Features, Benefits, and Setup" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jan 2025</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">The Ultimate Guide to 3CX Phone System for Business: Features, Benefits, and Setup</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Your all-in-one 3CX Phone System business guide streamlines your VoIP setup, manages users, and improves call quality with ease.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-windows-softphone-poly-integration">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/7f0c18e0-84d2-4e85-bb3c-ee42cefce7d8/Update-4-Final-Cost-Effective-Call-Transcription-with-3CX-AI.png" alt="3CX Windows Softphone Beta: Enhanced Poly Integration & Conferencing" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Dec 2024</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Windows Softphone Beta: Enhanced Poly Integration &amp; Conferencing</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the new 3CX Windows Softphone Beta with smooth Poly headset integration and enhanced conference management. Download it today from the Microsoft Store.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-multi-tenant-license-discount">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/d23e661b-9dad-454d-9750-a96946b2f561/3CX-Multi-Tenant-license-Discount.png" alt="Start Migrating Smaller Customers to 3CX Multi-Tenant Now – Enjoy a Discounted Offer Until December 31, 2024" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Dec 2024</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Start Migrating Smaller Customers to 3CX Multi-Tenant Now – Enjoy a Discounted Offer Until December 31, 2024</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover 3CX multi-tenant benefits! Simplify customer management and reduce costs with discounted licenses. Offer valid until December 31, 2024</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/cost-effective-call-transcription-with-3cx-ai">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/7921e1a2-068c-406d-99ef-77f5a26389bf/Call-Transcription-with-3CX.png" alt="Update 4 Final: Cost-Effective Call Transcription with 3CX AI" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Dec 2024</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Update 4 Final: Cost-Effective Call Transcription with 3CX AI</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover cost-effective call transcription with 3CX AI in Update 4. Enjoy free access for enterprise users until the end of 2024, along with voicemail transcription and advanced control features. Upgrade now to enhance customer interaction management.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-ios-app-complete-ios-18-compatibility">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/755c340e-23f3-48d2-b715-e6e4c32ed976/3CX-iOS-App.png" alt="Complete iOS 18 Compatibility and Advanced Conference Management with the 3CX iOS App" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Nov 2024</span>
              <span>· 2 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Complete iOS 18 Compatibility and Advanced Conference Management with the 3CX iOS App</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Upgrade to the 3CX iOS App, now fully compatible with iOS 18. Enjoy smoother performance, clearer calls, and enhanced conference controls for seamless communication.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/best-interactive-voice-response-ivr-systems-for-smbs">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/67aa4678-cc29-498f-95ab-38e7c039ae19/Best-Interactive-Voice-Response-System.jpg" alt="Top 8 Best Interactive Voice Response (IVR) Systems for Small and Medium Businesses" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">IVR</span>
              <span>Nov 2024</span>
              <span>· 8 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 8 Best Interactive Voice Response (IVR) Systems for Small and Medium Businesses</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the best interactive voice response system to automate calls, improve customer support, and boost business efficiency. Get started today!</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-ai-advanced-call-analytics">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/0d99d6f2-f367-4e07-a272-8e10fdbbc61a/3CX-AI-Advanced-Call-Analytics.png" alt="Update 4 Beta: 3CX AI-Powered Transcription at a Lower Cost" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Nov 2024</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Update 4 Beta: 3CX AI-Powered Transcription at a Lower Cost</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the 3CX Update 4 Beta for 3CX AI Advanced Call Analytics. Test it for free and discover detailed insights for better customer service.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-get-virtual-phone-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/2f731d95-3bdc-474b-83bc-596527c05f10/How-to-Get-a-Virtual-Phone-Number-in-2025-Benefits_-Providers_-and-Setup-Tips.jpg" alt="How to Get Virtual Phone Number in 2025" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Nov 2024</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Get Virtual Phone Number in 2025</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Find out how to get a virtual phone number, stay connected globally, and keep your privacy intact with easy steps to get started today!</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-voip-phone-system">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/89dd8b2b-3967-456b-805b-dad1e5682fb6/3CX-VoIP-Phone-System.png" alt="Why 3CX VoIP Phone System is the Future of Business Communication" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Nov 2024</span>
              <span>· 9 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why 3CX VoIP Phone System is the Future of Business Communication</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Stay connected easy everywhere with the 3CX VoIP Phone System, a simple yet powerful tool that makes business communication easy, flexible, and affordable for everyone.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/us-business-3cx-for-enhanced-communication">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/58c51bd0-9318-4cbb-ab8b-ac0a3dac4f9d/Purple-And-White-Modern-Effective-Communication-Presentation.jpg" alt="Why Your US Business Should Consider 3CX for Enhanced Communication" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Oct 2024</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why Your US Business Should Consider 3CX for Enhanced Communication</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the 3CX communication system for seamless business calls, video conferencing, and live chat. Boost efficiency with a feature-rich VoIP solution.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/800-vanity-phone-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/cea6d949-6a26-4d53-b0f1-40b6344ef4d9/Why-Your-Business-Needs-an-800-Vanity-Phone-Number.jpg" alt="Why Your Business Needs an 800 Vanity Phone Number" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Aug 2024</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why Your Business Needs an 800 Vanity Phone Number</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Get a custom 800 vanity phone number from The Telephony Co and boost your brand identity. Easy setup, nationwide reach, and professional image</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/how-to-get-a-virtual-number-for-whatsapp">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/4f62c345-0f4c-43e7-b3ae-565bb3bcfc8c/How-to-Get-a-Virtual-Number-for-WhatsApp.jpg" alt="How to Get a Virtual Number for WhatsApp? Top 6 Best Providers in 2025" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">DIDs</span>
              <span>Aug 2024</span>
              <span>· 12 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">How to Get a Virtual Number for WhatsApp? Top 6 Best Providers in 2025</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Learn how to get a virtual number for WhatsApp with our easy steps, ensuring privacy and accessibility for personal or business use.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/reasons-why-business-switch-3cx-phone-system">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/738ad4a6-063a-4757-b514-246c13712e63/Top-12-Reasons-Why-Your-Business-Should-Switch-to-a-3CX-Phone-System.jpg" alt="Top 12 Reasons Why Your Business Should Switch to a 3CX Phone System" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jul 2024</span>
              <span>· 7 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Top 12 Reasons Why Your Business Should Switch to a 3CX Phone System</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Find out why businesses are making the switch to a 3CX Phone System. Enhance productivity and streamline communication processes.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-phone-system-vs-traditional-pbx">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/c97a5174-7883-4f69-9385-39a897264290/3CX-Phone-System-vs-Traditional-PBX-Which-.jpg" alt="3CX Phone System vs Traditional PBX Which is Right for Your Business in 2024?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jun 2024</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Phone System vs Traditional PBX Which is Right for Your Business in 2024?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the key differences between 3CX Phone System and traditional PBX to determine the best fit for your business needs in 2024.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-announces-multi-tenant-capability">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/85b7195a-4ed1-45eb-a89c-e1ec6c86e1c8/Multi-Tenant-Capability.png" alt="3CX Announces Multi-Tenant Capability: A Game Changer for SMBs" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Jun 2024</span>
              <span>· 3 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Announces Multi-Tenant Capability: A Game Changer for SMBs</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Update 2 of 3CX V20 introduces a new Multi Tenant Capability feature allowing hosting of multiple SMBs on one instance. Upgrade now to simplify your management tasks!</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/local-vanity-phone-number">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/235e4d91-d6bb-41e1-a4d0-3bad4f2b4688/Navy-Modern-Business-Blog-Banner-2.jpg" alt="Why Your Business Needs a Local Vanity Phone Number?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Vanity Numbers</span>
              <span>Jun 2024</span>
              <span>· 10 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Why Your Business Needs a Local Vanity Phone Number?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Get a Local Vanity Phone Numbers to boost your business recognition. Customize your number for easy recall and enhance your local presence.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/top-contact-center-software-provider">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/cbf218d5-c05d-4292-b342-5aad430d2637/Contact-Center-Software-Providers.jpg" alt="20 Best Contact Center Software Providers (2026)" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">Contact Center</span>
              <span>Jun 2024</span>
              <span>· 22 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">20 Best Contact Center Software Providers (2026)</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Explore the top 20 contact center providers offering cloud-based, AI-powered, and omnichannel solutions to improve customer experience, and boost agent productivity</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-smb-vs-3cx-pro-vs-ent">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/fe005c92-7bc4-41db-ae17-cd90f89d72dc/3CX-SMB-vs-3CX-Pro-vs-ENT.jpg" alt="3CX SMB vs 3CX Pro vs ENT" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Apr 2024</span>
              <span>· 4 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX SMB vs 3CX Pro vs ENT</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">3CX offers editions catering to different business sizes: SMB for essential features, Pro for enhanced capabilities like call center functions, and ENT for comprehensive solutions including call recording and advanced CRM integration, suited for large enterprises.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-phone-system">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/fb185d3e-a24f-4e42-95be-d28f0565a3fb/Most-Easy-and-Affordable-Phone-System.jpg" alt="3CX Phone System – Most Easy and Affordable Phone System" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Mar 2024</span>
              <span>· 4 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Phone System – Most Easy and Affordable Phone System</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Upgrade your business communication with 3CX phone system. Enjoy seamless integration, advanced features, and best reliability for efficient operations</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/never-miss-a-call-with-a-free-cloud-phone-system">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/0387171f-ccb3-4b95-a1bf-1633d089bb3c/Toll-free-Phone-Number-in-3-Steps-with-theTelephony-copy.jpg" alt="Never Miss a Call with a Free Cloud Phone System – Work from Anywhere Use 3CX" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Mar 2024</span>
              <span>· 4 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">Never Miss a Call with a Free Cloud Phone System – Work from Anywhere Use 3CX</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">A Free Cloud Phone System leverages internet technology to deliver seamless communication services, offering flexibility and scalability for businesses.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-hosted-vs-on-premise">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/96dc9910-6633-47e0-8ff1-5d0d4d1d9b8a/3cx-hosted-vs-on-premise.jpg" alt="3CX Hosted Vs On-Premise?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2024</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX Hosted Vs On-Premise?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">3CX Hosted: Cloud-based solution offering scalability and convenience. On-Premise: Self-hosted for full control and security. Choose what fits your needs.</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
        <a className="reveal surface-card group flex flex-col overflow-hidden is-visible" href="/blog/3cx-v20-what-is-new-should-you-upgrade-or-not">
          <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
            <img src="/__l5e/assets-v1/a2e796d9-3b26-499d-9877-278c90d952da/3cx-v20.png" alt="3CX V20 What is New? Should You Upgrade or Not?" loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
          </div>
          <div className="flex flex-1 flex-col p-7">
            <div className="flex items-center gap-3 text-xs text-ink-subtle">
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent-strong">3CX</span>
              <span>Feb 2024</span>
              <span>· 5 min</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink-strong">3CX V20 What is New? Should You Upgrade or Not?</h3>
            <p className="mt-2 line-clamp-3 flex-1 text-[15px] text-ink-muted">Discover the latest features of 3CX V20! Enhanced call management, improved collaboration tools, and seamless integration await. Upgrade now!</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-strong">
              Read{' '}
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4 transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </a>
      </div>
    </section>
  );
};
