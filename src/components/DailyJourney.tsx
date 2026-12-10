import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BedDouble,
  Check,
  CheckCircle2,
  Droplets,
  Flame,
  Footprints,
  HeartHandshake,
  MessageCircleHeart,
  Moon,
  Smile,
  Sparkles,
  Sun,
  Users,
  Utensils,
  Wind,
} from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface DailyJourneyProps {
  lang: Language;
}

interface StageScreenProps {
  stageId: string;
  lang: Language;
  previewLabel: string;
}

const StageAppScreen: React.FC<StageScreenProps> = ({ stageId, lang, previewLabel }) => {
  const isAr = lang === 'ar';
  const [selectedMood, setSelectedMood] = useState<number>(1);
  const [checkedMorning, setCheckedMorning] = useState<boolean>(true);
  const [schoolLogs, setSchoolLogs] = useState<boolean[]>([true, true, true, false]);

  const toggleSchoolLog = (idx: number) => {
    setSchoolLogs((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const renderScreenBody = () => {
    switch (stageId) {
      case 'morning':
        return (
          <div className="space-y-3">
            {/* App Top Bar */}
            <div className="flex items-center justify-between border-b border-[#EAE1D2] pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FFF8EB] text-[#D9820B]">
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold text-[#023E7A]">
                  {isAr ? 'الصباح · 06:45 ص' : 'Morning · 6:45 AM'}
                </span>
              </div>
              <span className="rounded-md bg-[#F2F8F2] px-2 py-0.5 text-[11px] font-bold text-[#2E9B70] tabular-nums">
                {isAr ? 'سلسلة 12 يوماً' : '12d streak'}
              </span>
            </div>

            {/* Today's Points Target */}
            <div className="rounded-xl bg-[#F7F3EA] p-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-[#5A6478]">
                  {isAr ? 'هدف النقاط اليوم' : "Today's points target"}
                </span>
                <span className="font-bold text-[#023E7A] tabular-nums">
                  {checkedMorning ? (isAr ? '15 / 60 نقطة' : '15 / 60 pts') : isAr ? '0 / 60 نقطة' : '0 / 60 pts'}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-[#2E9B70] transition-all duration-300"
                  style={{ width: checkedMorning ? '28%' : '6%' }}
                />
              </div>
            </div>

            {/* Wake-up & Sleep Check-in */}
            <button
              type="button"
              onClick={() => setCheckedMorning((prev) => !prev)}
              className={`flex w-full items-center justify-between gap-2.5 rounded-xl border p-3 text-start transition-colors ${
                checkedMorning
                  ? 'border-[#2E9B70]/35 bg-[#F2F8F2]/80'
                  : 'border-[#DCE5F0] bg-[#FAF7F2]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    checkedMorning ? 'bg-[#2E9B70] text-white' : 'bg-[#EAE1D2] text-[#5A6478]'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#023E7A]">
                    {isAr ? 'الاستيقاظ والنوم' : 'Wake-up & sleep'}
                  </p>
                  <p className="text-[11px] text-[#5A6478]">
                    {isAr ? '8 ساعات · 6:30 ص' : '8h sleep · 6:30 AM'}
                  </p>
                </div>
              </div>
              <span className="shrink-0 text-xs font-bold text-[#2E9B70] tabular-nums">
                {isAr ? '+15 نقطة' : '+15 pts'}
              </span>
            </button>

            {/* Streak Badge Strip */}
            <div className="flex items-center justify-between rounded-xl border border-[#EAE1D2] bg-white px-3 py-2">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                <span className="text-[11px] font-semibold text-[#1E2A3B]">
                  {isAr ? 'حافظ على السلسلة اليوم' : 'Keep your streak going'}
                </span>
              </div>
              <Sparkles className="h-3.5 w-3.5 text-[#0359AE]" aria-hidden="true" />
            </div>
          </div>
        );

      case 'school': {
        const items = isAr
          ? [
              { label: 'شرب الماء', pts: '+10', icon: Droplets, color: 'text-[#0359AE] bg-[#E7F0FD]' },
              { label: 'الوجبات بوقتها', pts: '+10', icon: Utensils, color: 'text-[#2E9B70] bg-[#F2F8F2]' },
              { label: 'الحركة', pts: '+10', icon: Footprints, color: 'text-[#D9820B] bg-[#FFF8EB]' },
              { label: 'تنفّس 3 د', pts: '+15', icon: Wind, color: 'text-[#0359AE] bg-[#E7F0FD]' },
            ]
          : [
              { label: 'Water', pts: '+10', icon: Droplets, color: 'text-[#0359AE] bg-[#E7F0FD]' },
              { label: 'Meals', pts: '+10', icon: Utensils, color: 'text-[#2E9B70] bg-[#F2F8F2]' },
              { label: 'Movement', pts: '+10', icon: Footprints, color: 'text-[#D9820B] bg-[#FFF8EB]' },
              { label: '3-min breath', pts: '+15', icon: Wind, color: 'text-[#0359AE] bg-[#E7F0FD]' },
            ];

        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#EAE1D2] pb-2.5">
              <span className="text-xs font-bold text-[#023E7A]">
                {isAr ? 'تسجيلات اليوم الدراسي' : 'School day check-ins'}
              </span>
              <span className="rounded-md bg-[#F2F8F2] px-2 py-0.5 text-[11px] font-bold text-[#2E9B70] tabular-nums">
                {isAr ? '+35 نقطة' : '+35 pts'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {items.map((item, idx) => {
                const Icon = item.icon;
                const active = schoolLogs[idx];
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => toggleSchoolLog(idx)}
                    className={`flex flex-col justify-between rounded-xl border p-2.5 text-start transition-colors ${
                      active
                        ? 'border-[#2E9B70]/35 bg-[#F2F8F2]/65'
                        : 'border-[#DCE5F0] bg-[#FAF7F2]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg ${item.color}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      {active && (
                        <CheckCircle2 className="h-4 w-4 text-[#2E9B70]" aria-hidden="true" />
                      )}
                    </div>
                    <div className="mt-2">
                      <p className="text-[11px] font-bold text-[#023E7A]">{item.label}</p>
                      <p className="text-[10px] font-semibold text-[#2E9B70] tabular-nums">
                        {item.pts} {isAr ? 'نقاط' : 'pts'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Teacher One-Tap Shout-out */}
            <div className="flex items-center gap-2.5 rounded-xl border border-[#DCE5F0] bg-[#E7F0FD]/55 px-3 py-2">
              <Award className="h-4 w-4 shrink-0 text-[#0359AE]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-[#023E7A]">
                  {isAr ? 'تحفيز المعلم' : 'Teacher shout-out'}
                </p>
                <p className="truncate text-[10px] text-[#5A6478]">
                  {isAr ? 'مشاركة رائعة في الفصل · +10' : 'Great teamwork in class · +10 pts'}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'after-school': {
        const moods = isAr
          ? ['رائع', 'هادئ', 'متعب', 'متوتر']
          : ['Great', 'Calm', 'Tired', 'Stressed'];

        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#EAE1D2] pb-2.5">
              <span className="text-xs font-bold text-[#023E7A]">
                {isAr ? 'تسجيل المزاج' : 'Mood check-in'}
              </span>
              <span className="rounded-md bg-[#E7F0FD] px-2 py-0.5 text-[11px] font-bold text-[#0359AE] tabular-nums">
                {isAr ? '+10 نقاط' : '+10 pts'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {moods.map((mood, idx) => {
                const isSelected = selectedMood === idx;
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => setSelectedMood(idx)}
                    className={`flex flex-col items-center rounded-xl border px-1.5 py-2 transition-colors ${
                      isSelected
                        ? 'border-[#0359AE] bg-[#E7F0FD] text-[#023E7A]'
                        : 'border-[#DCE5F0] bg-[#FAF7F2] text-[#5A6478]'
                    }`}
                  >
                    <Smile className="h-4 w-4" aria-hidden="true" />
                    <span className="mt-1 text-[10px] font-semibold">{mood}</span>
                  </button>
                );
              })}
            </div>

            {/* Wellness Content Card */}
            <div className="flex items-center justify-between rounded-xl border border-[#DCE5F0] bg-[#F7F3EA] p-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#2E9B70]">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-[#023E7A]">
                    {isAr ? 'بطاقة عافية قصيرة' : 'Wellness bite'}
                  </p>
                  <p className="text-[10px] text-[#5A6478]">
                    {isAr ? 'دقيقتان · مناسب للعمر' : '2 min · age-appropriate'}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[#2E9B70]">+10</span>
            </div>

            {/* Class Quest Progress */}
            <div className="rounded-xl border border-[#DCE5F0] bg-white p-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-bold text-[#023E7A]">
                  <Users className="h-3.5 w-3.5 text-[#F5A623]" aria-hidden="true" />
                  {isAr ? 'تحدي الفصل' : 'Class quest'}
                </span>
                <span className="font-bold text-[#2E9B70] tabular-nums">75%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F3EBDD]">
                <div className="h-full w-3/4 rounded-full bg-[#2E9B70]" />
              </div>
            </div>
          </div>
        );
      }

      case 'evening': {
        const steps = isAr
          ? [
              { label: 'تخطيط الغد', done: true },
              { label: 'إبعاد الشاشات', done: true },
              { label: 'موعد نوم ثابت · 9:00 م', done: true },
            ]
          : [
              { label: 'Plan tomorrow', done: true },
              { label: 'Screens down', done: true },
              { label: 'Steady bedtime · 9:00 PM', done: true },
            ];

        return (
          <div className="space-y-3 rounded-xl bg-[#023E7A] p-3.5 text-white">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white/10 text-[#F5A623]">
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold">
                  {isAr ? 'الهدوء المسائي' : 'Evening wind-down'}
                </span>
              </div>
              <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-bold text-[#8CCB9B]">
                {isAr ? '+1 يوم للسلسلة' : '+1d streak'}
              </span>
            </div>

            <div className="space-y-2">
              {steps.map((step) => (
                <div
                  key={step.label}
                  className="flex items-center justify-between rounded-lg bg-white/10 px-2.5 py-2 text-[11px]"
                >
                  <span className="flex items-center gap-2 font-medium text-white/95">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#8CCB9B]" aria-hidden="true" />
                    {step.label}
                  </span>
                  <BedDouble className="h-3.5 w-3.5 text-white/50" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-[#023E7A]">
              <span className="text-[11px] font-bold">
                {isAr ? 'يوم جديد على السلسلة' : 'One more day on the streak'}
              </span>
              <Flame className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
            </div>
          </div>
        );
      }

      default: {
        const bars = isAr
          ? [
              { label: 'النوم والصباح', pct: 100, val: '5/5' },
              { label: 'الماء والوجبات', pct: 80, val: '4/5' },
              { label: 'التنفّس والمزاج', pct: 80, val: '4/5' },
            ]
          : [
              { label: 'Sleep & morning', pct: 100, val: '5/5' },
              { label: 'Water & meals', pct: 80, val: '4/5' },
              { label: 'Breathing & mood', pct: 80, val: '4/5' },
            ];

        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#EAE1D2] pb-2.5">
              <span className="text-xs font-bold text-[#023E7A]">
                {isAr ? 'لقطة ولي الأمر الأسبوعية' : 'Weekly parent snapshot'}
              </span>
              <span className="rounded-md bg-[#F2F8F2] px-2 py-0.5 text-[11px] font-bold text-[#2E9B70]">
                {isAr ? 'هذا الأسبوع' : 'This week'}
              </span>
            </div>

            <div className="space-y-2.5 rounded-xl bg-[#F7F3EA] p-3">
              {bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-[#1E2A3B]">{bar.label}</span>
                    <span className="font-bold text-[#2E9B70] tabular-nums">{bar.val}</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className="h-full rounded-full bg-[#2E9B70]"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#DCE5F0] bg-[#E7F0FD]/50 px-3 py-2">
              <MessageCircleHeart
                className="h-4 w-4 shrink-0 text-[#0359AE]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium text-[#023E7A]">
                {isAr ? 'بداية حديث على مائدة العشاء' : 'Dinner-table conversation starter'}
              </span>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EAE1D2] bg-[#F3EBDD] p-4 sm:p-5">
      <div className="w-full max-w-[300px] rounded-2xl border border-[#DCE5F0] bg-white p-3.5 shadow-sm">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-wide text-[#0359AE]">thriveCampus</span>
          <span className="text-[10px] font-medium text-[#5A6478]">Coral</span>
        </div>
        {renderScreenBody()}
      </div>
      <p className="mt-2.5 text-center text-[10px] font-medium text-[#5A6478]">{previewLabel}</p>
    </div>
  );
};

export const DailyJourney: React.FC<DailyJourneyProps> = ({ lang }) => {
  const t = CONTENT[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = t.knowProgramme.stages[activeIndex];

  return (
    <section
      id="know-programme"
      className="border-t border-[#EAE1D2] bg-[#F7F3EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro Header + Classroom Photo */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl lg:text-4xl">
              {t.knowProgramme.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5A6478] sm:text-lg">
              {t.knowProgramme.subtitle}
            </p>
            <h3 className="mt-8 text-xl font-bold text-[#023E7A] sm:text-2xl">
              {t.knowProgramme.dayTitle}
            </h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-5"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white shadow-xs">
              <EditorialImage
                src={ASSETS.introClassroom}
                alt={t.knowProgramme.classroomImageAlt}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Interactive 5-Stage Selector */}
        <div
          role="tablist"
          aria-label={t.knowProgramme.dayTitle}
          className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {t.knowProgramme.stages.map((stage, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                className={`flex flex-col rounded-xl border p-4 text-start transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] ${
                  selected
                    ? 'border-[#0359AE] bg-white shadow-sm'
                    : 'border-[#DCE5F0] bg-white/75 hover:border-[#0359AE]/40 hover:bg-white'
                }`}
              >
                <span
                  className={`tabular-nums text-xs font-bold ${
                    selected ? 'text-[#FB001F]' : 'text-[#5A6478]'
                  }`}
                >
                  {stage.number}
                </span>
                <span className="mt-1 text-sm font-bold text-[#023E7A]">{stage.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Spotlight */}
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid items-center gap-8 rounded-2xl border border-[#DCE5F0] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="tabular-nums text-xs font-bold text-[#FB001F]">{activeStage.number}</p>
            <h4 className="mt-2 text-2xl font-bold text-[#023E7A] sm:text-3xl">
              {activeStage.title}
            </h4>
            <p className="mt-4 text-base leading-relaxed text-[#5A6478] sm:text-lg">
              {activeStage.description}
            </p>
          </div>

          <div className="lg:col-span-5">
            <StageAppScreen
              stageId={activeStage.id}
              lang={lang}
              previewLabel={t.gamification.previewLabel}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
