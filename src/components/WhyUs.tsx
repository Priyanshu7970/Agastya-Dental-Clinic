import React from 'react';
import { Microscope, ShieldCheck, Sparkles, CreditCard, CheckCircle2 } from 'lucide-react';

export const WhyUsSection: React.FC = () => {
  return (
    <section
      id="why-us"
      className="py-16 sm:py-24 bg-[#F4F8FB]/75 border-t border-[#0B3B60]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#68B044]/15 text-[#4B8A2B] border border-[#68B044]/35">
            The Agastya Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B3B60] tracking-tight">
            Why Families Trust Agastya Dental Clinic
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Combining hospital-grade infection control, 3D digital precision, and transparent
            patient care for stress-free dental visits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {/* Card 1 */}
          <div className="md:col-span-3 p-6 sm:p-7 rounded-3xl bg-white border border-[#0B3B60]/12 shadow-2xs hover:shadow-[0_18px_36px_rgba(11,59,96,0.08)] hover:border-[#64B5F6] transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#0B3B60] text-white flex items-center justify-center mb-5 shadow-md shadow-[#0B3B60]/20">
                <Microscope className="w-6 h-6 text-[#64B5F6]" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B3B60] mb-2">
                Digital 3D X-Rays &amp; Intraoral Optical Scanners
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                90% lower radiation digital RVG imaging and mess-free 3D optical impressions
                deliver pinpoint diagnostics and ultra-accurate zirconia crowns without gag-inducing
                putty trays.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#0B3B60]">
              <CheckCircle2 className="w-4 h-4 text-[#1D6FA5] shrink-0" />
              <span>Instant Chairside HD Screen Visualization</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="md:col-span-3 p-6 sm:p-7 rounded-3xl bg-white border border-[#0B3B60]/12 shadow-2xs hover:shadow-[0_18px_36px_rgba(11,59,96,0.08)] hover:border-[#68B044]/60 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#68B044] text-white flex items-center justify-center mb-5 shadow-md shadow-[#68B044]/25">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B3B60] mb-2">
                7-Step European Class-B Autoclave Sterilization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every reusable instrument undergoes ultrasonic enzymatic bath cleaning and vacuum
                steam sterilization in individually barcoded pouches opened right in front of you.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-[#4B8A2B]">
              <CheckCircle2 className="w-4 h-4 text-[#68B044] shrink-0" />
              <span>100% Single-Use Disposables &amp; Spore-Tested Hygiene</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="md:col-span-3 p-6 sm:p-7 rounded-3xl bg-white border border-[#0B3B60]/12 shadow-2xs hover:shadow-[0_18px_36px_rgba(11,59,96,0.08)] hover:border-[#64B5F6] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#EBF5FE] text-[#0B3B60] border border-[#64B5F6]/40 flex items-center justify-center mb-5">
              <Sparkles className="w-6 h-6 text-[#1D6FA5]" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B3B60] mb-2">
              Painless Laser &amp; Computerized Anesthesia
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Soft-tissue diode lasers and micro-controlled numbing eliminate needle sting,
              bleeding, and sutures for anxious adults and kids alike.
            </p>
          </div>

          {/* Card 4 */}
          <div className="md:col-span-3 p-6 sm:p-7 rounded-3xl bg-white border border-[#0B3B60]/12 shadow-2xs hover:shadow-[0_18px_36px_rgba(11,59,96,0.08)] hover:border-[#68B044]/60 transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#68B044]/15 text-[#4B8A2B] border border-[#68B044]/35 flex items-center justify-center mb-5">
              <CreditCard className="w-6 h-6 text-[#68B044]" />
            </div>
            <h3 className="text-lg font-extrabold text-[#0B3B60] mb-2">
              Transparent Digital Estimates &amp; 0% EMI
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Receive an itemized treatment roadmap before starting, full cashless/reimbursement
              insurance paperwork, and 0% interest EMI options.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};