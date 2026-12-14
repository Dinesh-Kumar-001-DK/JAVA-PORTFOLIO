import { useEffect, useState } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import ProjectCard from '../components/cards/ProjectCard';
import ProjectModal from '../components/cards/ProjectModal';

export default function Projects() {
  const { projects } = usePortfolio();
  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    updatePageMeta({
      title: 'Projects',
      description:
        'Full-stack Java, Spring Boot, React.js, MySQL, and MongoDB projects built by Mannem Dinesh Kumar.',
    });
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="PORTFOLIO SHOWCASE"
        title="All Projects"
        subtitle="E-Commerce, Task Management, Portfolio Website, and Hackathon applications built with Java, Spring Boot & React.js."
      />

      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap items-center justify-center gap-2.5"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-5 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? 'border-[#5b78f6] bg-[#5b78f6] text-white'
                  : 'border-white/10 bg-[#181818] text-[#9f9f9f] hover:border-white/25 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 0.05}>
            <ProjectCard project={project} onSelect={setSelectedProject} />
          </ScrollReveal>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </PageTransition>
  );
}
