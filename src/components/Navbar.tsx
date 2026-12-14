import {Menu, X} from 'lucide-react';
import {motion, useScroll, useSpring} from 'motion/react';
import React, {useEffect, useState} from 'react';
import {HOTEL_CONTACT, HOTEL_LOGO} from '../data/hotelData';

interface NavbarProps {
  onReserveClick: () => void;
}

const NAV_LINKS = [
  {label: 'Suites', href: '#rooms'},
  {label: 'Experience', href: '#story'},
  {label: 'Dining', href: '#amenities'},
  {label: 'Location', href: '#location'},
];

export const Navbar: React.FC<NavbarProps> = ({onReserveClick}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const {scrollYProgress} = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#042E2B]/95 backdrop-blur-md border-b border-[#D4AF37]/25 text-[#FAF5E8]'
          : 'bg-gradient-to-b from-[#042B28]/85 to-transparent text-[#FAF5E8]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5 lg:px-10">
        {/* Zone 1: Brand Emblem + Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <img
            src={HOTEL_LOGO}
            alt="Cavan Hotels logo"
            className="h-10 w-10 rounded-lg border border-[#D4AF37]/45 bg-[#053B38] object-cover shrink-0"
          />
          <span className="font-serif text-2xl font-semibold tracking-tight text-[#FAF5E8]">
            {HOTEL_CONTACT.brandName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-sm font-medium">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#EFE8D6]/90 transition-colors duration-150 hover:text-[#E5C76B] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4AF37] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#042B28] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E2BD53] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF5E8]"
          >
            Reserve Stay
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-md text-[#FAF5E8] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Gold Hairline */}
      <motion.div
        aria-hidden="true"
        style={{scaleX: smoothProgress, transformOrigin: '0% 50%'}}
        className="h-[2px] w-full bg-gradient-to-r from-[#D4AF37] via-[#F2D983] to-[#D4AF37]"
      />

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D4AF37]/25 bg-[#042E2B] px-6 py-5 text-[#FAF5E8]">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="flex min-h-[44px] items-center justify-between border-b border-white/10 py-2 text-base font-medium text-[#FAF5E8]"
              >
                <span>{item.label}</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReserveClick();
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#042B28] transition-colors hover:bg-[#E2BD53]"
            >
              Reserve Stay
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
