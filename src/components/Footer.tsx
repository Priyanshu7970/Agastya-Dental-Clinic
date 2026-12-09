import React from 'react';
import { Clock, Calendar, MapPin, Phone, Mail } from 'lucide-react';
import { Logo } from './Logo'; // Adjust path to your Logo component

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-[#062147] text-slate-200 pt-16 pb-24 sm:pb-14 border-t-4 border-[#00A1B8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#00A1B8]/25">
          
          {/* Brand Column - Adjusted container shape & size for stacked logo */}
          <div className="space-y-4">
            <a
              href="#"
              aria-label="Ragini Dental Clinic Home"
              className="bg-white inline-flex flex-col items-center justify-center px-6 py-4 rounded-3xl shadow-md ring-2 ring-[#00A1B8]/40 w-fit max-w-57.5 transition-transform hover:scale-[1.02]"
            >
              {/* Ensure your Logo component scales cleanly inside this container */}
              <div className="w-full flex justify-center">
                <Logo />
              </div>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              Dedicated to ethical, painless, and technology-driven dental care for children,
              adults, and seniors.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00A1B8]"></span>
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#treatments" className="hover:text-[#00A1B8] transition-colors">
                  Dental Treatments
                </a>
              </li>
              <li>
                <a href="#smile-preview" className="hover:text-[#00A1B8] transition-colors">
                  Digital Smile Preview
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#00A1B8] transition-colors">
                  Sterilization & Technology
                </a>
              </li>
              <li>
                <a href="#specialists" className="hover:text-[#00A1B8] transition-colors">
                  Our MDS Specialists
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#00A1B8] transition-colors">
                  FAQs & EMI Options
                </a>
              </li>
            </ul>
          </div>

          {/* Clinic Hours */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00A1B8]"></span>
              Clinic Hours
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#00A1B8] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Mon – Sat: 10:00 AM – 8:00 PM</div>
                  <div className="text-xs text-slate-300/80">All treatments & walk-ins</div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-semibold">Sunday: By Prior Appointment</div>
                  <div className="text-xs text-slate-300/80">Emergency & scheduled slots</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Visit Our Clinic */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00A1B8]"></span>
              Visit Our Clinic
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00A1B8] shrink-0 mt-1" />
                <span>
                  201, Ragini Medical Plaza, Main Commercial Avenue, Near City Center
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00A1B8] shrink-0" />
                <a href="tel:+919823012345" className="hover:text-[#00A1B8] transition-colors">
                  +91 98230 12345
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00A1B8] shrink-0" />
                <a href="mailto:care@raginidental.com" className="hover:text-[#00A1B8] transition-colors">
                  care@raginidental.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300/80">
          <p>© {new Date().getFullYear()} Ragini Dental Clinic. All rights reserved.</p>
          <p className="text-[#38BDF8]/90 font-medium">
            DCI Compliant Practice • 100% Class-B Sterilized Environment
          </p>
        </div>
      </div>
    </footer>
  );
};