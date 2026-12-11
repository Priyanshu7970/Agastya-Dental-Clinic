import React from 'react';
import { UserCheck, ArrowRight } from 'lucide-react';
import type { Dentist } from '../types/dental';

export interface SpecialistsSectionProps {
  dentists: Dentist[];
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const SpecialistsSection: React.FC<SpecialistsSectionProps> = ({
  dentists,
  onOpenBooking
}) => {
  return (
    <section
      id="specialists"
      className="py-16 sm:py-24 bg-[#EBF5FE]/65 border-y border-[#0B3B60]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white text-[#0B3B60] border border-[#64B5F6]/50 shadow-2xs">
            Clinical Leadership
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B3B60] tracking-tight">
            Meet Our Lead Dental Specialists
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Your smile is cared for by senior MDS post-graduate specialists with decades of
            combined surgical and aesthetic expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {dentists.map((doc) => (
            <div
              key={doc.id}
              className="group bg-white rounded-3xl p-6 sm:p-7 border border-[#0B3B60]/12 shadow-2xs hover:shadow-[0_18px_36px_rgba(11,59,96,0.09)] hover:border-[#68B044]/60 transition-all flex flex-col sm:flex-row gap-5 sm:gap-6 items-start"
            >
              <div
                className={`w-20 h-20 sm:w-22 sm:h-22 rounded-2xl shrink-0 flex flex-col items-center justify-center text-white font-black text-2xl shadow-md ${
                  doc.accentColor === 'blue'
                    ? 'bg-linear-to-br from-[#0B3B60] to-[#082C49] border border-[#64B5F6]/30 shadow-[#0B3B60]/20'
                    : 'bg-linear-to-br from-[#68B044] to-[#4B8A2B] border border-[#68B044]/40 shadow-[#68B044]/25'
                }`}
              >
                <span>{doc.initials}</span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#EBF5FE]/90 mt-0.5">
                  MDS
                </span>
              </div>

              <div className="space-y-3 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#68B044]/15 text-[#4B8A2B] border border-[#68B044]/35">
                    <UserCheck className="w-3.5 h-3.5 text-[#68B044]" />
                    {doc.dciReg}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EBF5FE] text-[#0B3B60] border border-[#64B5F6]/40">
                    {doc.experience}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0B3B60]">{doc.name}</h3>
                  <p className="text-sm font-bold text-[#1D6FA5]">{doc.role}</p>
                  <p className="text-xs font-semibold text-slate-500 mt-0.5">
                    {doc.qualifications}
                  </p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{doc.specialtyNote}</p>

                <div className="pt-2 border-t border-slate-100">
                  <button
                    onClick={() => onOpenBooking(`Consultation with ${doc.name}`)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B3B60] hover:text-[#4B8A2B] transition-colors cursor-pointer"
                  >
                    <span>
                      Book Consultation with {doc.name.split(' ')[0]} {doc.name.split(' ')[1]}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#68B044] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};