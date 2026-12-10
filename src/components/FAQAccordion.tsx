import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Language } from '../types/programme';
import { CONTENT } from '../data/content';

interface FAQAccordionProps {
  lang: Language;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ lang }) => {
  const t = CONTENT[lang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="border-t border-[#EAE1D2] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
            {t.faqs.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl lg:text-4xl">
            {t.faqs.headline}
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#DCE5F0] rounded-2xl border border-[#DCE5F0] bg-white shadow-xs">
          {t.faqs.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-[#F7F3EA]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0359AE]"
                >
                  <span className="text-base font-semibold text-[#023E7A]">{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0359AE] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#FB001F]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-sm leading-relaxed text-[#5A6478] sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
