import { useEffect, useState } from 'react';

function MarketDropdown({ countries, selected, setSelected }) {
  const [open, setOpen] = useState(false);

  return (
    <div id="pbxplans" className="relative md:w-[15rem]">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label="Market" onClick={() => setOpen(!open)} className="inline-flex w-full items-center justify-between gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-[13.5px] font-medium text-ink-strong shadow-sm transition-colors hover:border-ink-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:w-auto">
        <span className="inline-flex items-center gap-2">
          <span className="text-lg leading-none">{selected.flag}</span>
          {selected.name}
        </span>

        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 shrink-0 text-ink-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div role="listbox" aria-label="Select market" className="absolute left-0 top-full z-50 mt-2 w-full min-w-[190px] overflow-hidden rounded-xl border border-border bg-surface p-1.5 shadow-lg">
          {countries.map((country) => (
            <button
              key={country.code}
              type="button"
              role="option"
              aria-selected={selected.code === country.code}
              onClick={() => {
                setSelected(country);
                setOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13.5px] transition-colors hover:bg-ink/5 ${selected.code === country.code ? 'bg-ink/5 font-semibold text-ink-strong' : 'text-ink'}`}
            >
              <span className="text-lg">{country.flag}</span>
              <span className="flex-1">{country.name}</span>
              {selected.code === country.code && (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m5 12 4 4L19 6" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const PBXPlans = ({ data }) => {
  const plans = data.plans;
  const [planType, setPlanType] = useState('Starter');
  const [landlineOnly, setLandlineOnly] = useState(true);

  const countries = plans.reduce((acc, current) => {
    acc.push({
      name: current.country,
      code: current.country,
      flag: current.flag,
    });
    return acc;
  }, []);
  const [selected, setSelected] = useState(countries[0]);
  const selectedPlan = plans.find((p) => p.country == selected.name);
  // console.log(selectedPlan, 'selectedPlan');

  const planTypes = selectedPlan?.plan;
  const activePlanType = planTypes?.filter((p) => p.plan_type == planType);
  // console.log(landlineOnly);
  return (
    <section className="container pb-16 md:pb-20">
      <div id="plans" className="max-w-2xl scroll-mt-28">
        <p className="reveal font-mono text-[11px] uppercase tracking-[0.22em] text-accent is-visible">{data.blockHeading.SubHeading}</p>
        <h2 className="reveal mt-4 font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-medium leading-[1.1] tracking-[-0.02em] text-ink-strong is-visible">{data.blockHeading.heading}</h2>
        <p className="reveal mt-4 text-[15px] leading-[1.65] text-ink-muted is-visible">{data.blockHeading.description}</p>
      </div>
      <div className="reveal mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between is-visible">
        <div className="md:w-[15rem]">
          <MarketDropdown countries={countries} selected={selected} setSelected={setSelected} />
        </div>
        <div role="tablist" aria-label="Plan" className="grid w-full grid-cols-2 gap-1 rounded-2xl border border-border bg-surface-muted/60 p-1 sm:grid-cols-4 md:inline-flex md:w-auto md:rounded-full">
          <button
            onClick={() => {
              setPlanType('Starter');
            }}
            role="tab"
            aria-selected="false"
            className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[13.5px] ${planType == 'Starter' ? 'bg-surface text-ink-strong shadow-sm' : 'text-ink-muted hover:text-ink-strong'}`}
          >
            Starter
          </button>
          <button
            onClick={() => {
              setPlanType('Growth');
            }}
            role="tab"
            aria-selected="false"
            className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[13.5px] ${planType == 'Growth' ? 'bg-surface text-ink-strong shadow-sm' : 'text-ink-muted hover:text-ink-strong'}`}
          >
            Growth
          </button>
          <button
            onClick={() => {
              setPlanType('Business');
            }}
            role="tab"
            aria-selected="false"
            className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[13.5px] ${planType == 'Business' ? 'bg-surface text-ink-strong shadow-sm' : 'text-ink-muted hover:text-ink-strong'}`}
          >
            Business
          </button>
          <button
            onClick={() => {
              setPlanType('Enterprise');
            }}
            role="tab"
            aria-selected="true"
            className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[13.5px] ${planType == 'Enterprise' ? 'bg-surface text-ink-strong shadow-sm' : 'text-ink-muted hover:text-ink-strong'}`}
          >
            Enterprise
          </button>
        </div>
        <div className="grid w-full grid-cols-2 gap-1 rounded-2xl border border-border bg-surface-muted/60 p-1 md:inline-flex md:w-auto md:rounded-full" role="tablist" aria-label="Calling bundle">
          {selectedPlan.has_landline && (
            <>
              <button
                onClick={() => {
                  setLandlineOnly(true);
                }}
                role="tab"
                aria-selected="true"
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[13.5px] ${landlineOnly ? 'bg-surface text-ink-strong shadow-sm' : 'text-ink-muted hover:text-ink-strong'}`}
              >
                Landline only
              </button>
              <button
                onClick={() => {
                  setLandlineOnly(false);
                }}
                role="tab"
                aria-selected="false"
                className={`whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors sm:px-4 sm:text-[13.5px] ${!landlineOnly ? 'bg-surface text-ink-strong shadow-sm' : 'text-ink-muted hover:text-ink-strong'}`}
              >
                Landline + mobile
              </button>
            </>
          )}
        </div>
      </div>
      <div className="mt-8">
        <div className="grid gap-5 md:grid-cols-2">
          {activePlanType.map((item, index) => {
            let price = selectedPlan.has_landline ? 
                landlineOnly ? item.landline_price : item.landline_mobile_price
            : item.price
            return (
              <article key={index} className="rounded-lg border border-border bg-surface p-7">
                <h3 className="font-display text-xl font-semibold text-ink-strong">
                  {planType} {item.plus && 'Plus'}
                </h3>
                <p className="mt-4 font-display text-3xl text-ink-strong">
                  ${price} <span className="text-sm text-ink-muted">/ month</span>
                </p>
                <dl className="my-6 grid grid-cols-2 gap-4 text-sm text-ink-muted">
                  <div>
                    <dt>Minutes included</dt>
                    <dd>{item.minutes_included}</dd>
                  </div>
                  <div>
                    <dt>Overage</dt>
                    <dd>{item.overage}</dd>
                  </div>
                </dl>
                <p className="mb-6 text-sm text-ink-muted">Existing PBX plan pricing. AI agents and models are not included.</p>
                <a className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2" href="/signup?plan=uk-landline%3Aenterprise&region=global">
                  Get started
                </a>
              </article>
            );
          })}

          {/* <article className="rounded-lg border border-border bg-surface p-7">
            <h3 className="font-display text-xl font-semibold text-ink-strong">Enterprise Plus</h3>
            <p className="mt-4 font-display text-3xl text-ink-strong">
              $139 <span className="text-sm text-ink-muted">/ month</span>
            </p>
            <dl className="my-6 grid grid-cols-2 gap-4 text-sm text-ink-muted">
              <div>
                <dt>Minutes included</dt>
                <dd>8,000</dd>
              </div>
              <div>
                <dt>Overage</dt>
                <dd>$0.01 / min</dd>
              </div>
            </dl>
            <p className="mb-6 text-sm text-ink-muted">Existing PBX plan pricing. AI agents and models are not included.</p>
            <a className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2" href="/signup?plan=uk-landline%3Aenterprise-plus&region=global">
              Get started
            </a>
          </article> */}
        </div>
      </div>
      <p className="mt-5 text-[12.5px] text-ink-subtle">Only UK landline calls are included in the free minutes.</p>
    </section>
  );
};

export default PBXPlans;
