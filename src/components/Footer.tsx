import { Link } from 'react-router-dom';
import { NAV_LINKS, STUDIO_INFO } from '../data/koraData';

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#6B7280]">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-[#111827] font-semibold tracking-tight"
          >
            <span className="w-6 h-6 rounded-md bg-[#1F4E3D] text-white flex items-center justify-center text-xs font-semibold">
              K
            </span>
            {STUDIO_INFO.name}
          </Link>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          aria-label="Footer"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="hover:text-[#111827] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/legal"
            className="hover:text-[#111827] transition-colors"
          >
            Legal
          </Link>
        </nav>

        <a
          href={`mailto:${STUDIO_INFO.email}`}
          className="text-[#111827] font-medium hover:text-[#1F4E3D] transition-colors"
        >
          {STUDIO_INFO.email}
        </a>
      </div>
    </footer>
  );
}