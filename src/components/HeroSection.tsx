import React from 'react';
import { motion } from 'motion/react';
import { Flame, Sparkles } from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface HeroSectionProps {
  lang: Language;
  onStartEnrolment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onStartEnrolment }) => {
  const t = CONTENT[lang];
  const isRtl = lang === 'ar';

  return (
    <section
      id="top"
      className="relative flex min-h-[500px] items-center overflow-hidden bg-[#091E36] py-12 text-white sm:min-h-[560px] sm:py-16 lg:min-h-[600px] lg:py-20"
    >
      {/* Full-bleed Vivid Background Hero Photography */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <EditorialImage
          src={ASSETS.heroStudents}
          alt={t.hero.imageAlt}
          eager
          className={`h-full w-full object-cover object-[center_20%] sm:object-center ${
            isRtl ? '-scale-x-100' : ''
          }`}
        />

        {/* Mobile/Tablet balanced scrim so both the photo and white copy are clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#091E36]/70 via-[#091E36]/60 to-[#091E36]/75 lg:hidden" />

        {/* Desktop directional scrim: strong contrast behind copy on start side, open vivid photo on end side */}
        <div
          className={`hidden lg:block absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#091E36]/85 from-25% via-[#091E36]/55 via-55% to-[#091E36]/15'
              : 'bg-gradient-to-r from-[#091E36]/85 from-25% via-[#091E36]/55 via-55% to-[#091E36]/15'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl lg:col-span-7 xl:col-span-6"
          >
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#FCD34D] sm:text-sm">
              <span className="inline-block h-2 w-2 rounded-full bg-[#FB001F]" aria-hidden="true" />
              {t.hero.kicker}
            </p>

            <h1 className="text-balance whitespace-pre-line text-3xl font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-xs sm:text-4xl lg:text-[2.75rem] xl:text-[3.2rem]">
              {t.hero.headline}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F3EA]/95 sm:mt-5 sm:text-lg">
              {t.hero.leadBeforeStrong}
              <strong className="font-bold text-white">{t.hero.leadStrong}</strong>
              {t.hero.leadAfterStrong}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8">
              <button
                type="button"
                onClick={onStartEnrolment}
                className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-xl border border-white/20 bg-[#0359AE] px-6 py-3 text-sm font-bold text-white shadow-md transition-colors duration-150 hover:bg-[#02478C] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#091E36] sm:text-base"
              >
                {t.hero.enrolCta}
              </button>

              <a
                href="#know-programme"
                className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-xl border border-[#DCE5F0] bg-white/95 px-6 py-3 text-sm font-semibold text-[#023E7A] shadow-sm transition-colors duration-150 hover:bg-[#F3EBDD] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
              >
                {t.hero.knowCta}
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/25 pt-5 text-xs font-semibold text-[#F3EBDD] sm:mt-8">
              {t.hero.trustChips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </motion.div>

          {/* Desktop Photo-Side Floating Programme Indicators */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end lg:gap-3 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="flex items-center gap-3 rounded-xl border border-[#DCE5F0] bg-white/95 px-4 py-3 text-[#1E2A3B] shadow-md backdrop-blur-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F2F8F2] text-[#2E9B70]">
                <Flame className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#5A6478]">{t.hero.streakLabel}</p>
                <p className="tabular-nums text-sm font-bold text-[#023E7A]">
                  {t.hero.streakValue}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="flex items-center gap-3 rounded-xl border border-[#DCE5F0] bg-white/95 px-4 py-3 text-[#1E2A3B] shadow-md backdrop-blur-sm"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF8EB] text-[#F5A623]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#5A6478]">{t.hero.pointsLabel}</p>
                <p className="tabular-nums text-sm font-bold text-[#2E9B70]">
                  {t.hero.pointsValue}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
