const PricingGrid = (props) => {
  const blockHeading = props?.blockHeading || {};
  const pricingItems = props?.tableGrid || [];
  const href = [
    'didpricing',
    'tollfreepricing'
  ]

  return (
    <section className="container pb-16 md:pb-20">
      <div id="did-pricing" className="max-w-2xl scroll-mt-28">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">{blockHeading.SubHeading || 'DID pricing'}</p>

        <h2 className="reveal mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink-strong is-visible">{blockHeading.heading || ''}</h2>

        <p className="reveal mt-4 text-[15px] leading-[1.65] text-ink-muted is-visible">{blockHeading.description || ''}</p>
      </div>

      <div className="reveal mt-8 is-visible">
        <div>
          <div className="grid gap-5 md:grid-cols-3">
            {pricingItems.map((item, index) => (
              <div id={`${href[index]}`} key={item.name || index} className="rounded-2xl border border-border bg-surface p-6">
                <h3 className="font-display text-lg font-medium text-ink-strong">{item.name}</h3>

                <dl className="mt-4 divide-y divide-border text-[13.5px]">
                  {item.topText && (
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-ink-muted">{item.topText}</dt>
                      <dd className="font-medium text-ink-strong tnum">{item.topTextValue}</dd>
                    </div>
                  )}

                  {item.bottomText && (
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-ink-muted">{item.bottomText}</dt>
                      <dd className="font-medium text-ink-strong tnum">{item.bottomTextValue}</dd>
                    </div>
                  )}
                </dl>

                {item.tableBottomText && <p className="mt-4 inline-flex rounded-full bg-surface-muted px-3 py-1 text-[11.5px] text-ink-muted">{item.tableBottomText}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingGrid;
