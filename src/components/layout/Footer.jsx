import { Link } from 'react-router-dom';
import { profileData } from '../../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-white/5 py-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-6 px-4 text-center sm:px-6">
        <Link
          to="/"
          className="text-2xl font-semibold tracking-tight text-white transition-opacity hover:opacity-85"
        >
          {profileData.brand}
        </Link>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {profileData.navLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-xs font-medium uppercase tracking-widest text-[#676767] transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-[#676767]">
          &copy; {year} {profileData.firstName} {profileData.lastName}{' '}
          <span className="text-[#5b78f6]">Crafted with React &amp; Tailwind CSS.</span>
        </p>
      </div>
    </footer>
  );
}
