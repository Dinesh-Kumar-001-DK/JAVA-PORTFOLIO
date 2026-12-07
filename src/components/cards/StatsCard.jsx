import { motion } from 'framer-motion';
import AnimatedCounter from '../common/AnimatedCounter';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export default function StatsCard({ stats }) {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <div className="bento-card grid h-full grid-cols-1 gap-4 p-5 sm:grid-cols-3 sm:p-6">
      {stats.map((stat) => (
        <motion.div
          key={stat.id}
          whileHover={prefersReduced ? undefined : { y: -3, scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="flex flex-col items-center justify-center rounded-[22px] border border-white/6 bg-gradient-to-b from-white/[0.04] to-transparent px-4 py-7 text-center transition-colors hover:border-white/15"
        >
          <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <AnimatedCounter
              value={stat.value}
              decimals={stat.decimals || 0}
              prefix={stat.prefix}
              suffix={stat.suffix}
              padZero={stat.padZero}
            />
          </div>
          <p className="mt-2.5 text-[11px] font-medium uppercase leading-snug tracking-wider text-[#676767]">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
