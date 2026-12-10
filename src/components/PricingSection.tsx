import React from 'react';
import { motion } from 'motion/react';
import { Language } from '../types/programme';
import { CONTENT } from '../data/content';

interface PricingSectionProps {
  lang: Language;
  onStartEnrolment: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ lang, onStartEnrolment }) => {
  const t = CONTENT[lang];

  return (
    <section
      id="pricing"
      className="border-t border-[#EAE1D2] bg-[#F3EBDD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#DCE5F0] bg-white px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14"
        >
          <p className="text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
            {t.pricing.eyebrow}
          </p>

          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-[#023E7A] sm:text-4xl">
            {t.pricing.headline}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5A6478] sm:text-lg">
            {t.pricing.description}
          </p>

          <p className="mt-3 text-xs font-medium text-[#5A6478] sm:text-sm">
            {t.pricing.disclaimer}
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onStartEnrolment}
              className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-xl bg-[#0359AE] px-8 py-3.5 text-base font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#023E7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] focus-visible:ring-offset-2"
            >
              {t.pricing.cta}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
