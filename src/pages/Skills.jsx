import { useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import SkillCard from '../components/cards/SkillCard';
import CtaCard from '../components/cards/CtaCard';

export default function Skills() {
  const { skills } = usePortfolio();

  useEffect(() => {
    updatePageMeta({
      title: 'Skills',
      description:
        'Technical skills of Mannem Dinesh Kumar: Core Java, Spring Boot, Spring MVC, Spring Data JPA, React.js, MySQL, MongoDB, Docker, Git, and Postman.',
    });
  }, []);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="TECHNICAL PROFICIENCY"
        title="Skills & Stack"
        subtitle="Core Java, Spring Boot, React.js, MySQL, MongoDB, developer tooling, and engineering practices."
      />

      <div className="space-y-10">
        {skills.map((group) => (
          <section key={group.category} aria-label={group.category}>
            <ScrollReveal>
              <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <h2 className="text-xl font-medium text-white sm:text-2xl">
                    {group.category}
                  </h2>
                  <p className="mt-1 text-sm text-[#9f9f9f]">{group.description}</p>
                </div>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {group.items.map((skill, idx) => (
                <ScrollReveal key={skill.name} delay={idx * 0.05}>
                  <SkillCard skill={skill} />
                </ScrollReveal>
              ))}
            </div>
          </section>
        ))}

        <ScrollReveal>
          <CtaCard />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
