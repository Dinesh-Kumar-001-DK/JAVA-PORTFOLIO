import { useEffect } from 'react';
import { FiAward, FiBriefcase, FiMapPin } from 'react-icons/fi';
import { profileData } from '../data/profile';
import { experienceData, educationData } from '../data/experience';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import PortraitArtwork from '../assets/PortraitArtwork';
import BentoCard from '../components/cards/BentoCard';
import CtaCard from '../components/cards/CtaCard';
import Timeline from '../components/timeline/Timeline';

export default function About() {
  useEffect(() => {
    updatePageMeta({
      title: 'About',
      description:
        'Learn about Dinesh Kumar — Java Developer specializing in Spring Boot, Microservices, Kafka, and cloud-native backend systems.',
    });
  }, []);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="SELF-SUMMARY"
        title="About Me"
        subtitle="Engineering high-throughput Java backends where clean architecture meets cloud-native reliability."
      />

      <div className="space-y-6">
        {/* Top Row: Portrait + Summary */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-4">
            <div className="bento-card flex h-full items-center justify-center p-6">
              <PortraitArtwork className="h-72 w-full max-w-[290px]" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-8">
            <div className="bento-card flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-medium text-[#9f9f9f]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                    <FiMapPin className="h-3.5 w-3.5 text-[#5b78f6]" />
                    {profileData.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                    {profileData.availability}
                  </span>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-4xl">
                  {profileData.firstName} {profileData.lastName}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#9f9f9f] sm:text-base">
                  {profileData.fullBio}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-white/8 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Core Stack</p>
                  <p className="mt-1 text-sm font-medium text-white">Java 21 &amp; Spring Boot 3</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Architecture</p>
                  <p className="mt-1 text-sm font-medium text-white">Microservices, Kafka &amp; AWS</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Email</p>
                  <p className="mt-1 text-sm font-medium text-[#5b78f6]">{profileData.email}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Middle Row: Experience & Education Snapshots */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ScrollReveal delay={0.1}>
            <Timeline items={experienceData.slice(0, 2)} title="Recent Experience" />
          </ScrollReveal>
          <ScrollReveal delay={0.14}>
            <Timeline items={educationData} title="Education" />
          </ScrollReveal>
        </div>

        {/* Bottom Row: Quick Links + CTA */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal delay={0.1} className="lg:col-span-3">
            <BentoCard
              to="/experience"
              eyebrow="FULL TIMELINE"
              title="Experience"
              ariaLabel="View full career timeline"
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
              ariaLabel="View verified certificates"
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
