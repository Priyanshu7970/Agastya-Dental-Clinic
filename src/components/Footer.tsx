import React from 'react';
import { Clock, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from './Logo';

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-[#051E33] text-[#EBF5FE]/85 pt-14 pb-24 sm:pb-12 border-t-4 border-[#68B044]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-[#64B5F6]/20">
          {/* Brand Column — Scaled Circular Emblem Filling the Frame */}
          <div className="space-y-4">
            <a
              href="#"
              aria-label="Agastya Dental Clinic Home"
              className="group bg-white inline-flex items-center justify-center w-26 h-26 rounded-full overflow-hidden shadow-lg shadow-[#02101C]/40 ring-2 ring-[#68B044]/70 hover:ring-[#68B044] transition-all hover:scale-[1.03]"
            >
              <Logo className="w-full h-full object-contain scale-145 group-hover:scale-150 transition-transform duration-300" />
            </a>
            <p className="text-sm text-[#EBF5FE]/80 leading-relaxed max-w-xs">
              Dedicated to ethical, painless, and technology-driven dental care for children,
              adults, and seniors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#68B044]"></span>
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#treatments" className="hover:text-[#68B044] transition-colors">
                  Dental Treatments
                </a>
              </li>
              <li>
                <a href="#smile-preview" className="hover:text-[#68B044] transition-colors">
                  Digital Smile Preview
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#68B044] transition-colors">
                  Sterilization &amp; Technology
                </a>
              </li>
              <li>
                <a href="#specialists" className="hover:text-[#68B044] transition-colors">
                  Our MDS Specialists
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#68B044] transition-colors">
                  FAQs &amp; EMI Options
                </a>
              </li>
            </ul>
          </div>

          {/* Clinic Hours */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#68B044]"></span>
              Clinic Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#68B044] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Mon – Sat: 10:00 AM – 8:00 PM</div>
                  <div className="text-xs text-[#EBF5FE]/65">All treatments &amp; walk-ins</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#64B5F6] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Sunday: By Prior Appointment</div>
                  <div className="text-xs text-[#EBF5FE]/65">Emergency &amp; scheduled slots</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Visit Our Clinic */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#68B044]"></span>
              Visit Our Clinic
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#68B044] shrink-0 mt-1" />
                <span>
                  201, Agastya Medical Plaza, Main Commercial Avenue, Near City Center
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#68B044] shrink-0" />
                <a href="tel:+919823012345" className="hover:text-[#68B044] transition-colors">
                  +91 98230 12345
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#68B044] shrink-0" />
                <a
                  href="mailto:care@agastyadental.com"
                  className="hover:text-[#68B044] transition-colors"
                >
                  care@agastyadental.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar — Extra right padding avoids overlap with floating WhatsApp / Book buttons */}
        <div className="pt-6 pr-24 sm:pr-44 lg:pr-56 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EBF5FE]/70">
          <p>© {new Date().getFullYear()} Agastya Dental Clinic. All rights reserved.</p>
          <p className="text-[#64B5F6] font-medium text-center sm:text-right">
            DCI Compliant Practice • 100% Class-B Sterilized Environment
          </p>
        </div>
      </div>
    </footer>
  );
};