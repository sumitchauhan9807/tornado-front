const CTA1 = ({ data }) => {
  const heading = data?.heading || data?.description || 'Wholesale voice, SIP trunk or bulk number pricing? Get a rate sheet in writing';

  const buttons = data?.buttons?.button || [];

  const fallbackLinks = ['/get-rates?need=wholesale&ref=%2Fpricing', '/get-rates?need=sip&ref=%2Fpricing'];

  return (
    <section className="container pb-12" aria-label="Wholesale and bulk pricing quotes">
      <div className="border-l-4 border-accent bg-accent-soft p-6">
        {/* Heading */}
        <h2 className="mb-5 font-display text-2xl font-semibold text-ink-strong">{heading}</h2>

        {/* Buttons */}
        {buttons.length > 0 && (
          <div className="grid min-w-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            {buttons.map((button, index) => {
              const isPrimary = index === 0;

              return (
                <a key={index} data-cta={isPrimary ? 'get-wholesale-rates' : 'get-sip-quote'} className={`inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${isPrimary ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'} px-4 py-2 h-auto min-h-10 whitespace-normal text-center`} href={button?.link || fallbackLinks[index] || '#'}>
                  {button?.text}

                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-right hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true">
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CTA1;
