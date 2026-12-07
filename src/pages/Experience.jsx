import { useEffect } from 'react';
import { experienceData, educationData } from '../data/experience';
import { profileData } from '../data/profile';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import Timeline from '../components/timeline/Timeline';
import StatsCard from '../components/cards/StatsCard';
import CtaCard from '../components/cards/CtaCard';

export default function Experience() {
  useEffect(() => {
    updatePageMeta({
      title: 'Experience',
      description:
        'Education (B.Tech CS & ML, CGPA 8.14) and hackathon & project experience of Mannem Dinesh Kumar.',
    });
  }, []);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="EDUCATION & JOURNEY"
        title="Experience & Education"
        subtitle="B.Tech in Computer Science & Machine Learning paired with hands-on Java Full Stack projects and national hackathons."
      />

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-7">
            <Timeline items={experienceData} title="Projects & Hackathons" />
          </ScrollReveal>

          <div className="space-y-6 lg:col-span-5">
            <ScrollReveal delay={0.08}>
              <Timeline items={educationData} title="Education" />
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <StatsCard stats={profileData.stats} />
            </ScrollReveal>
          </div>
        </div>

        <ScrollReveal delay={0.15}>
          <CtaCard />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
