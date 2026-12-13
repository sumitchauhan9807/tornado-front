'use client';
import Header from '@/src/layout/Header';
import Footer from '@/src/layout/Footer';
import { GLOSSARY_QUERY } from '@/src/graphql/glossary';
import { useQuery } from '@apollo/client/react';

import { PageSkeleton } from '@/src/components/Skeletons';
import { useMemo, useState } from 'react';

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
  const [search, setSearch] = useState('');
  const [activeLetter, setActiveLetter] = useState('');

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Filter glossary terms based on search
  const filteredContent = useMemo(() => {
    const filtered = {};

    Object.keys(data?.content || {}).forEach((letter) => {
      const terms = data.content[letter] || [];

      const matchingTerms = terms.filter((item) =>
        item.term?.toLowerCase().includes(search.trim().toLowerCase())
      );

      if (matchingTerms.length > 0) {
        filtered[letter] = matchingTerms;
      }
    });

    return filtered;
  }, [data, search]);

  // Scroll to selected alphabet section
  const handleLetterClick = (letter) => {
    setActiveLetter(letter);

    const element = document.getElementById(`letter-${letter}`);

    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[140%] bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,hsl(var(--accent)/0.12),transparent_60%)]"
        />

        <div className="container-wide py-14 md:py-20">
          <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent align-middle" />
            {data.blockHeading.SubHeading}
          </p>

          <h1 className="reveal mt-5 max-w-3xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-medium leading-[1.04] tracking-[-0.025em] text-ink-strong is-visible">
            {data.blockHeading.heading}
          </h1>

          <p className="reveal mt-4 max-w-2xl leading-relaxed text-ink-muted is-visible">
            {data.blockHeading.description}
          </p>

          {/* Search */}
          <div className="reveal mt-8 flex max-w-md items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 is-visible">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0 text-ink-muted"
            >
              <circle cx={11} cy={11} r={8} />
              <path d="m21 21-4.3-4.3" />
            </svg>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search the glossary..."
              className="w-full bg-transparent text-sm text-ink-strong outline-none placeholder:text-ink-muted"
              aria-label="Search the glossary"
            />
          </div>
        </div>
      </section>

      {/* Alphabet Navigation */}
      <div className="sticky top-16 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="container-wide flex flex-wrap gap-1.5 py-3">
          {alphabet.map((letter) => {
            const hasTerms = !!data?.content?.[letter]?.length;

            return (
              <button
                key={letter}
                type="button"
                disabled={!hasTerms}
                onClick={() => handleLetterClick(letter)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-sm font-medium transition-colors
                  ${
                    activeLetter === letter
                      ? 'border-ink bg-ink text-paper'
                      : 'border-border text-ink hover:border-ink hover:bg-ink hover:text-paper'
                  }
                  disabled:cursor-not-allowed disabled:opacity-30`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Glossary Content */}
      <section className="container-wide py-12">
        <div className="space-y-14">
          {Object.keys(filteredContent).length > 0 ? (
            Object.entries(filteredContent).map(([letter, terms]) => (
              <div
                key={letter}
                id={`letter-${letter}`}
                className="reveal scroll-mt-32 is-visible"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-ink font-display text-2xl font-semibold text-paper">
                    {letter}
                  </span>

                  <span className="h-px flex-1 bg-border" />
                </div>

                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {terms.map((alphaGlossaries, index) => (
                    <div
                      key={`${letter}-${alphaGlossaries.term}-${index}`}
                      className="rounded-2xl border border-border bg-surface-muted/30 p-5 text-sm leading-relaxed text-ink-muted transition-colors hover:border-ink/30"
                    >
                      <span>
                        <strong className="font-semibold text-ink-strong">
                          {alphaGlossaries.term}:
                        </strong>{' '}
                        {alphaGlossaries.definition}
                      </span>
                    </div>
                  ))}
                </dl>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <h3 className="font-display text-xl font-medium text-ink-strong">
                No terms found
              </h3>

              <p className="mt-2 text-sm text-ink-muted">
                No glossary terms match "{search}". Try another keyword.
              </p>

              <button
                type="button"
                onClick={() => setSearch('')}
                className="mt-5 rounded-full border border-border px-5 py-2 text-sm font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
