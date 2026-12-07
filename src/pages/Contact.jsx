import { useEffect } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { profileData } from '../data/profile';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import ContactForm from '../components/contact/ContactForm';

const socialIcons = {
  GitHub: FiGithub,
  LinkedIn: FiLinkedin,
  Email: FiMail,
};

export default function Contact() {
  useEffect(() => {
    updatePageMeta({
      title: 'Contact',
      description:
        'Contact Mannem Dinesh Kumar — Junior Java Full Stack Developer (+91 8610050976, dineshkumar2kk5@gmail.com).',
    });
  }, []);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="GET IN TOUCH"
        title="Contact"
        subtitle="Open to Junior Java Developer & Full Stack roles. Reach out directly via email, phone, or the form below."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left column: Contact Info + Social Info */}
        <div className="space-y-6 lg:col-span-4">
          <ScrollReveal>
            <div className="bento-card space-y-6 p-6 sm:p-7">
              <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-white">
                Contact Info
              </h2>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#181818] text-[#5b78f6]">
                  <FiMail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Mail Me</p>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="mt-1 block text-sm font-medium text-white transition-colors hover:text-[#5b78f6]"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#181818] text-[#5b78f6]">
                  <FiPhone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Phone</p>
                  <a
                    href={`tel:${profileData.phone.replace(/\s+/g, '')}`}
                    className="mt-1 block text-sm font-medium text-white transition-colors hover:text-[#5b78f6]"
                  >
                    {profileData.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#181818] text-[#5b78f6]">
                  <FiMapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#676767]">Location</p>
                  <p className="mt-1 text-sm font-medium text-white">{profileData.location}</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <div className="bento-card p-6 sm:p-7">
              <h2 className="mb-5 text-sm font-medium uppercase tracking-[0.14em] text-white">
                Social Info
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {profileData.socials.slice(0, 4).map((social) => {
                  const Icon = socialIcons[social.name] || FiGithub;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${social.name}`}
                      className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#181818] px-4 py-3 text-sm font-medium text-[#9f9f9f] transition-all hover:border-white/25 hover:text-white"
                    >
                      <Icon className="h-4 w-4 text-[#5b78f6]" aria-hidden="true" />
                      <span>{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Right column: EmailJS Contact Form */}
        <ScrollReveal delay={0.1} className="lg:col-span-8">
          <ContactForm />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
