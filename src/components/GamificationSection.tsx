import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, BookOpen, CheckCircle2, Circle, Flame, Gift, Sparkles } from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface GamificationSectionProps {
  lang: Language;
}

export const GamificationSection: React.FC<GamificationSectionProps> = ({ lang }) => {
  const t = CONTENT[lang];
  const [selectedCardId, setSelectedCardId] = useState<string>('points');
  const [completedMissions, setCompletedMissions] = useState<boolean[]>(() =>
    t.gamification.previewItems.map((m) => m.done)
  );

  const toggleMission = (index: number) => {
    setCompletedMissions((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const basePoints = 630;
  const missionPoints = completedMissions.reduce((sum, done, idx) => {
    if (!done) return sum;
    return sum + (idx === 0 || idx === 2 ? 15 : 20);
  }, 0);
  const totalSamplePoints = basePoints + missionPoints;

  const cardIcons: Record<string, React.ReactNode> = {
    points: <Sparkles className="h-5 w-5" aria-hidden="true" />,
    streaks: <Flame className="h-5 w-5" aria-hidden="true" />,
    badges: <Award className="h-5 w-5" aria-hidden="true" />,
    rewards: <Gift className="h-5 w-5" aria-hidden="true" />,
  };

  const iconPalette: Record<string, string> = {
    points: 'bg-[#F2F8F2] text-[#2E9B70]',
    streaks: 'bg-[#FFF8EB] text-[#D9820B]',
    badges: 'bg-[#E7F0FD] text-[#0359AE]',
    rewards: 'bg-[#FFF2F3] text-[#FB001F]',
  };

  return (
    <section
      id="how-it-works"
      className="border-t border-[#EAE1D2] bg-[#F3EBDD] py-16 text-[#1E2A3B] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <h2 className="text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl lg:text-4xl">
            {t.gamification.headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5A6478] sm:text-lg">
            {t.gamification.subhead}
          </p>
        </motion.div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 4 Verbatim Gamification Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {t.gamification.cards.map((card, idx) => {
              const isActive = selectedCardId === card.id;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setSelectedCardId(card.id)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`flex flex-col rounded-2xl border bg-white p-6 text-start shadow-xs transition-all duration-150 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] ${
                    isActive
                      ? 'border-[#0359AE] shadow-sm'
                      : 'border-[#DCE5F0] hover:border-[#0359AE]/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        iconPalette[card.id]
                      }`}
                    >
                      {cardIcons[card.id]}
                    </div>
                    <span className="tabular-nums text-xs font-bold text-[#5A6478]">
                      {card.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#023E7A]">{card.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A6478]">
                    {card.description}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Sample Student View */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col rounded-2xl border border-[#DCE5F0] bg-white p-6 text-[#1E2A3B] shadow-xs sm:p-7 lg:col-span-5"
          >
            <p className="text-[11px] font-semibold text-[#5A6478]">
              {t.gamification.previewLabel}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE5F0] pb-4">
              <p className="text-base font-bold text-[#023E7A]">{t.gamification.previewStudent}</p>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#F2F8F2] px-3 py-1 text-xs font-bold text-[#2E9B70] tabular-nums">
                  {lang === 'ar' ? `${totalSamplePoints} نقطة` : `${totalSamplePoints} pts`}
                </span>
                <span className="rounded-lg bg-[#FFF8EB] px-3 py-1 text-xs font-bold text-[#D9820B] tabular-nums">
                  {t.gamification.previewStreak}
                </span>
              </div>
            </div>

            <div className="mt-4 flex-1 space-y-2.5">
              {t.gamification.previewItems.map((item, idx) => {
                const isDone = completedMissions[idx];
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => toggleMission(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-start text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] sm:text-sm ${
                      isDone
                        ? 'border-[#2E9B70]/25 bg-[#F2F8F2]/80 text-[#1E2A3B]'
                        : 'border-[#DCE5F0] bg-[#FAF7F2] text-[#5A6478] hover:border-[#0359AE]/35'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {isDone ? (
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#2E9B70]"
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle
                          className="h-4 w-4 shrink-0 text-[#5A6478]/60"
                          aria-hidden="true"
                        />
                      )}
                      <span className={isDone ? 'font-medium' : ''}>{item.title}</span>
                    </span>
                    <span className="tabular-nums shrink-0 font-semibold text-[#2E9B70]">
                      {item.points}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 rounded-xl border border-[#EAE1D2] bg-[#F7F3EA] p-3.5 text-xs leading-relaxed text-[#5A6478]">
              {t.gamification.previewRewardNote}
            </p>
          </motion.div>
        </div>

        {/* Warm Sand Beige Closing Strip with Student Photography */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.45 }}
          className="mt-10 overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white/90 shadow-xs"
        >
          <div className="grid items-center md:grid-cols-12">
            <div className="aspect-video overflow-hidden bg-[#EAE1D2]/40 md:col-span-5 lg:col-span-4">
              <EditorialImage
                src={ASSETS.gamificationStudents}
                alt={t.gamification.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-6 text-start sm:px-8 md:col-span-7 lg:col-span-8">
              <div className="flex items-center gap-2.5 text-lg font-bold text-[#023E7A] sm:text-xl">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E7F0FD] text-[#0359AE]">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>{t.gamification.stripCloseTitle}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6478] sm:text-base">
                {t.gamification.stripCloseSub}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
