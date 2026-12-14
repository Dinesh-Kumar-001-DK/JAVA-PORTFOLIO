import { Link } from 'react-router-dom';
import { FiLock } from 'react-icons/fi';
import { usePortfolio } from '../../context/PortfolioContext';

export default function Footer() {
  const { profile } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-6 px-4 text-center sm:px-6">
        <Link
          to="/"
          className="text-2xl font-semibold tracking-tight text-white transition-opacity hover:opacity-85"
        >
          {profile.brand}
        </Link>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3"
        >
          {profile.navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-xs font-medium uppercase tracking-widest text-[#676767] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/admin"
            className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-widest text-[#676767] transition-colors hover:text-[#5b78f6]"
          >
            <FiLock className="h-3 w-3" aria-hidden="true" />
            Admin
          </Link>
        </nav>

        <p className="text-xs text-[#676767]">
          &copy; {year} {profile.firstName} {profile.lastName}{' '}
          <span className="text-[#5b78f6]">Crafted with React &amp; Tailwind CSS.</span>
        </p>
      </div>
    </footer>
  );
}
