const Testimonials = (props) => {
  const { blockHeading, testimonialData = [] } = props;

  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[120%] bg-[radial-gradient(ellipse_120%_60%_at_50%_-10%,hsl(var(--accent)/0.10),transparent_60%)]" />

        <div className="container pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="mx-auto max-w-4xl text-center">
            <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">
              <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent align-middle animate-pulse" />
              {blockHeading?.SubHeading}
            </p>

            <h1 className="reveal mt-6 font-display text-[clamp(2.2rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.025em] text-ink-strong text-balance is-visible">{blockHeading?.heading}</h1>

            <p className="reveal mx-auto mt-6 max-w-2xl text-[clamp(1rem,1.3vw,1.15rem)] leading-[1.6] text-ink-muted text-pretty is-visible">{blockHeading?.description}</p>
          </div>
        </div>
      </section>

      <section className="container-prose pb-24">
        <div className="grid gap-6 md:grid-cols-2">
          {testimonialData.map((item, index) => (
            <article key={item.id || index} className="reveal surface-card flex flex-col p-8 is-visible">
              <p className="eyebrow">{item.preHeading}</p>

              <h3 className="mt-3 font-display text-xl font-semibold text-ink-strong">{item.heading}</h3>

              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-quote mt-5 h-5 w-5 text-accent">
                <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
              </svg>

              <blockquote className="mt-3 text-[17px] leading-relaxed text-ink">{item.description}</blockquote>

              <p className="mt-4 text-sm text-ink-muted">— {item.user?.replace(/^—\s*/, '')}</p>

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5">
                {item.testimonialStats?.map((stat, statIndex) => (
                  <div key={stat.id || statIndex}>
                    <p className="font-display text-2xl font-semibold text-ink-strong tnum">{stat.value?.trim()}</p>

                    <p className="mt-1 text-xs text-ink-muted">{stat.text?.trim()}</p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export default Testimonials;
