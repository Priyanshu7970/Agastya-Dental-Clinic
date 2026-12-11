import {
  AlertCircle,
  ArrowRight,
  Award,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope
} from 'lucide-react';
import type { BookingFormData } from '../types/dental';
import { TREATMENTS } from '../data/dataDental';

export interface HeroSectionProps {
  formData: BookingFormData;
  setFormData: React.Dispatch<React.SetStateAction<BookingFormData>>;
  formError: string;
  tomorrowIso: string;
  onOpenBooking: (treatmentTitle?: string) => void;
  onSubmitBooking: (e: React.SubmitEvent, source: 'inline' | 'modal') => void;
}

export const Hero: React.FC<HeroSectionProps> = ({
  formData,
  setFormData,
  formError,
  tomorrowIso,
  onOpenBooking,
  onSubmitBooking
}) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-linear-to-b from-[#F4F8FB] via-[#EBF5FE]/65 to-white pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-[#0B3B60]/10"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-dot-grid opacity-65 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-120 h-120 rounded-full bg-linear-to-tr from-[#0B3B60]/12 to-[#64B5F6]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-[#68B044]/12 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#68B044]/40 shadow-2xs text-xs sm:text-sm font-bold text-[#0B3B60]">
              <span className="flex h-2 w-2 rounded-full bg-[#68B044]" />
              <span>ISO-Certified Multi-Specialty Dental &amp; Implant Center</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-tight text-[#0B3B60] leading-[1.08]">
              Advanced, Pain-Free Dentistry for Your{' '}
              <span className="bg-linear-to-r from-[#0B3B60] via-[#1D6FA5] to-[#68B044] bg-clip-text text-transparent">
                Healthiest Smile
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Welcome to <strong className="font-bold text-[#0B3B60]">Agastya Dental Clinic</strong>
              —where 3D intraoral scanners, single-sitting painless root canals, and European
              Class-B sterilization come together for stress-free family care.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                onClick={() => onOpenBooking('Free Consultation & Digital Checkup')}
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-white bg-linear-to-r from-[#0B3B60] to-[#082C49] hover:from-[#082C49] hover:to-[#051E33] border border-[#68B044]/40 shadow-lg shadow-[#0B3B60]/20 hover:shadow-xl transition-all cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5 text-[#68B044]" />
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4 text-[#64B5F6] group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#smile-preview"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-[#0B3B60] bg-white/95 backdrop-blur-md hover:bg-[#EBF5FE]/60 border border-[#0B3B60]/15 hover:border-[#68B044] shadow-2xs transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#68B044]" />
                <span>Try Smile Simulator</span>
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#0B3B60]/10 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-200/70">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0B3B60]">4.9★ Google Rating</div>
                  <div className="text-xs font-medium text-slate-500">1,200+ Happy Patients</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#0B3B60]/10 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#EBF5FE] text-[#0B3B60] flex items-center justify-center shrink-0 border border-[#64B5F6]/40">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0B3B60]">15+ Years Legacy</div>
                  <div className="text-xs font-medium text-slate-500">MDS Specialist Team</div>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-[#0B3B60]/10 shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-[#68B044]/12 text-[#529132] flex items-center justify-center shrink-0 border border-[#68B044]/35">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-[#0B3B60]">100% Sterilized</div>
                  <div className="text-xs font-medium text-slate-500">Class-B Autoclave</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Priority Appointment Card */}
          <div className="lg:col-span-5 relative space-y-5">
            <div className="hidden sm:flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg shadow-[#0B3B60]/10 border border-[#68B044]/35 absolute -top-4 -right-2 z-10 animate-float-slow">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#68B044] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#68B044]"></span>
              </span>
              <div>
                <div className="text-xs font-extrabold text-[#0B3B60]">Same-Day Slots Open</div>
                <div className="text-[11px] font-medium text-slate-500">Zero-Waiting Priority Desk</div>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(11,59,96,0.14)] border border-[#0B3B60]/12 overflow-hidden">
              <div className="bg-linear-to-r from-[#0B3B60] via-[#093252] to-[#06243B] px-6 py-5 text-white relative overflow-hidden">
                <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-[#68B044]/20 blur-xl pointer-events-none" />
                <div className="flex items-center justify-between relative">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest font-bold text-[#64B5F6]">
                      Priority Appointment Desk
                    </span>
                    <h2 className="text-xl font-extrabold mt-0.5">Book Your Dental Visit</h2>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-[#68B044]/40">
                    <Stethoscope className="w-5 h-5 text-[#68B044]" />
                  </div>
                </div>
              </div>

              <form onSubmit={(e) => onSubmitBooking(e, 'inline')} className="p-5 sm:p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B3B60] mb-1.5">
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Rohan Deshpande"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F8FB]/80 border border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B60] focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[#0B3B60] mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F8FB]/80 border border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B60] transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0B3B60] mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={tomorrowIso}
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F4F8FB]/80 border border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B60] transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B3B60] mb-1.5">
                    Select Treatment / Concern
                  </label>
                  <select
                    value={formData.treatment}
                    onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F4F8FB]/80 border border-slate-200 text-sm font-medium text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B60] transition-all"
                  >
                    <option value="Free Consultation & Digital Checkup">
                      Free Consultation &amp; Digital Checkup
                    </option>
                    {TREATMENTS.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title} ({t.subtitle})
                      </option>
                    ))}
                    <option value="Emergency Toothache Relief">Emergency Toothache Relief</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B3B60] mb-1.5">
                    Preferred Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { label: 'Morning', val: 'Morning (10 AM - 1 PM)' },
                        { label: 'Afternoon', val: 'Afternoon (1 PM - 5 PM)' },
                        { label: 'Evening', val: 'Evening (5 PM - 8 PM)' }
                      ] as const
                    ).map((slot) => (
                      <button
                        key={slot.val}
                        type="button"
                        onClick={() => setFormData({ ...formData, timeSlot: slot.val })}
                        className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          formData.timeSlot === slot.val
                            ? 'bg-[#0B3B60] border-[#0B3B60] text-white shadow-2xs'
                            : 'bg-[#F4F8FB]/80 border-slate-200 text-[#0B3B60]/80 hover:bg-white hover:border-[#68B044]/60'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>

                {formError && (
                  <div className="flex items-center gap-2 text-xs font-semibold text-red-700 bg-red-50 px-3.5 py-2.5 rounded-xl border border-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-linear-to-r from-[#0B3B60] to-[#082C49] hover:from-[#082C49] hover:to-[#051E33] border border-[#68B044]/40 shadow-lg shadow-[#0B3B60]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Confirm Instant Appointment</span>
                  <ArrowRight className="w-4 h-4 text-[#64B5F6]" />
                </button>

                <p className="text-[11px] text-center font-medium text-slate-500 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#68B044]" />
                  <span>Zero booking fees • Instant Digital Pass &amp; WhatsApp alert</span>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};