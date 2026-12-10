const CTA2 = ({ data }) => {
  const subHeading = data?.SubHeading || 'Phone infrastructure for AI';

  const heading = data?.heading || 'Quote the phone line behind your AI agent.';

  const description = data?.description || '';

  const buttons = data?.buttons?.button || [];

  const fallbackLinks = ['/sip-trunking', '/contact'];

  return (
    <section className="container pb-16 md:pb-20">
      <div id="vora" className="max-w-2xl scroll-mt-28">
        {/* Sub Heading */}
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">{subHeading.trim()}</p>

        {/* Heading */}
        <h2 className="reveal mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink-strong is-visible">{heading}</h2>

        {/* Description */}
        {description && <p className="reveal mt-4 text-[15px] leading-[1.65] text-ink-muted is-visible">{description}</p>}
      </div>

      {/* Buttons */}
      {buttons.length > 0 && (
        <div className="mt-7">
          <div className="flex flex-wrap gap-3">
            {buttons.map((button, index) => {
              const isPrimary = index === 0;

              return (
                <a key={index} href={button?.link || fallbackLinks[index] || '#'} className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${isPrimary ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'} h-10 px-4 py-2`}>
                  {button?.text?.trim()}

                  {isPrimary && (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default CTA2;
