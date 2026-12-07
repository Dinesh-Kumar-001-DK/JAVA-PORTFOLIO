import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import CornerArrow from '../common/CornerArrow';

export default function BentoCard({
  children,
  to,
  eyebrow,
  title,
  className = '',
  showArrow = true,
  floating = false,
  ariaLabel,
}) {
  const prefersReduced = usePrefersReducedMotion();

  const cardBody = (
    <>
      <div className="flex-1">{children}</div>
      {(eyebrow || title || showArrow) && (
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            {eyebrow && (
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#676767]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-1 text-xl font-medium tracking-tight text-white">
                {title}
              </h2>
            )}
          </div>
          {showArrow && <CornerArrow />}
        </div>
      )}
    </>
  );

  const motionHover = prefersReduced ? undefined : { y: -4 };
  const floatingAnim =
    floating && !prefersReduced
      ? {
          animate: { y: [0, -4, 0] },
          transition: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
        }
      : {};

  if (to) {
    return (
      <motion.div
        whileHover={motionHover}
        {...floatingAnim}
        className={cn('h-full', className)}
      >
        <Link
          to={to}
          aria-label={ariaLabel || title || 'Navigate to section'}
          className="bento-card group flex h-full flex-col justify-between p-6 sm:p-7"
        >
          {cardBody}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={motionHover}
      {...floatingAnim}
      className={cn('bento-card flex h-full flex-col justify-between p-6 sm:p-7', className)}
    >
      {cardBody}
    </motion.div>
  );
}
