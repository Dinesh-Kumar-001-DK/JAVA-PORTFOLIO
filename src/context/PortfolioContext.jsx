import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { profileData } from '../data/profile';
import { projectsData } from '../data/projects';
import { certificatesData } from '../data/certificates';
import { experienceData, educationData } from '../data/experience';
import cmsOverrides from '../data/cmsOverrides.json';

const CMS_STORAGE_KEY = 'dinesh_portfolio_cms_v1';
const LEGACY_CERT_KEY = 'dinesh_cert_links_v1';

function buildDefaultState() {
  const base = {
    profile: {
      ...profileData,
      resumeUrl: '',
      resumeFileName: '',
    },
    projects: projectsData,
    certificates: certificatesData,
    experience: experienceData,
    education: educationData,
  };

  if (cmsOverrides && typeof cmsOverrides === 'object') {
    return {
      profile: cmsOverrides.profile
        ? { ...base.profile, ...cmsOverrides.profile }
        : base.profile,
      projects: Array.isArray(cmsOverrides.projects) ? cmsOverrides.projects : base.projects,
      certificates: Array.isArray(cmsOverrides.certificates)
        ? cmsOverrides.certificates
        : base.certificates,
      experience: Array.isArray(cmsOverrides.experience)
        ? cmsOverrides.experience
        : base.experience,
      education: Array.isArray(cmsOverrides.education)
        ? cmsOverrides.education
        : base.education,
    };
  }

  return base;
}

function loadInitialState() {
  const defaults = buildDefaultState();
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        profile: { ...defaults.profile, ...(parsed.profile || {}) },
        projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
        certificates: Array.isArray(parsed.certificates)
          ? parsed.certificates
          : defaults.certificates,
        experience: Array.isArray(parsed.experience)
          ? parsed.experience
          : defaults.experience,
        education: Array.isArray(parsed.education)
          ? parsed.education
          : defaults.education,
      };
    }

    // Migrate any certificate links saved previously
    const legacyRaw = localStorage.getItem(LEGACY_CERT_KEY);
    if (legacyRaw) {
      const legacyLinks = JSON.parse(legacyRaw);
      defaults.certificates = defaults.certificates.map((cert) =>
        legacyLinks[cert.id] ? { ...cert, driveLink: legacyLinks[cert.id] } : cert
      );
    }
  } catch {
    return defaults;
  }
  return defaults;
}

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors in restricted storage environments
    }
  }, [data]);

  const actions = useMemo(
    () => ({
      updateProfile: (patch) =>
        setData((prev) => ({
          ...prev,
          profile: { ...prev.profile, ...patch },
        })),

      upsertProject: (project) =>
        setData((prev) => {
          const exists = prev.projects.some((item) => item.id === project.id);
          return {
            ...prev,
            projects: exists
              ? prev.projects.map((item) => (item.id === project.id ? project : item))
              : [project, ...prev.projects],
          };
        }),

      deleteProject: (id) =>
        setData((prev) => ({
          ...prev,
          projects: prev.projects.filter((item) => item.id !== id),
        })),

      upsertCertificate: (cert) =>
        setData((prev) => {
          const exists = prev.certificates.some((item) => item.id === cert.id);
          return {
            ...prev,
            certificates: exists
              ? prev.certificates.map((item) => (item.id === cert.id ? cert : item))
              : [cert, ...prev.certificates],
          };
        }),

      deleteCertificate: (id) =>
        setData((prev) => ({
          ...prev,
          certificates: prev.certificates.filter((item) => item.id !== id),
        })),

      upsertTimelineItem: (kind, item) =>
        setData((prev) => {
          const list = kind === 'education' ? prev.education : prev.experience;
          const exists = list.some((entry) => entry.id === item.id);
          const updated = exists
            ? list.map((entry) => (entry.id === item.id ? item : entry))
            : [item, ...list];
          return {
            ...prev,
            [kind === 'education' ? 'education' : 'experience']: updated,
          };
        }),

      deleteTimelineItem: (kind, id) =>
        setData((prev) => {
          const key = kind === 'education' ? 'education' : 'experience';
          return {
            ...prev,
            [key]: prev[key].filter((entry) => entry.id !== id),
          };
        }),

      importPortfolioJson: (parsed) => {
        if (!parsed || typeof parsed !== 'object') {
          throw new Error('Invalid JSON structure.');
        }
        const defaults = buildDefaultState();
        setData({
          profile: { ...defaults.profile, ...(parsed.profile || {}) },
          projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
          certificates: Array.isArray(parsed.certificates)
            ? parsed.certificates
            : defaults.certificates,
          experience: Array.isArray(parsed.experience)
            ? parsed.experience
            : defaults.experience,
          education: Array.isArray(parsed.education)
            ? parsed.education
            : defaults.education,
        });
      },

      resetAllData: () => {
        const defaults = buildDefaultState();
        setData(defaults);
        try {
          localStorage.removeItem(CMS_STORAGE_KEY);
          localStorage.removeItem(LEGACY_CERT_KEY);
        } catch {
          // Ignore storage error
        }
      },
    }),
    []
  );

  const value = useMemo(() => ({ ...data, ...actions }), [data, actions]);

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside a PortfolioProvider.');
  }
  return ctx;
}
