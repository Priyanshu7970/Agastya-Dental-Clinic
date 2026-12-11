import React from 'react';
import { Calendar, Phone } from 'lucide-react';

export interface CtaBannerSectionProps {
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const CtaBannerSection: React.FC<CtaBannerSectionProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-14 sm:py-16 bg-linear-to-r from-[#051E33] via-[#082C49] to-[#0B3B60] text-white border-y border-[#68B044]/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid opacity-15 pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-24 w-80 h-80 rounded-full bg-[#68B044]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-24 w-80 h-80 rounded-full bg-[#64B5F6]/12 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8 relative">
        <div className="space-y-2 text-center lg:text-left max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Ready for a Healthier, Pain-Free Smile?
          </h2>
          <p className="text-[#EBF5FE]/85 text-sm sm:text-base leading-relaxed">
            Schedule your consultation today and receive a complimentary digital intraoral camera
            checkup with our senior MDS specialists.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0 w-full sm:w-auto">
          <button
            onClick={() => onOpenBooking()}
            className="px-6 py-3.5 rounded-2xl font-bold text-sm bg-[#68B044] hover:bg-[#589A38] text-white shadow-lg shadow-[#051E33]/40 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Visit Online</span>
          </button>
          <a
            href="tel:+919823012345"
            className="px-6 py-3.5 rounded-2xl font-bold text-sm bg-white/10 hover:bg-white/15 border border-[#64B5F6]/40 text-white transition-all flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#64B5F6]" />
            <span>Call +91 98230 12345</span>
          </a>
        </div>
      </div>
    </section>
  );
};