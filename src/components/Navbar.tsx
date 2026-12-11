import React from 'react';
import { Phone, Calendar, ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';

export interface NavbarProps {
  scrolled: boolean;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  scrolled,
  mobileMenuOpen,
  setMobileMenuOpen,
  onOpenBooking
}) => {
  const navLinks = [
    { label: 'Treatments', href: '#treatments' },
    { label: 'Smile Preview', href: '#smile-preview' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Specialists', href: '#specialists' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-[0_6px_24px_rgb(11,59,96,0.07)] border-b border-[#0B3B60]/10 py-2'
          : 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Clean Full-Bleed Badge (No duplicate outer ring or repeated text) */}
        <a
          href="#"
          aria-label="Agastya Dental Clinic Home"
          className="group flex items-center gap-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#68B044]"
        >
          <div
            className={`transition-all duration-300 shrink-0 flex items-center justify-center ${
              scrolled ? 'w-12 h-12' : 'w-14 h-14'
            }`}
          >
            {/* Tip: Ensure <Logo /> doesn't have extra outer whitespace/padding inside its viewBox */}
            <Logo className="w-full h-full object-contain scale-110 group-hover:scale-115 transition-transform duration-300" />
          </div>
        </a>

        {/* Tighter, Balanced Pill Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 bg-[#F4F8FB] p-1 rounded-full border border-[#0B3B60]/10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-[13px] font-semibold text-[#0B3B60]/80 hover:text-[#0B3B60] hover:bg-white hover:shadow-xs transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Compact, Height-Matched Action Buttons */}
        <div className="hidden md:flex items-center gap-2.5">
          <a
            href="tel:+919823012345"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold bg-[#EBF5FE] text-[#0B3B60] border border-[#64B5F6]/50 hover:bg-[#0B3B60] hover:text-white transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#68B044] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#68B044]"></span>
            </span>
            <Phone className="w-3.5 h-3.5 text-[#68B044]" />
            <span>Emergency: +91 98230 12345</span>
          </a>

          <button
            onClick={() => onOpenBooking()}
            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-white bg-linear-to-r from-[#0B3B60] to-[#082C49] hover:from-[#082C49] hover:to-[#051E33] border border-[#68B044]/40 shadow-sm shadow-[#0B3B60]/20 hover:shadow-md transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-[#68B044]" />
            <span>Book Visit</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#64B5F6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="tel:+919823012345"
            aria-label="Emergency Call"
            className="p-2 rounded-full bg-[#EBF5FE] text-[#0B3B60] border border-[#64B5F6]/50"
          >
            <Phone className="w-4 h-4 text-[#68B044]" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-xl text-[#0B3B60] hover:bg-[#F4F8FB] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-[#0B3B60]/10 px-4 pt-3 pb-5 space-y-3 shadow-2xl">
          <div className="flex flex-col space-y-1 text-base font-semibold text-[#0B3B60]/85">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl hover:bg-[#EBF5FE] hover:text-[#0B3B60]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 rounded-xl font-bold text-white bg-[#0B3B60] hover:bg-[#082C49] border border-[#68B044]/40 flex items-center justify-center gap-2 shadow-md"
            >
              <Calendar className="w-4 h-4 text-[#68B044]" />
              <span>Book Appointment Now</span>
            </button>
            <a
              href="tel:+919823012345"
              className="w-full py-2.5 rounded-xl font-bold text-[#0B3B60] bg-[#EBF5FE] border border-[#64B5F6]/50 flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#68B044]" />
              <span>Emergency Care: +91 98230 12345</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};