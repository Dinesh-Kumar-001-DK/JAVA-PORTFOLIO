import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CornerArrow from '../common/CornerArrow';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function CtaCard({ className = '' }) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <motion.div
      whileHover={prefersReduced ? undefined : { y: -4 }}
      className={`h-full ${className}`}
    >
      <Link
        to="/contact"
        aria-label="Let's work together - Go to contact page"
        className="bento-card group relative flex h-full flex-col justify-end overflow-hidden p-7 sm:p-8"
      >
        {/* Decorative hanging 4-point star matching reference layout */}
        <svg
          width="36"
          height="74"
          viewBox="0 0 36 74"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="absolute left-7 top-0 text-white/30 transition-colors duration-300 group-hover:text-[#5b78f6]"
        >
          <line x1="18" y1="0" x2="18" y2="38" stroke="currentColor" strokeWidth="1.2" />
          <path
            d="M18 36L20.8 49.2L34 52L20.8 54.8L18 68L15.2 54.8L2 52L15.2 49.2L18 36Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        <div className="mt-14 flex items-end justify-between gap-4">
          <h2 className="text-3xl font-medium leading-tight tracking-tight text-white sm:text-4xl">
            Let&apos;s <br />
            work <span className="text-[#5b78f6]">together.</span>
          </h2>
          <CornerArrow />
        </div>
      </Link>
    </motion.div>
  );
}
