import React, { useState } from 'react';
import { Star, ChevronDown, CheckCircle2 } from 'lucide-react';
import type { Testimonial, FAQItem } from '../types/dental';

export interface TestimonialsAndFaqSectionProps {
  testimonials: Testimonial[];
  faqs: FAQItem[];
}

export const TestimonialsAndFaq: React.FC<TestimonialsAndFaqSectionProps> = ({
  testimonials,
  faqs
}) => {
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? '');

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-amber-50 text-amber-700 border border-amber-200">
            4.9★ Rated Patient Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B3B60] tracking-tight">
            Loved by Patients Across Generations
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="bg-[#F4F8FB]/80 rounded-3xl p-6 border border-[#0B3B60]/12 flex flex-col justify-between hover:bg-white hover:border-[#68B044]/60 hover:shadow-[0_18px_36px_rgba(11,59,96,0.08)] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-400">{review.date}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#0B3B60]/10 flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-extrabold text-[#0B3B60]">{review.patientName}</div>
                  <div className="text-xs font-bold text-[#1D6FA5]">{review.treatment}</div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#68B044]/15 border border-[#68B044]/35 text-[#4B8A2B] shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-[#68B044]" />
                  Verified Visit
                </span>
              </div>
            </div>
          ))}
        </div>

        <div id="faq" className="max-w-3xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-[#EBF5FE] text-[#0B3B60] border border-[#64B5F6]/40">
              Have Questions?
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#0B3B60]">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'border-[#68B044] bg-[#EBF5FE]/50 shadow-2xs'
                      : 'border-[#0B3B60]/12 bg-white hover:border-[#64B5F6]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-base text-[#0B3B60]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#68B044]' : 'text-[#0B3B60]'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-[#0B3B60]/10 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};