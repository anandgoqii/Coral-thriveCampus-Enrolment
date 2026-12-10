import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface ParentExperienceProps {
  lang: Language;
}

export const ParentExperience: React.FC<ParentExperienceProps> = ({ lang }) => {
  const t = CONTENT[lang];

  return (
    <section id="parents" className="border-t border-[#EAE1D2] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Parent & Child Photography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-xs">
              <EditorialImage
                src={ASSETS.parentHome}
                alt={t.parentSnapshot.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right: Illustrative Parent Weekly Snapshot Mockup */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div>
              <p className="text-xs font-semibold text-[#5A6478]">
                {t.parentSnapshot.disclaimer}
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-[#023E7A] sm:text-2xl">
                {t.parentSnapshot.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6478] sm:text-base">
                {t.parentSnapshot.subtitle}
              </p>

              <div className="mt-6 rounded-xl border border-[#EAE1D2] bg-[#F7F3EA] p-5">
                <h4 className="text-sm font-bold text-[#023E7A]">
                  {t.parentSnapshot.habitOverviewTitle}
                </h4>
                <div className="mt-4 space-y-3.5">
                  {t.parentSnapshot.habits.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                        <span className="font-medium text-[#1E2A3B]">{item.label}</span>
                        <span className="tabular-nums shrink-0 font-semibold text-[#2E9B70]">
                          {item.value}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                        <div
                          className="h-full rounded-full bg-[#2E9B70]"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5 rounded-xl border border-[#DCE5F0] bg-[#FAF7F2] px-4 py-3 text-xs font-medium text-[#5A6478]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0359AE]" aria-hidden="true" />
              <span>{t.parentSnapshot.consentNote}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
