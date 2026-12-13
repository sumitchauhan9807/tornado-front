
import { appendBaseUrl } from "@/src/helpers/common";
const Team = (props) => {
  const blockHeading = props?.blockHeading || {};
  const teamMembers = props?.teamMembers || [];

 

  return (
    <section id="leadership" className="container scroll-mt-24 py-12">
      <div className="reveal max-w-2xl mx-auto text-center is-visible">
        <p className="eyebrow">
          {blockHeading.SubHeading || ""}
        </p>

        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.01em] md:text-4xl">
          {blockHeading.heading || ""}
        </h2>

        {blockHeading.description && (
          <p className="mt-4 text-ink-muted">
            {blockHeading.description}
          </p>
        )}
      </div>

      <div className="reveal mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 is-visible">
        {teamMembers.map((member, index) => (
          <div
            key={member.name || index}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_18px_40px_-20px_hsl(var(--ink)/0.35)]"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-surface-muted">
              {member.image?.url ? (
                <img
                  src={appendBaseUrl(member.image.url)}
                  alt={`${member.name} — ${member.designation}`}
                  loading="lazy"
                  width={768}
                  height={960}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-ink-muted">
                  No image available
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold text-ink-strong">
                {member.name || ""}
              </h3>

              <p className="mt-0.5 font-mono text-[12px] uppercase tracking-[0.12em] text-accent">
                {member.designation || ""}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                {member.description || ""}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
