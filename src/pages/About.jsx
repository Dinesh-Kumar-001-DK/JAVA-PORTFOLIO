import { useEffect } from 'react';
import { FiAward, FiBriefcase, FiDownload, FiMapPin } from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import PortraitArtwork from '../assets/PortraitArtwork';
import BentoCard from '../components/cards/BentoCard';
import CtaCard from '../components/cards/CtaCard';
import Timeline from '../components/timeline/Timeline';
import MagneticButton from '../components/common/MagneticButton';

export default function About() {
  const { profile, experience, education } = usePortfolio();

  useEffect(() => {
    updatePageMeta({
      title: 'About',
      description: `${profile.firstName} ${profile.lastName} — ${profile.role} (${profile.educationSummary?.cgpa || ''}).`,
    });
  }, [profile]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="SELF-SUMMARY"
        title="About Me"
        subtitle="Fresher Java Full Stack Developer focused on clean, object-oriented Spring Boot backends and React.js applications."
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <div className="bento-card flex h-full items-center justify-center p-6">
              <PortraitArtwork className="h-72 w-full max-w-[290px]" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-8">
            <div className="bento-card flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-[#9f9f9f]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                    <FiMapPin className="h-3.5 w-3.5 text-[#5b78f6]" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                    {profile.availability}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                    {profile.firstName} {profile.lastName}
                  </h2>

                  {profile.resumeUrl && (
                    <MagneticButton
                      href={profile.resumeUrl}
                      className="bg-[#5b78f6] text-white hover:bg-white hover:text-[#0f0f0f]"
                    >
                      <FiDownload className="h-4 w-4" />
                      Resume
                    </MagneticButton>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#9f9f9f] sm:text-base">
                  {profile.fullBio}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/8 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Core Stack</p>
                  <p className="mt-1 text-sm font-medium text-white">Java, Spring Boot &amp; React.js</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Education</p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {profile.educationSummary?.degree || 'B.Tech CS & ML'} (CGPA:{' '}
                    {profile.educationSummary?.cgpa || '8.14 / 10.00'})
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Email</p>
                  <p className="mt-1 text-sm font-medium text-[#5b78f6]">{profile.email}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ScrollReveal delay={0.1}>
            <Timeline items={experience.slice(0, 2)} title="Projects & Hackathons" />
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <Timeline items={education} title="Education" />
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal delay={0.1} className="lg:col-span-3">
            <BentoCard
              to="/experience"
              eyebrow="FULL TIMELINE"
              title="Experience"
              ariaLabel="View full experience and education timeline"
            >
              <div className="flex h-20 items-center">
                <FiBriefcase className="h-9 w-9 text-[#5b78f6]" aria-hidden="true" />
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal delay={0.14} className="lg:col-span-3">
            <BentoCard
              to="/certificates"
              eyebrow="VERIFIED"
              title="Certificates"
              ariaLabel="View certificates and achievements"
            >
              <div className="flex h-20 items-center">
                <FiAward className="h-9 w-9 text-[#5b78f6]" aria-hidden="true" />
              </div>
            </BentoCard>
          </ScrollReveal>

          <ScrollReveal delay={0.18} className="lg:col-span-6">
            <CtaCard />
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
