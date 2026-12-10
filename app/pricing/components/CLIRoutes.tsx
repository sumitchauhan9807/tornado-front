const CLIRoutes = ({ data }) => {
  const blockHeading = data?.blockHeading || {};
  const tableRows = data?.table || [];
  const bottomCards = data?.bottomCards || [];

  const pricingColumns = [
    { key: 'u100k', label: 'Up to 100K' },
    { key: 'u100_500k', label: '100K – 500K' },
    { key: 'u500_1m', label: '500K – 1M' },
    { key: 'u1m', label: '1M+' },
  ];

  return (
    <section className="container pb-16 md:pb-20">
      <div id="wholesale" className="max-w-2xl scroll-mt-28">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">{blockHeading.SubHeading || 'Wholesale'}</p>

        <h2 className="reveal mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink-strong is-visible">{blockHeading.heading || ''}</h2>

        <p className="reveal mt-4 text-[15px] leading-[1.65] text-ink-muted is-visible">{blockHeading.description || ''}</p>
      </div>

      <div className="reveal mt-8 is-visible">
        <div className="min-w-0 max-w-full">
          <div className="max-w-full overflow-x-auto rounded-2xl border border-border bg-surface">
            <table className="w-full min-w-[640px] text-[13.5px]">
              <thead>
                <tr className="bg-surface-muted/70">
                  <th className="px-5 py-4 text-left font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-subtle">Destination</th>

                  {pricingColumns.map((column) => (
                    <th key={column.key} className="px-5 py-4 text-left text-[13px] font-medium text-ink-strong">
                      {column.label}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {tableRows.map((row, index) => (
                  <tr key={row.designation || index} className={`border-t border-border ${index % 2 !== 0 ? 'bg-surface-muted/25' : ''}`}>
                    <th scope="row" className="px-5 py-3.5 text-left font-medium text-ink-strong">
                      {row.designation}
                    </th>

                    {pricingColumns.map((column) => (
                      <td key={column.key} className="px-5 py-3.5 text-ink-muted tnum">
                        {row[column.key]?.trim() || '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {bottomCards.map((card, index) => (
              <div key={card.heading || index} className="rounded-xl border border-border bg-surface-muted/50 px-5 py-4">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-subtle">{card.heading}</p>

                <p className="mt-1.5 font-display text-xl font-medium text-ink-strong tnum">{card.text}</p>
              </div>
            ))}
          </div>

          {data?.bottomNote && <p className="mt-4 text-[12px] text-ink-subtle">{data.bottomNote}</p>}
        </div>
      </div>

      
    </section>
  );
};

export default CLIRoutes;
