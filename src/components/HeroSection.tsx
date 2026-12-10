import React from 'react';
import { motion } from 'motion/react';
import { Flame, Sparkles } from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { BrandMark, ThriveCampusMark } from './BrandMark';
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
      className="relative overflow-hidden bg-[#F3EBDD] py-12 text-[#1E2A3B] sm:py-16 lg:py-22"
    >
      {/* Soft decorative Sand Beige accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -end-24 h-80 w-80 rounded-full bg-[#EAE1D2]/80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -start-24 h-72 w-72 rounded-full bg-[#EAE1D2]/70 blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            {/* Co-brand visual identity */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <BrandMark className="h-7 w-7" />
                <span className="text-xs font-bold text-[#023E7A] sm:text-sm">
                  {t.brand.schoolName}
                </span>
              </div>
              <span className="text-sm font-bold text-[#FB001F]" aria-hidden="true">
                ×
              </span>
              <div className="flex items-center gap-2">
                <ThriveCampusMark className="h-7 w-7" />
                <span className="text-xs font-bold text-[#1E2A3B] sm:text-sm">
                  GOQii <span className="text-[#2E9B70]">thrive</span>
                  <span className="text-[#0359AE]">Campus</span>
                </span>
              </div>
            </div>

            <p className="mb-3 text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
              {t.hero.kicker}
            </p>

            <h1 className="text-balance whitespace-pre-line text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1E2A3B] sm:text-5xl lg:text-[3.35rem]">
              {t.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5A6478] sm:text-lg">
              {t.hero.leadBeforeStrong}
              <strong className="font-bold text-[#023E7A]">{t.hero.leadStrong}</strong>
              {t.hero.leadAfterStrong}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartEnrolment}
                className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-xl bg-[#0359AE] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors duration-150 hover:bg-[#023E7A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] focus-visible:ring-offset-2 sm:text-base"
              >
                {t.hero.enrolCta}
              </button>

              <a
                href="#know-programme"
                className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-xl border border-[#DCE5F0] bg-white px-6 py-3 text-sm font-semibold text-[#023E7A] shadow-xs transition-colors duration-150 hover:border-[#0359AE]/40 hover:bg-[#F7F3EA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] sm:text-base"
              >
                {t.hero.knowCta}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1E2A3B]/10 pt-5 text-xs font-semibold text-[#5A6478]">
              {t.hero.trustChips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          </motion.div>

          {/* Right Lifestyle Photography Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col lg:col-span-6"
          >
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm sm:min-h-[430px]">
              <EditorialImage
                src={ASSETS.heroStudents}
                alt={t.hero.imageAlt}
                eager
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E2A3B]/30 via-transparent to-transparent"
              />

              {/* Restrained Floating thriveCampus Programme Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                className={`absolute top-4 ${
                  isRtl ? 'left-4' : 'right-4'
                } flex items-center gap-3 rounded-xl border border-[#DCE5F0] bg-white/95 px-4 py-3 text-[#1E2A3B] shadow-sm backdrop-blur-sm`}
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
                transition={{ duration: 0.45, delay: 0.35 }}
                className={`absolute bottom-4 ${
                  isRtl ? 'right-4' : 'left-4'
                } flex items-center gap-3 rounded-xl border border-[#DCE5F0] bg-white/95 px-4 py-3 text-[#1E2A3B] shadow-sm backdrop-blur-sm`}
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
          </motion.div>
        </div>
      </div>
    </section>
  );
};
