import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaJava } from 'react-icons/fa6';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { SiDocker, SiMysql, SiReact, SiSpringboot } from 'react-icons/si';
import { usePortfolio } from '../context/PortfolioContext';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import ScrollReveal from '../components/common/ScrollReveal';
import Hero from '../components/home/Hero';
import MarqueeBanner from '../components/home/MarqueeBanner';
import BentoCard from '../components/cards/BentoCard';
import StatsCard from '../components/cards/StatsCard';
import CtaCard from '../components/cards/CtaCard';
import SignatureArtwork from '../assets/SignatureArtwork';
import ProjectMockup from '../assets/ProjectMockup';
import GeometricBadge from '../assets/GeometricBadge';

const serviceIcons = [
  { icon: FaJava, label: 'Core Java', color: '#f89820' },
  { icon: SiSpringboot, label: 'Spring Boot', color: '#6db33f' },
  { icon: SiReact, label: 'React.js', color: '#61dafb' },
  { icon: SiMysql, label: 'MySQL & MongoDB', color: '#4479a1' },
  { icon: SiDocker, label: 'Docker & Cloud', color: '#2496ed' },
];

export default function Home() {
  const { profile } = usePortfolio();

  useEffect(() => {
    updatePageMeta({
      title: 'Home',
      description:
        'Mannem Dinesh Kumar — Java Full Stack Developer building Spring Boot REST APIs, React.js web apps, MySQL & MongoDB systems.',
    });
  }, []);

  return (
    <PageTransition>
      <section aria-label="Portfolio overview bento grid" className="space-y-6">
        {/* Row 1: Hero + Marquee & Credentials/Projects */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-6">
            <Hero />
          </ScrollReveal>

          <div className="flex flex-col gap-6 lg:col-span-6">
            <ScrollReveal delay={0.05}>
              <MarqueeBanner />
            </ScrollReveal>

            <div className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2">
              <ScrollReveal delay={0.1}>
                <BentoCard
                  to="/experience"
                  eyebrow="MORE ABOUT ME"
                  title="Credentials"
                  ariaLabel="View experience and credentials"
                >
                  <div className="flex h-32 items-center justify-center">
                    <SignatureArtwork className="h-24 w-48" />
                  </div>
                </BentoCard>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <BentoCard
                  to="/projects"
                  eyebrow="SHOWCASE"
                  title="Projects"
                  ariaLabel="Explore featured projects"
                >
                  <div className="flex h-32 items-center justify-center">
                    <ProjectMockup />
                  </div>
                </BentoCard>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* Row 2: Skills Matrix + Services Offering + Profiles */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal delay={0.08} className="lg:col-span-3">
            <BentoCard
              to="/skills"
              eyebrow="TECH STACK"
              title="Skills Matrix"
              ariaLabel="Explore technical skills"
            >
              <div className="flex h-28 items-center justify-center">
                <GeometricBadge className="h-24 w-28 transition-transform duration-300 group-hover:scale-105" />
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <BentoCard
              to="/services"
              eyebrow="SPECIALIZATION"
              title="Full Stack Capabilities"
              ariaLabel="View full stack capabilities and services"
            >
              <div className="flex h-28 items-center justify-around gap-3 px-2">
                {serviceIcons.map(({ icon: Icon, label, color }) => (
                  <motion.div
                    key={label}
                    whileHover={{ y: -5, scale: 1.15 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                    className="flex flex-col items-center gap-2 text-white/80 transition-colors duration-300 group-hover:text-white"
                    title={label}
                  >
                    <Icon className="h-8 w-8" style={{ color }} aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </motion.div>
                ))}
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal delay={0.16} className="lg:col-span-3">
            <BentoCard
              to="/certificates"
              eyebrow="STAY WITH ME"
              title="Profiles & Certs"
              ariaLabel="View social profiles and certificates"
            >
              <div className="flex h-28 items-center justify-center">
                <div className="flex items-center gap-4 rounded-3xl border border-white/8 bg-white/[0.03] px-5 py-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#181818] text-white transition-colors group-hover:border-white/25">
                    <FiGithub className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#181818] text-white transition-colors group-hover:border-white/25">
                    <FiLinkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </BentoCard>
          </ScrollReveal>
        </div>

        {/* Row 3: Animated Stats + Let's work together CTA */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <StatsCard stats={profile.stats} />
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="lg:col-span-6">
            <CtaCard />
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
