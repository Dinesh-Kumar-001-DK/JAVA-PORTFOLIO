import { useEffect, useState } from 'react';
import {
  FiCheckCircle,
  FiDownload,
  FiLock,
  FiRotateCcw,
  FiUpload,
} from 'react-icons/fi';
import { usePortfolio } from '../context/PortfolioContext';
import { updatePageMeta } from '../utils/seo';
import PageTransition from '../components/common/PageTransition';
import PageHeader from '../components/common/PageHeader';
import AdminAuthGate from '../components/admin/AdminAuthGate';
import ProfileAdminTab from '../components/admin/ProfileAdminTab';
import ProjectsAdminTab from '../components/admin/ProjectsAdminTab';
import SkillsAdminTab from '../components/admin/SkillsAdminTab';
import ServicesAdminTab from '../components/admin/ServicesAdminTab';
import CertificatesAdminTab from '../components/admin/CertificatesAdminTab';
import ExperienceAdminTab from '../components/admin/ExperienceAdminTab';

const ADMIN_SESSION_KEY = 'dinesh_admin_unlocked_v1';

const tabs = [
  { id: 'profile', label: 'Profile, CGPA & Resume' },
  { id: 'projects', label: 'Projects & Images' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience & Education' },
  { id: 'certificates', label: 'Certificates & Drive Links' },
];

export default function Admin() {
  const {
    profile,
    projects,
    certificates,
    experience,
    education,
    skills,
    services,
    importPortfolioJson,
    resetAllData,
  } = usePortfolio();

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState('profile');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    updatePageMeta({
      title: 'Admin CMS',
      description:
        'Manage portfolio resume, CGPA, projects, skills, services, experience, certificates, and about details.',
    });
  }, []);

  const notify = (message) => {
    setNotice(message);
    setTimeout(() => setNotice(''), 4000);
  };

  const handleUnlock = () => {
    setUnlocked(true);
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
    } catch {
      // Ignore sessionStorage error
    }
  };

  const handleLock = () => {
    setUnlocked(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore sessionStorage error
    }
  };

  const handleExportJson = () => {
    const payload = { profile, projects, certificates, experience, education, skills, services };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cmsOverrides.json';
    link.click();
    URL.revokeObjectURL(url);
    notify('Downloaded cmsOverrides.json! Replace src/data/cmsOverrides.json before pushing to publish globally.');
  };

  const handleImportJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        importPortfolioJson(parsed);
        notify('Portfolio data imported successfully!');
      } catch {
        notify('Invalid JSON file. Please select a valid cmsOverrides.json export.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="PORTFOLIO CMS"
        title="Admin Panel"
        subtitle="Manage your Resume, About & CGPA, Projects, Skills, Services, Experience, and Certificates."
      />

      {!unlocked ? (
        <AdminAuthGate onUnlock={handleUnlock} />
      ) : (
        <div className="space-y-6">
          <div className="bento-card flex flex-wrap items-center justify-between gap-4 p-4 sm:px-6">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#5b78f6] bg-[#5b78f6] text-white'
                      : 'border-white/10 bg-[#181818] text-[#9f9f9f] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10"
              >
                <FiDownload className="h-3.5 w-3.5 text-[#5b78f6]" />
                Export JSON
              </button>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/10">
                <FiUpload className="h-3.5 w-3.5 text-[#5b78f6]" />
                Import JSON
                <input type="file" accept=".json" onChange={handleImportJson} className="sr-only" />
              </label>

              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  notify('Portfolio data reset to repository defaults.');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs font-medium text-[#9f9f9f] hover:text-white"
              >
                <FiRotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>

              <button
                type="button"
                onClick={handleLock}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
              >
                <FiLock className="h-3.5 w-3.5" />
                Lock
              </button>
            </div>
          </div>

          {notice && (
            <div
              role="status"
              aria-live="polite"
              className="flex items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-300 sm:text-sm"
            >
              <FiCheckCircle className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {activeTab === 'profile' && <ProfileAdminTab onNotify={notify} />}
          {activeTab === 'projects' && <ProjectsAdminTab onNotify={notify} />}
          {activeTab === 'skills' && <SkillsAdminTab onNotify={notify} />}
          {activeTab === 'services' && <ServicesAdminTab onNotify={notify} />}
          {activeTab === 'experience' && <ExperienceAdminTab onNotify={notify} />}
          {activeTab === 'certificates' && <CertificatesAdminTab onNotify={notify} />}
        </div>
      )}
    </PageTransition>
  );
}
