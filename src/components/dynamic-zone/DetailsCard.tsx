
const DetailsCard = (props) => {
  const heading = props?.heading || "Registered details";
  const cardInfo = props?.cardInfo || [];

  return (
    <section className="container-prose pb-24">
      <div className="surface-card p-8 md:p-10">
        <p className="eyebrow">{heading}</p>

        <dl className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
          {cardInfo.map((item, index) => (
            <div key={item.title || index}>
              <dt className="text-sm text-ink-muted">
                {item.title}
              </dt>
              <dd
                className={'font-mono text-sm'}
              >
                {item.info}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default DetailsCard;
