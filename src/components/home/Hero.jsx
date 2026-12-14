import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PortraitArtwork from '../../assets/PortraitArtwork';
import CornerArrow from '../common/CornerArrow';
import { usePortfolio } from '../../context/PortfolioContext';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function Hero() {
  const { profile } = usePortfolio();
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="h-full"
    >
      <Link
        to="/about"
        aria-label={`About ${profile.firstName} ${profile.lastName}`}
        className="bento-card group relative flex h-full flex-col items-start gap-7 overflow-hidden p-7 sm:flex-row sm:items-center sm:p-9"
      >
        {/* Subtle animated ambient corner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#5b78f6]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
        />

        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full shrink-0 sm:w-52"
        >
          <PortraitArtwork className="h-52 w-full sm:h-56 sm:w-52" />
        </motion.div>

        <div className="relative z-10 flex h-full flex-1 flex-col justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#5b78f6]">
              {profile.role}
            </p>
            <h1 className="mt-2 text-3xl font-medium leading-[1.15] tracking-tight text-white sm:text-4xl">
              {profile.firstName}
              <br />
              {profile.lastName}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#9f9f9f]">
              {profile.shortBio}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            {profile.resumeUrl ? (
              <span className="rounded-full border border-[#5b78f6]/35 bg-[#5b78f6]/10 px-3 py-1 text-[11px] font-medium text-[#8fa4ff]">
                Resume Attached
              </span>
            ) : (
              <span />
            )}
            <CornerArrow />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
