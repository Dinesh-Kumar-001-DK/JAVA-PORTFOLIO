import { useEffect, useState } from 'react';
import { certificatesData } from '../data/certificates';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import ScrollReveal from '../components/common/ScrollReveal';
import CertificateCard from '../components/cards/CertificateCard';
import CertificateModal from '../components/cards/CertificateModal';
import CtaCard from '../components/cards/CtaCard';

const STORAGE_KEY = 'dinesh_cert_links_v1';

export default function Certificates() {
  const categories = ['All', ...new Set(certificatesData.map((c) => c.category))];
  const [filter, setFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState(null);
  const [savedLinks, setSavedLinks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    updatePageMeta({
      title: 'Certificates',
      description:
        "Certifications & hackathon achievements of Mannem Dinesh Kumar including Best from Scratch, IEDC '26, and College Hackathon 2024.",
    });
  }, []);

  const handleSaveLink = (certId, url) => {
    setSavedLinks((prev) => {
      const next = { ...prev };
      if (url) {
        next[certId] = url;
      } else {
        delete next[certId];
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in private mode
      }
      return next;
    });
  };

  const visible =
    filter === 'All'
      ? certificatesData
      : certificatesData.filter((item) => item.category === filter);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="CREDENTIALS & HACKATHONS"
        title="Certificates"
        subtitle="Verified project recognitions and hackathon achievements — click any card to preview or attach a Google Drive image link."
      />

      <div
        role="tablist"
        aria-label="Filter certificates by category"
        className="mb-8 flex flex-wrap items-center justify-center gap-2.5"
      >
        {categories.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all duration-200 ${
                active
                  ? 'border-[#5b78f6] bg-[#5b78f6] text-white'
                  : 'border-white/10 bg-[#181818] text-[#9f9f9f] hover:border-white/25 hover:text-white'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.06}>
              <CertificateCard
                cert={cert}
                customLink={savedLinks[cert.id]}
                onPreview={setSelectedCert}
              />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.1}>
          <CtaCard />
        </ScrollReveal>
      </div>

      <CertificateModal
        cert={selectedCert}
        customLink={selectedCert ? savedLinks[selectedCert.id] : ''}
        onSaveLink={handleSaveLink}
        onClose={() => setSelectedCert(null)}
      />
    </PageTransition>
  );
}
