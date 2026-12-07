import ScrollReveal from '../common/ScrollReveal';

export default function Timeline({ items, title }) {
  return (
    <section aria-label={title} className="bento-card p-6 sm:p-8">
      {title && (
        <h2 className="mb-6 text-lg font-medium uppercase tracking-[0.14em] text-white">
          {title}
        </h2>
      )}

      <div className="relative space-y-8 border-l border-white/10 pl-6">
        {items.map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 0.06}>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-1.5 h-3 w-3 rounded-full border-2 border-[#0f0f0f] bg-[#5b78f6] ring-4 ring-[#5b78f6]/15"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-wider text-[#5b78f6]">
                  {item.period}
                </span>
                <span className="text-xs text-[#676767]">{item.location}</span>
              </div>

              <h3 className="mt-1.5 text-lg font-medium text-white">{item.role}</h3>
              <p className="text-sm font-medium text-[#9f9f9f]">{item.organization}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#9f9f9f]">
                {item.summary}
              </p>

              {item.highlights?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[11px] text-[#9f9f9f]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
