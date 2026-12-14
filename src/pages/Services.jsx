import { useEffect } from 'react';
import { FiCheck, FiCode, FiLayers, FiZap, FiCompass } from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import CtaCard from '../components/cards/CtaCard';

const serviceIconMap = {
  code: FiCode,
  layers: FiLayers,
  sparkles: FiCompass,
  speed: FiZap,
};

export default function Services() {
  const { services } = usePortfolio();

  useEffect(() => {
    updatePageMeta({
      title: 'Services',
      description:
        'Java & Spring Boot REST APIs, React.js web interfaces, MySQL & MongoDB integration, and Docker deployment capabilities.',
    });
  }, []);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="WHAT I BUILD"
        title="Capabilities"
        subtitle="Full-stack engineering strengths across Spring Boot REST APIs, React.js interfaces, databases, and Docker."
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIconMap[service.iconKey] || FiCode;
            return (
              <ScrollReveal key={service.id} delay={index * 0.06}>
                <article className="bento-card flex h-full flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="mb-6 flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#5b78f6]/15 text-[#5b78f6]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#676767]">
                        {service.subtitle}
                      </span>
                    </div>

                    <h2 className="text-2xl font-medium tracking-tight text-white">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9f9f9f]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-white/8 pt-5">
                    {(service.deliverables || []).map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-medium text-white/85 sm:text-sm"
                      >
                        <FiCheck className="h-4 w-4 shrink-0 text-[#5b78f6]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal delay={0.12}>
          <CtaCard />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
