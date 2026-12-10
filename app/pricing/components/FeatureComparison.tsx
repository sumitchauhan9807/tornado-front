const FeatureComparison = ({ data }) => {
  const blockHeading = data?.blockHeading || {};

  const plans = [
    { key: 'starter', label: 'Starter' },
    { key: 'growth', label: 'Growth' },
    { key: 'business', label: 'Business' },
    { key: 'businessPlus', label: 'Business Plus' },
    { key: 'enterprise', label: 'Enterprise' },
    { key: 'enterprisePlus', label: 'Enterprise Plus' },
  ];

  const rows = data?.comparisionTable || [];

  const renderValue = (value) => {
    if (value?.text) {
      return <span className="leading-snug">{value.text}</span>;
    }

    if (value?.provided === true) {
      return (
        <span className="inline-flex items-center justify-center text-accent">
          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
      );
    }

    return <span>—</span>;
  };

  return (
    <section className="container pb-16 md:pb-20">
      <div id="features" className="max-w-2xl scroll-mt-28">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">{blockHeading.SubHeading || 'Feature comparison'}</p>

        <h2 className="reveal mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink-strong is-visible">{blockHeading.heading || ''}</h2>

        <p className="reveal mt-4 text-[15px] leading-[1.65] text-ink-muted is-visible">{blockHeading.description || ''}</p>
      </div>

      <div className="reveal mt-8 is-visible">
        <div className="relative">
          <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full border-collapse text-[13.5px]" style={{ minWidth: '1000px' }}>
              <thead>
                <tr className="bg-surface-muted/70">
                  <th className="sticky left-0 z-20 min-w-[220px] bg-surface-muted px-5 py-4 text-left font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-subtle">Feature</th>

                  {plans.map((plan) => (
                    <th key={plan.key} className="min-w-[130px] px-4 py-4 text-left text-[13px] font-medium text-ink-strong">
                      {plan.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.feature || index} className="border-t border-border">
                    <th scope="row" className="sticky left-0 z-10 bg-surface px-5 py-3.5 text-left font-medium text-ink-strong">
                      {row.feature}
                    </th>

                    {plans.map((plan) => (
                      <td key={plan.key} className="px-4 py-3.5 align-top text-ink-muted">
                        {renderValue(row[plan.key])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-[12px] text-ink-subtle md:hidden">Scroll the table sideways to compare all plans.</p>
        </div>
      </div>
    </section>
  );
};

export default FeatureComparison;
