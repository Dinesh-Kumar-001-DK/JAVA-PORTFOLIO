import { motion } from 'framer-motion';
import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaJava,
  FaSitemap,
  FaUsers,
} from 'react-icons/fa6';
import {
  SiDocker,
  SiHtml5,
  SiIntellijidea,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPostman,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiVercel,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { FiServer } from 'react-icons/fi';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

const iconConfig = {
  java: { Icon: FaJava, color: '#f89820', bg: 'rgba(248, 152, 32, 0.12)' },
  springboot: { Icon: SiSpringboot, color: '#6db33f', bg: 'rgba(109, 179, 63, 0.12)' },
  spring: { Icon: SiSpring, color: '#6db33f', bg: 'rgba(109, 179, 63, 0.12)' },
  jpa: { Icon: FaDatabase, color: '#5b78f6', bg: 'rgba(91, 120, 246, 0.12)' },
  api: { Icon: FiServer, color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.12)' },
  react: { Icon: SiReact, color: '#61dafb', bg: 'rgba(97, 218, 251, 0.12)' },
  js: { Icon: SiJavascript, color: '#f7df1e', bg: 'rgba(247, 223, 30, 0.12)' },
  html: { Icon: SiHtml5, color: '#e34f26', bg: 'rgba(227, 79, 38, 0.12)' },
  css: { Icon: FaCss3Alt, color: '#264de4', bg: 'rgba(38, 77, 228, 0.14)' },
  mysql: { Icon: SiMysql, color: '#4479a1', bg: 'rgba(68, 121, 161, 0.14)' },
  mongodb: { Icon: SiMongodb, color: '#47a248', bg: 'rgba(71, 162, 72, 0.12)' },
  git: { Icon: FaGitAlt, color: '#f05032', bg: 'rgba(240, 80, 50, 0.12)' },
  postman: { Icon: SiPostman, color: '#ff6c37', bg: 'rgba(255, 108, 55, 0.12)' },
  intellij: { Icon: SiIntellijidea, color: '#fe315d', bg: 'rgba(254, 49, 93, 0.12)' },
  vscode: { Icon: VscVscode, color: '#007acc', bg: 'rgba(0, 122, 204, 0.14)' },
  docker: { Icon: SiDocker, color: '#2496ed', bg: 'rgba(36, 150, 237, 0.12)' },
  vercel: { Icon: SiVercel, color: '#ffffff', bg: 'rgba(255, 255, 255, 0.08)' },
  oop: { Icon: FaCode, color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.12)' },
  dsa: { Icon: FaSitemap, color: '#34d399', bg: 'rgba(52, 211, 153, 0.12)' },
  team: { Icon: FaUsers, color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.12)' },
};

export default function SkillCard({ skill }) {
  const { Icon, color, bg } = iconConfig[skill.iconKey] || iconConfig.oop;
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -4, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      className="bento-card group flex flex-col justify-between p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <motion.span
            whileHover={prefersReduced ? undefined : { rotate: [0, -8, 8, 0] }}
            transition={{ duration: 0.45 }}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110"
            style={{ backgroundColor: bg, color }}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </motion.span>
          <div>
            <h3 className="text-sm font-medium text-white sm:text-base">{skill.name}</h3>
            <p className="text-xs text-[#676767]">{skill.tag || skill.years}</p>
          </div>
        </div>
        <span className="text-sm font-semibold tabular-nums text-[#5b78f6]">
          {skill.level}%
        </span>
      </div>

      <div
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/8"
        role="progressbar"
        aria-valuenow={skill.level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
      >
        <motion.div
          initial={prefersReduced ? { width: `${skill.level}%` } : { width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color} 0%, #5b78f6 100%)`,
          }}
        />
      </div>
    </motion.div>
  );
}
