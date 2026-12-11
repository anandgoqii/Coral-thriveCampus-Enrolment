import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Check,
  CheckCircle2,
  Droplets,
  Flame,
  MessageCircleHeart,
  Moon,
  RefreshCw,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface ParentExperienceProps {
  lang: Language;
}

export const ParentExperience: React.FC<ParentExperienceProps> = ({ lang }) => {
  const t = CONTENT[lang];
  const [promptIndex, setPromptIndex] = useState(0);

  const prompts = t.parentSnapshot.starterPrompts;
  const activePrompt = prompts[promptIndex % prompts.length];

  const handleCyclePrompt = () => {
    setPromptIndex((prev) => (prev + 1) % prompts.length);
  };

  const overviewIconMap = {
    habits: <CheckCircle2 className="h-5 w-5 text-[#2E9B70]" aria-hidden="true" />,
    streak: <Flame className="h-5 w-5 text-[#D9820B]" aria-hidden="true" />,
    achievements: <Award className="h-5 w-5 text-[#D9820B]" aria-hidden="true" />,
  } as const;

  const overviewSurfaceMap = {
    habits: 'bg-[#F2F8F2]',
    streak: 'bg-[#FFF8EB]',
    achievements: 'bg-[#FFF8EB]',
  } as const;

  const highlightIconMap = {
    badge: <Star className="h-4 w-4 text-[#D9820B]" aria-hidden="true" />,
    challenge: <Droplets className="h-4 w-4 text-[#2E9B70]" aria-hidden="true" />,
    routine: <Moon className="h-4 w-4 text-[#D9820B]" aria-hidden="true" />,
  } as const;

  const highlightSurfaceMap = {
    badge: 'bg-[#FFF8EB]',
    challenge: 'bg-[#F2F8F2]',
    routine: 'bg-[#FFF8EB]',
  } as const;

  return (
    <section
      id="parents"
      className="border-t border-[#EAE1D2] bg-[#F3EBDD] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold tracking-wider text-[#FB001F] sm:text-sm">
            {t.parentSnapshot.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-extrabold tracking-tight text-[#0359AE] sm:text-3xl lg:text-4xl">
            {t.parentSnapshot.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A6478] sm:text-lg">
            {t.parentSnapshot.subtitle}
          </p>
        </motion.div>

        {/* Unified White Weekly Parent Digest Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="mt-10 overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-sm"
        >
          {/* Digest Header with Supporting Small Parent-Child Image */}
          <div className="flex flex-col justify-between gap-4 border-b border-[#EAE1D2] bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
            <div className="flex items-center gap-4">
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#DCE5F0] bg-[#FAF7F2] sm:h-20 sm:w-28">
                <EditorialImage
                  src={ASSETS.parentHome}
                  alt={t.parentSnapshot.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-medium text-[#5A6478]">
                  {t.parentSnapshot.digestMeta}
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-[#023E7A] sm:text-xl">
                  {t.parentSnapshot.habitOverviewTitle}
                </h3>
                <p className="mt-0.5 text-xs font-semibold text-[#5A6478]">
                  {t.parentSnapshot.disclaimer}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8 p-6 sm:p-8">
            {/* A. Weekly Overview — 3 Compact Summary Cards */}
            <div className="grid gap-4 sm:grid-cols-3">
              {t.parentSnapshot.overview.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3.5 rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] p-4 sm:p-5"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${overviewSurfaceMap[item.id]}`}
                  >
                    {overviewIconMap[item.id]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#5A6478]">{item.label}</p>
                    <p className="mt-1 tabular-nums text-xl font-extrabold tracking-tight text-[#023E7A] sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5A6478]">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* B & C. Healthy Habits Progress + Weekly Highlights */}
            <div className="grid items-start gap-8 lg:grid-cols-12">
              {/* B. Healthy Habits Progress */}
              <div className="lg:col-span-7">
                <h4 className="text-base font-bold text-[#023E7A] sm:text-lg">
                  {t.parentSnapshot.habitsSectionTitle}
                </h4>

                <div className="mt-4 divide-y divide-[#EAE1D2] rounded-xl border border-[#EAE1D2] bg-[#FAF7F2]/65">
                  {t.parentSnapshot.habits.map((habit) => (
                    <div
                      key={habit.label}
                      className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5"
                    >
                      <span className="text-sm font-semibold text-[#1E2A3B]">
                        {habit.label}
                      </span>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <div
                          className="flex items-center gap-1.5"
                          aria-label={`${habit.label}: ${habit.value}`}
                        >
                          {Array.from({ length: habit.total }).map((_, dayIdx) => {
                            const filled = dayIdx < habit.completed;
                            return (
                              <span
                                key={dayIdx}
                                className={`flex h-6 w-6 items-center justify-center rounded-md border transition-colors ${
                                  filled
                                    ? 'border-[#2E9B70]/35 bg-[#2E9B70] text-white'
                                    : 'border-[#DCE5F0] bg-white text-transparent'
                                }`}
                              >
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              </span>
                            );
                          })}
                        </div>
                        <span className="tabular-nums w-12 shrink-0 text-end text-sm font-bold text-[#2E9B70]">
                          {habit.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* C. Weekly Highlights */}
              <div className="lg:col-span-5">
                <h4 className="text-base font-bold text-[#023E7A] sm:text-lg">
                  {t.parentSnapshot.highlightsSectionTitle}
                </h4>

                <div className="mt-4 space-y-3">
                  {t.parentSnapshot.highlights.map((highlight) => (
                    <div
                      key={highlight.id}
                      className="flex items-start gap-3 rounded-xl border border-[#EAE1D2] bg-[#FAF7F2]/75 p-4"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${highlightSurfaceMap[highlight.id]}`}
                      >
                        {highlightIconMap[highlight.id]}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#023E7A]">{highlight.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#5A6478]">
                          {highlight.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-2.5 text-[11px] font-medium text-[#5A6478]">
                  {t.parentSnapshot.highlightsNote}
                </p>
              </div>
            </div>

            {/* D. Optional Parent Conversation Starter */}
            <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#DCE5F0] bg-[#F7F3EA] p-5 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7F0FD] text-[#0359AE]">
                  <MessageCircleHeart className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0359AE]">
                    {t.parentSnapshot.starterSectionTitle}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-[#1E2A3B] sm:text-base">
                    “{activePrompt}”
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCyclePrompt}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#DCE5F0] bg-white px-4 py-2 text-xs font-semibold text-[#0359AE] transition-colors hover:border-[#0359AE]/40 hover:bg-[#FAF7F2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.parentSnapshot.nextPromptCta}</span>
              </button>
            </div>
          </div>

          {/* E. Compact Privacy Assurance */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE1D2] bg-[#FAF7F2]/80 px-6 py-3.5 text-xs text-[#5A6478] sm:px-8">
            <div className="flex items-center gap-2 font-medium">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#0359AE]" aria-hidden="true" />
              <span>{t.parentSnapshot.consentNote}</span>
            </div>
            <span className="text-[11px] font-medium text-[#5A6478]">
              {t.parentSnapshot.disclaimer}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
