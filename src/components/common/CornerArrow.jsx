import { FiArrowUpRight } from 'react-icons/fi';

export default function CornerArrow({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[#9f9f9f] transition-all duration-300 group-hover:border-white/30 group-hover:bg-white/10 group-hover:text-white ${className}`}
    >
      <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}
