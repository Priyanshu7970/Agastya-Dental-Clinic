import {
  ActivityIcon,
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Zap
} from 'lucide-react';
import type { Treatment, TreatmentCategory } from '../types/dental';

export interface TreatmentsSectionProps {
  treatments: Treatment[];
  selectedCategory: TreatmentCategory;
  onSelectCategory: (category: TreatmentCategory) => void;
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  treatments,
  selectedCategory,
  onSelectCategory,
  onOpenBooking
}) => {
  const filteredTreatments =
    selectedCategory === 'All'
      ? treatments
      : treatments.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="treatments"
      className="py-16 sm:py-24 bg-[#F4F8FB]/80 border-y border-[#0B3B60]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#EBF5FE] text-[#0B3B60] border border-[#64B5F6]/40">
            <Zap className="w-3.5 h-3.5 text-[#68B044]" />
            Specialized Clinical Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B3B60] tracking-tight">
            Comprehensive Dental Treatments Under One Roof
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            From gentle preventive checkups to advanced Swiss implants and invisible aligners,
            every procedure is engineered for maximum comfort.
          </p>
        </div>

        <div className="flex justify-center mt-8 mb-10">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-2xl bg-white border border-[#0B3B60]/12 shadow-2xs">
            {(['All', 'General', 'Cosmetic', 'Restorative'] as TreatmentCategory[]).map(
              (category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => onSelectCategory(category)}
                    className={`px-4 sm:px-5 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? 'bg-[#0B3B60] text-white shadow-2xs'
                        : 'text-[#0B3B60]/75 hover:text-[#0B3B60] hover:bg-[#F4F8FB]'
                    }`}
                  >
                    {category === 'All'
                      ? `All Treatments (${treatments.length})`
                      : `${category} Dentistry`}
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTreatments.map((treatment) => (
            <div
              key={treatment.id}
              className="group bg-white rounded-3xl border border-[#0B3B60]/12 p-6 shadow-2xs hover:shadow-[0_18px_36px_rgba(11,59,96,0.09)] hover:-translate-y-1 hover:border-[#68B044]/60 transition-all duration-300 flex flex-col justify-between relative"
            >
              {treatment.popular && (
                <span className="absolute top-5 right-5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-[#68B044]/15 text-[#4B8A2B] border border-[#68B044]/40">
                  Most Requested
                </span>
              )}

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#EBF5FE] text-[#0B3B60] group-hover:bg-[#0B3B60] group-hover:text-white transition-colors flex items-center justify-center border border-[#64B5F6]/30">
                    {treatment.category === 'Restorative' && <ActivityIcon className="w-5 h-5" />}
                    {treatment.category === 'Cosmetic' && <Sparkles className="w-5 h-5" />}
                    {treatment.category === 'General' && <HeartPulse className="w-5 h-5" />}
                  </div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#68B044]">
                    {treatment.category}
                  </span>
                </div>

                <h3 className="text-xl font-extrabold text-[#0B3B60] group-hover:text-[#082C49] transition-colors">
                  {treatment.title}
                </h3>
                <p className="text-xs font-bold text-[#1D6FA5] mt-0.5">{treatment.subtitle}</p>

                <div className="flex flex-wrap items-center gap-2 mt-3.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F4F8FB] text-[#0B3B60] border border-[#0B3B60]/10">
                    <Clock className="w-3.5 h-3.5 text-[#1D6FA5]" />
                    {treatment.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#68B044]/12 text-[#4B8A2B] border border-[#68B044]/35">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#68B044]" />
                    {treatment.painLevel}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mt-3.5">
                  {treatment.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3.5">
                  {treatment.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs font-semibold text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#68B044] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <button
                  onClick={() => onOpenBooking(`${treatment.title} (${treatment.subtitle})`)}
                  className="w-full py-3 px-4 rounded-2xl text-sm font-bold text-[#0B3B60] bg-[#EBF5FE] group-hover:bg-[#0B3B60] group-hover:text-white border border-[#64B5F6]/30 group-hover:border-[#0B3B60] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book This Treatment</span>
                  <ArrowRight className="w-4 h-4 text-[#68B044] group-hover:text-[#64B5F6] transition-colors" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};