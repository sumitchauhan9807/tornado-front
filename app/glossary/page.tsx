'use client';
import Header from '@/src/layout/Header';
import Footer from '@/src/layout/Footer';
import { GLOSSARY_QUERY } from '@/src/graphql/glossary';
import { useQuery } from '@apollo/client/react';

import { PageSkeleton } from '@/src/components/Skeletons';

export default function Glossary() {
  //  const params = useParams();

  // const id = params.id;
  const { data, loading, error } = useQuery(GLOSSARY_QUERY);

  if (loading) return <PageSkeleton />;
  if (error) return <p>Error</p>;
  if (!data?.voipGlossary) return <h1>error</h1>;

  if (!data?.voipGlossary) return <PageSkeleton />;

  return (
    <>
      <div>
        <div className="min-h-screen bg-background text-ink reveal-ready">
          <Header />
          <main>
            <GlossarySection data={data.voipGlossary} />
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}

const GlossarySection = ({ data }) => {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[140%] bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,hsl(var(--accent)/0.12),transparent_60%)]" />
        <div className="container-wide py-14 md:py-20">
          <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent align-middle" />
            {data.blockHeading.SubHeading}
          </p>
          <h1 className="reveal mt-5 max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.025em] text-ink-strong is-visible">{data.blockHeading.heading}</h1>
          {/* <p className="reveal mt-3 font-display text-lg text-ink-strong is-visible">A Complete Compilation of VoIP Terminology</p> */}
          <p className="reveal mt-4 max-w-2xl leading-relaxed text-ink-muted is-visible">{data.blockHeading.description}</p>
          <div className="reveal mt-8 flex max-w-md items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 is-visible">
            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search h-4 w-4 shrink-0 text-ink-muted">
              <circle cx={11} cy={11} r={8} />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input value="" type="search" placeholder="Search the glossary…" className="w-full bg-transparent text-sm text-ink-strong outline-none placeholder:text-ink-muted" aria-label="Search the glossary"  />
          </div>
        </div>
      </section>
      <div className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="container-wide flex flex-wrap gap-1.5 py-3">
          <a href="#letter-A" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            A
          </a>
          <a href="#letter-B" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            B
          </a>
          <a href="#letter-C" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            C
          </a>
          <a href="#letter-D" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            D
          </a>
          <a href="#letter-E" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            E
          </a>
          <a href="#letter-F" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            F
          </a>
          <a href="#letter-G" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            G
          </a>
          <a href="#letter-H" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            H
          </a>
          <a href="#letter-I" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            I
          </a>
          <a href="#letter-J" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            J
          </a>
          <a href="#letter-K" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            K
          </a>
          <a href="#letter-L" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            L
          </a>
          <a href="#letter-M" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            M
          </a>
          <a href="#letter-N" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            N
          </a>
          <a href="#letter-O" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            O
          </a>
          <a href="#letter-P" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            P
          </a>
          <a href="#letter-Q" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            Q
          </a>
          <a href="#letter-R" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            R
          </a>
          <a href="#letter-S" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            S
          </a>
          <a href="#letter-T" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            T
          </a>
          <a href="#letter-U" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            U
          </a>
          <a href="#letter-V" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            V
          </a>
          <a href="#letter-W" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            W
          </a>
          <a href="#letter-X" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            X
          </a>
          <a href="#letter-Y" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            Y
          </a>
          <a href="#letter-Z" className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            Z
          </a>
        </div>
      </div>
      <section className="container-wide py-12">
        <div className="space-y-14">
          {Object.keys(data?.content).map((alphabet, index) => {
            const thisData = data?.content[alphabet];
            console.log(thisData);
            return (
              <div key={index} className="reveal scroll-mt-32 is-visible">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink font-display text-2xl font-semibold text-paper">{alphabet}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {thisData.map((alphaGlossaries, index) => {
                    return (
                      <div key={index} className="rounded-2xl border border-border bg-surface-muted/30 p-5 text-sm leading-relaxed text-ink-muted transition-colors hover:border-ink/30">
                        <span>
                          <strong className="font-semibold text-ink-strong">{alphaGlossaries.term}:</strong> {alphaGlossaries.definition}
                        </span>
                      </div>
                    );
                  })}
                </dl>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
