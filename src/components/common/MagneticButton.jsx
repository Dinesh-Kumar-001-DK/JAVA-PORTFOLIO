import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { cn } from '../../utils/cn';

export default function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  className = '',
  strength = 0.25,
  disabled = false,
  ariaLabel,
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReduced = usePrefersReducedMotion();

  const handleMouseMove = (event) => {
    if (prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setOffset({
      x: (event.clientX - centerX) * strength,
      y: (event.clientY - centerY) * strength,
    });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const baseClasses = cn(
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#323232] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#0f0f0f] disabled:cursor-not-allowed disabled:opacity-50',
    className
  );

  const motionProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: resetOffset,
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring', stiffness: 260, damping: 18, mass: 0.4 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={baseClasses} aria-label={ariaLabel}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClasses}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
