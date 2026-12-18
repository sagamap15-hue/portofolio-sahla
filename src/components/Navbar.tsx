import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skill', label: 'Skill' },
  { href: '#experience', label: 'Experience' },
  { href: '#project', label: 'Projects' },
  { href: '#galeri', label: 'Galeri' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-3 z-40 mx-auto max-w-5xl px-4">
      <div className="flex items-center justify-between gap-4 md:gap-8 rounded-full border-2 border-[#2F483E] bg-[#FCF8F9]/92 px-5 py-2.5 shadow-[3px_3px_0px_rgba(47,72,62,0.2)] backdrop-blur-md">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-marker italic font-semibold text-xl md:text-2xl tracking-tight text-[#2F483E] whitespace-nowrap shrink-0 hover:text-[#D97E9E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97E9E]"
        >
          Sahla.
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#2F483E] whitespace-nowrap shrink-0 hover:text-[#C56789] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-[#E8A2BA] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97E9E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#kontak"
            className="hidden md:inline-flex items-center justify-center rounded-full border-2 border-[#2F483E] bg-[#F5C2D3] px-4 py-1.5 text-sm font-semibold text-[#2F483E] whitespace-nowrap shrink-0 shadow-[2px_2px_0px_rgba(47,72,62,0.2)] hover:bg-[#FCE4EC] hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F483E]"
          >
            Say Hi!
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#2F483E] bg-[#DCEDE2] text-[#2F483E] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97E9E]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigasi mobile"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 rounded-3xl border-2 border-[#2F483E] bg-[#FCF8F9] p-4 shadow-[4px_4px_0px_rgba(47,72,62,0.2)] md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium text-[#2F483E] hover:bg-[#FCE4EC] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#kontak"
                  onClick={handleLinkClick}
                  className="sticker-btn flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#F5C2D3] px-4 py-2.5 text-base font-semibold text-[#2F483E]"
                >
                  Say Hi!
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
