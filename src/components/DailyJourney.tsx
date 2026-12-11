import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BedDouble,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  Droplets,
  Flame,
  Footprints,
  Gift,
  HeartHandshake,
  Home,
  MessageSquare,
  MonitorOff,
  Moon,
  Smile,
  Sparkles,
  Sun,
  Target,
  Trophy,
  User,
  Users,
  Utensils,
  Wind,
} from 'lucide-react';
import { Language } from '../types/programme';
import { ASSETS, CONTENT } from '../data/content';
import { EditorialImage } from './EditorialImage';
import { StudentDashboardShowcase } from './StudentDashboardShowcase';

interface DailyJourneyProps {
  lang: Language;
}

interface DashboardPreviewProps {
  stageId: string;
  lang: Language;
  previewLabel: string;
}

const StageIcon: React.FC<{ stageId: string }> = ({ stageId }) => {
  switch (stageId) {
    case 'morning':
      return <Sun className="h-5 w-5 text-[#D9820B]" aria-hidden="true" />;
    case 'school':
      return <Footprints className="h-5 w-5 text-[#2E9B70]" aria-hidden="true" />;
    case 'after-school':
      return <Smile className="h-5 w-5 text-[#0359AE]" aria-hidden="true" />;
    case 'evening':
      return <Moon className="h-5 w-5 text-[#023E7A]" aria-hidden="true" />;
    default:
      return <HeartHandshake className="h-5 w-5 text-[#0359AE]" aria-hidden="true" />;
  }
};

const StudentDashboardPreview: React.FC<DashboardPreviewProps> = ({
  stageId,
  lang,
  previewLabel,
}) => {
  const isAr = lang === 'ar';
  const [morningLogged, setMorningLogged] = useState(true);
  const [schoolItems, setSchoolItems] = useState([true, true, true, false]);
  const [selectedMood, setSelectedMood] = useState(1);
  const [eveningItems, setEveningItems] = useState([true, true, true, false]);

  const toggleSchoolItem = (idx: number) => {
    setSchoolItems((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const toggleEveningItem = (idx: number) => {
    setEveningItems((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const activeNavKey =
    stageId === 'morning'
      ? 'home'
      : stageId === 'school'
        ? 'challenges'
        : stageId === 'after-school'
          ? 'library'
          : stageId === 'evening'
            ? 'profile'
            : 'messages';

  const sidebarItems = isAr
    ? [
        { key: 'home', label: 'الرئيسية', icon: Home },
        { key: 'challenges', label: 'التحديات', icon: Trophy },
        { key: 'rewards', label: 'المكافآت', icon: Gift },
        { key: 'library', label: 'المكتبة', icon: BookOpen },
        { key: 'messages', label: 'الرسائل', icon: MessageSquare },
        { key: 'profile', label: 'ملفي الشخصي', icon: User },
      ]
    : [
        { key: 'home', label: 'Home', icon: Home },
        { key: 'challenges', label: 'Challenges', icon: Trophy },
        { key: 'rewards', label: 'Rewards', icon: Gift },
        { key: 'library', label: 'Library', icon: BookOpen },
        { key: 'messages', label: 'Messages', icon: MessageSquare },
        { key: 'profile', label: 'My Profile', icon: User },
      ];

  const renderMainCanvas = () => {
    switch (stageId) {
      case 'morning': {
        const morningPts = morningLogged ? 15 : 0;
        const questDone = morningLogged ? 1 : 0;
        return (
          <div className="space-y-3.5">
            {/* Greeting & Notification */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6E0D4] bg-white px-4 py-3">
              <div>
                <p className="text-sm font-bold text-[#1B4332]">
                  {isAr ? 'صباح الخير، أمينة 👋' : 'Good morning, Amina 👋'}
                </p>
                <p className="text-xs text-[#5A6478]">
                  {isAr
                    ? 'لنبدأ يومك بعادة صحية وسلسلة جديدة'
                    : 'Start your day rested and ready for today’s goal'}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E7F0FD] px-2.5 py-1 text-[11px] font-semibold text-[#0359AE]">
                <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                {isAr ? 'هدف اليوم جاهز' : "Today's goal ready"}
              </span>
            </div>

            {/* Progress Metrics Row */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#1B4332]">
                    <Target className="h-4 w-4 text-[#2E9B70]" aria-hidden="true" />
                    {isAr ? 'هدف النقاط اليومي' : 'Daily Goal Progress'}
                  </span>
                  <span className="tabular-nums font-bold text-[#2E9B70]">
                    {morningPts} / 60 {isAr ? 'نقطة' : 'pts'}
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                  <div
                    className="h-full rounded-full bg-[#2E9B70] transition-all duration-300"
                    style={{ width: morningLogged ? '25%' : '4%' }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-[#5A6478]">
                  {isAr ? '45 نقطة متبقية لهدف اليوم' : '45 pts left to hit today’s target'}
                </p>
              </div>

              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#1B4332]">
                    <Award className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                    {isAr ? 'تقدّم المهمة' : 'Quest Completion'}
                  </span>
                  <span className="tabular-nums font-bold text-[#0359AE]">
                    {questDone} / 3
                  </span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                  <div
                    className="h-full rounded-full bg-[#2E9B70] transition-all duration-300"
                    style={{ width: morningLogged ? '33%' : '0%' }}
                  />
                </div>
                <p className="mt-1.5 text-[11px] text-[#5A6478]">
                  {isAr ? 'مهمة الصباح المتوازن' : 'Balanced Morning Quest'}
                </p>
              </div>
            </div>

            {/* Sleep & Wake-up Activity Card */}
            <button
              type="button"
              onClick={() => setMorningLogged((prev) => !prev)}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-start transition-colors ${
                morningLogged
                  ? 'border-[#2E9B70]/40 bg-[#F2F8F2]'
                  : 'border-[#E6E0D4] bg-white hover:border-[#2E9B70]/35'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF8EB] text-[#D9820B]">
                  <BedDouble className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#1E2A3B] sm:text-sm">
                    {isAr ? 'تسجيل الاستيقاظ والنوم' : 'Wake-up & Sleep Check-in'}
                  </p>
                  <p className="text-[11px] text-[#5A6478]">
                    {isAr
                      ? 'نوم 8 ساعات · الاستيقاظ 6:30 صباحاً'
                      : '8h restful sleep · Woke up 6:30 AM'}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="tabular-nums rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#2E9B70] shadow-2xs">
                  {isAr ? '+15 نقطة' : '+15 pts'}
                </span>
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    morningLogged ? 'bg-[#2E9B70] text-white' : 'bg-[#EAE1D2] text-[#5A6478]'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>

            {/* Rewards & Badges Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6E0D4] bg-white px-4 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-semibold text-[#1B4332]">
                <Flame className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                {isAr ? 'السلسلة الحالية: 12 يوماً متواصلة' : 'Current streak: 12 days in a row'}
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-[#0359AE]">
                <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                {isAr ? 'متجر المكافآت: 680 نقطة' : 'Reward Store: 680 pts'}
              </span>
            </div>
          </div>
        );
      }

      case 'school': {
        const activities = isAr
          ? [
              { title: 'الحركة والنشاط', sub: '3,400 خطوة اليوم', pts: '+10 نقطة', icon: Footprints, palette: 'bg-[#FFF8EB] text-[#D9820B]' },
              { title: 'شرب الماء', sub: '4 / 6 أكواب مسجلة', pts: '+10 نقطة', icon: Droplets, palette: 'bg-[#E7F0FD] text-[#0359AE]' },
              { title: 'الوجبات في وقتها', sub: 'وجبة صحية مسجلة', pts: '+10 نقطة', icon: Utensils, palette: 'bg-[#F2F8F2] text-[#2E9B70]' },
              { title: 'استراحة تنفّس 3 دقائق', sub: 'تمرين هدوء وتركيز', pts: '+15 نقطة', icon: Wind, palette: 'bg-[#E6F7F4] text-[#1D7874]' },
            ]
          : [
              { title: 'Movement activity', sub: '3,400 active steps', pts: '+10 pts', icon: Footprints, palette: 'bg-[#FFF8EB] text-[#D9820B]' },
              { title: 'Water intake', sub: '4 / 6 glasses logged', pts: '+10 pts', icon: Droplets, palette: 'bg-[#E7F0FD] text-[#0359AE]' },
              { title: 'Healthy habits & meals', sub: 'Balanced lunch on time', pts: '+10 pts', icon: Utensils, palette: 'bg-[#F2F8F2] text-[#2E9B70]' },
              { title: '3-minute breathing', sub: 'Mindful focus reset', pts: '+15 pts', icon: Wind, palette: 'bg-[#E6F7F4] text-[#1D7874]' },
            ];

        const completedCount = schoolItems.filter(Boolean).length;

        return (
          <div className="space-y-3.5">
            {/* Active Daily Challenge Banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6E0D4] bg-white px-4 py-3">
              <div>
                <p className="text-xs font-bold text-[#1B4332] sm:text-sm">
                  {isAr ? 'التحديات اليومية في المدرسة' : 'Daily Challenges · School Day'}
                </p>
                <p className="text-[11px] text-[#5A6478]">
                  {isAr
                    ? `${completedCount} من 4 أنشطة مكتملة اليوم`
                    : `${completedCount} of 4 school-day habits tapped`}
                </p>
              </div>
              <span className="rounded-lg bg-[#F2F8F2] px-2.5 py-1 text-xs font-bold text-[#2E9B70] tabular-nums">
                {isAr ? '+45 نقطة متاحة' : '+45 pts today'}
              </span>
            </div>

            {/* 4 Interactive School-Day Habit Cards */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {activities.map((item, idx) => {
                const Icon = item.icon;
                const done = schoolItems[idx];
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => toggleSchoolItem(idx)}
                    className={`flex items-center justify-between gap-2.5 rounded-xl border p-3 text-start transition-colors ${
                      done
                        ? 'border-[#2E9B70]/40 bg-[#F2F8F2]/85'
                        : 'border-[#E6E0D4] bg-white hover:border-[#2E9B70]/35'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${item.palette}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#1E2A3B]">{item.title}</p>
                        <p className="truncate text-[11px] text-[#5A6478]">{item.sub}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="tabular-nums text-[11px] font-bold text-[#2E9B70]">
                        {item.pts}
                      </span>
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 text-[#2E9B70]" aria-hidden="true" />
                      ) : (
                        <span className="h-4 w-4 rounded-full border border-[#CBD5E1]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Teacher Shout-out + Badge Progress */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE5F0] bg-white px-4 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-semibold text-[#023E7A]">
                <Sparkles className="h-4 w-4 text-[#0359AE]" aria-hidden="true" />
                {isAr
                  ? 'تحفيز من المعلم: مشاركة رائعة في الفصل (+10)'
                  : 'Teacher shout-out: Great focus in class (+10 pts)'}
              </span>
              <span className="font-bold text-[#2E9B70]">
                {isAr ? 'شارة الترطيب 80%' : 'Hydration Badge 80%'}
              </span>
            </div>
          </div>
        );
      }

      case 'after-school': {
        const moods = isAr
          ? ['سعيد', 'هادئ', 'متعب', 'مجهد']
          : ['Great', 'Calm', 'Tired', 'Stressed'];

        return (
          <div className="space-y-3.5">
            {/* Mood Check-in Card */}
            <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#1B4332] sm:text-sm">
                  {isAr ? 'كيف تشعر بعد المدرسة؟' : 'After-school mood check-in'}
                </p>
                <span className="rounded-lg bg-[#E7F0FD] px-2.5 py-0.5 text-[11px] font-bold text-[#0359AE] tabular-nums">
                  {isAr ? '+10 نقاط' : '+10 pts'}
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {moods.map((mood, idx) => {
                  const active = selectedMood === idx;
                  return (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setSelectedMood(idx)}
                      className={`flex flex-col items-center rounded-xl border py-2 text-xs transition-colors ${
                        active
                          ? 'border-[#2E9B70] bg-[#F2F8F2] font-bold text-[#1B4332]'
                          : 'border-[#E6E0D4] bg-[#FAF7F0] text-[#5A6478] hover:border-[#2E9B70]/40'
                      }`}
                    >
                      <Smile className="h-4 w-4" aria-hidden="true" />
                      <span className="mt-1 text-[11px]">{mood}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wellness Content + Class Challenge Grid */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F2F8F2] text-[#2E9B70]">
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#1E2A3B]">
                      {isAr ? 'مكتبة العافية' : 'Wellness Content'}
                    </p>
                    <p className="text-[11px] text-[#5A6478]">
                      {isAr ? 'قراءة دقيقتين · مناسب للعمر' : '2-min age-appropriate guide'}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#0359AE]">
                    {isAr ? 'أدوات الهدوء اليومية' : 'Everyday calm & focus'}
                  </span>
                  <span className="font-bold text-[#2E9B70]">+10 pts</span>
                </div>
              </div>

              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-1.5 font-bold text-[#1B4332]">
                    <Trophy className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                    {isAr ? 'تحدي الصف والمهمة' : 'Class Challenge & Quest'}
                  </span>
                  <span className="tabular-nums font-bold text-[#2E9B70]">75%</span>
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                  <div className="h-full w-3/4 rounded-full bg-[#2E9B70]" />
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#5A6478]">
                  <Users className="h-3.5 w-3.5 text-[#0359AE]" aria-hidden="true" />
                  {isAr
                    ? 'رفاق العافية · 18 طالباً في الصف السابع'
                    : 'Wellness Buddies · 18 classmates active'}
                </p>
              </div>
            </div>
          </div>
        );
      }

      case 'evening': {
        const eveningSteps = isAr
          ? [
              { title: 'التخطيط للغد', sub: 'تجهيز الحقيبة وجدول المدرسة', icon: Target },
              { title: 'تنظيف الأسنان', sub: 'عادة مسائية يومية', icon: Sparkles },
              { title: 'تذكير إبعاد الشاشات', sub: 'إغلاق الشاشات قبل النوم', icon: MonitorOff },
              { title: 'الاستعداد لنوم ثابت', sub: 'موعد النوم: 9:00 مساءً', icon: BedDouble },
            ]
          : [
              { title: 'Plan tomorrow', sub: 'School bag & timetable ready', icon: Target },
              { title: 'Brush teeth', sub: 'Evening self-care habit', icon: Sparkles },
              { title: 'Screen-time reminder', sub: 'Screens down 30m before sleep', icon: MonitorOff },
              { title: 'Sleep preparation', sub: 'Steady bedtime · 9:00 PM', icon: BedDouble },
            ];

        const doneCount = eveningItems.filter(Boolean).length;
        const pct = Math.round((doneCount / eveningSteps.length) * 100);

        return (
          <div className="space-y-3.5">
            {/* Evening Progress Header */}
            <div className="rounded-xl border border-[#E6E0D4] bg-white p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#023E7A] text-[#FCD34D]">
                    <Moon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#1B4332] sm:text-sm">
                      {isAr ? 'الروتين المسائي وإتمام العادات' : 'Evening Routine & Daily Completion'}
                    </p>
                    <p className="text-[11px] text-[#5A6478]">
                      {isAr
                        ? `${doneCount} من 4 عادات مكتملة قبل النوم`
                        : `${doneCount} of 4 wind-down steps complete`}
                    </p>
                  </div>
                </div>
                <span className="tabular-nums rounded-lg bg-[#F2F8F2] px-2.5 py-1 text-xs font-bold text-[#2E9B70]">
                  {pct}%
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                <div
                  className="h-full rounded-full bg-[#2E9B70] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {/* 4 Evening Routine Cards */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {eveningSteps.map((step, idx) => {
                const Icon = step.icon;
                const done = eveningItems[idx];
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => toggleEveningItem(idx)}
                    className={`flex items-center justify-between gap-2.5 rounded-xl border p-3 text-start transition-colors ${
                      done
                        ? 'border-[#2E9B70]/40 bg-[#F2F8F2]/85'
                        : 'border-[#E6E0D4] bg-white hover:border-[#2E9B70]/35'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E7F0FD] text-[#023E7A]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#1E2A3B]">{step.title}</p>
                        <p className="truncate text-[11px] text-[#5A6478]">{step.sub}</p>
                      </div>
                    </div>
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E9B70]" aria-hidden="true" />
                    ) : (
                      <span className="h-4 w-4 shrink-0 rounded-full border border-[#CBD5E1]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[#E6E0D4] bg-white px-4 py-2.5 text-xs">
              <span className="flex items-center gap-2 font-semibold text-[#1B4332]">
                <Flame className="h-4 w-4 text-[#F5A623]" aria-hidden="true" />
                {isAr
                  ? 'يوم جديد يُضاف إلى سلسلة 12 يوماً'
                  : 'Adds +1 day to your 12-day healthy streak'}
              </span>
              <span className="font-bold text-[#2E9B70]">+20 pts</span>
            </div>
          </div>
        );
      }

      default: {
        const weeklyHabits = isAr
          ? [
              { label: 'تسجيل الصباح والنوم', val: '5 / 5', pct: 100 },
              { label: 'الحركة والوجبات والماء', val: '4 / 5', pct: 80 },
              { label: 'استراحة تنفّس 3 دقائق', val: '4 / 5', pct: 80 },
              { label: 'الروتين المسائي والنوم', val: '5 / 5', pct: 100 },
            ]
          : [
              { label: 'Morning check-in & sleep', val: '5 / 5', pct: 100 },
              { label: 'Movement, meals & water', val: '4 / 5', pct: 80 },
              { label: '3-minute breathing break', val: '4 / 5', pct: 80 },
              { label: 'Evening wind-down routine', val: '5 / 5', pct: 100 },
            ];

        return (
          <div className="space-y-3.5">
            {/* Weekly Summary Header Cards */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3">
                <p className="text-[11px] font-medium text-[#5A6478]">
                  {isAr ? 'التقدّم الأسبوعي' : 'Weekly Progress'}
                </p>
                <p className="mt-1 tabular-nums text-base font-extrabold text-[#1B4332]">90%</p>
              </div>
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3">
                <p className="text-[11px] font-medium text-[#5A6478]">
                  {isAr ? 'السلسلة والإنجازات' : 'Streak & Badges'}
                </p>
                <p className="mt-1 tabular-nums text-base font-extrabold text-[#D9820B]">
                  {isAr ? '12 يوماً' : '12 days · 2 🏆'}
                </p>
              </div>
              <div className="rounded-xl border border-[#E6E0D4] bg-white p-3">
                <p className="text-[11px] font-medium text-[#5A6478]">
                  {isAr ? 'المزاج العام' : 'Mood Summary'}
                </p>
                <p className="mt-1 text-xs font-bold text-[#2E9B70] sm:text-sm">
                  {isAr ? 'هادئ ومتوازن' : 'Calm & steady'}
                </p>
              </div>
            </div>

            {/* Parent-Friendly Habit Breakdown */}
            <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
              <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-2.5">
                <p className="text-xs font-bold text-[#1B4332] sm:text-sm">
                  {isAr
                    ? 'لقطة ولي الأمر الأسبوعية — إتمام العادات'
                    : 'Parent-Friendly Weekly Snapshot'}
                </p>
                <span className="rounded-md bg-[#F2F8F2] px-2 py-0.5 text-[11px] font-bold text-[#2E9B70]">
                  {isAr ? 'هذا الأسبوع' : 'This week'}
                </span>
              </div>

              <div className="mt-3 space-y-2.5">
                {weeklyHabits.map((h) => (
                  <div key={h.label}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#1E2A3B]">{h.label}</span>
                      <span className="tabular-nums font-bold text-[#2E9B70]">{h.val}</span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                      <div
                        className="h-full rounded-full bg-[#2E9B70]"
                        style={{ width: `${h.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE5F0] bg-[#E7F0FD]/60 px-4 py-2.5 text-xs">
              <span className="font-semibold text-[#023E7A]">
                {isAr
                  ? 'ملخص شمولي للعائلة — بداية حديث على مائدة العشاء'
                  : 'Holistic conversation starter for the dinner table — not surveillance'}
              </span>
              <HeartHandshake className="h-4 w-4 shrink-0 text-[#0359AE]" aria-hidden="true" />
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div className="rounded-2xl border border-[#DCE5F0] bg-[#EAE1D2]/45 p-3 sm:p-4">
      {/* Realistic Student Dashboard Frame */}
      <div className="overflow-hidden rounded-2xl border border-[#D8D1C5] bg-[#FAF7F0] shadow-md">
        <div className="grid md:grid-cols-12">
          {/* Deep Forest-Green Sidebar */}
          <aside className="flex flex-col justify-between bg-[#1B4332] p-3.5 text-white md:col-span-4 lg:col-span-4">
            <div>
              {/* Brand lockup inside Student Dashboard (Coral + thriveCampus) */}
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div>
                  <p className="text-xs font-extrabold tracking-wide text-white">
                    GOQii <span className="text-[#8CCB9B]">thriveCampus</span>
                  </p>
                  <p className="text-[10px] font-medium text-white/75">
                    {isAr ? 'مدرسة كورال العالمية' : 'Coral International School'}
                  </p>
                </div>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-[11px] font-bold text-[#8CCB9B]">
                  C
                </span>
              </div>

              {/* Dashboard Navigation (Horizontal scroll on mobile, vertical sidebar on md+) */}
              <nav
                aria-label={isAr ? 'تصفح لوحة الطالب' : 'Student dashboard menu'}
                className="mt-3 flex gap-1.5 overflow-x-auto pb-1 md:flex-col md:overflow-visible md:pb-0"
              >
                {sidebarItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.key === activeNavKey;
                  return (
                    <div
                      key={item.key}
                      className={`flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                        isActive
                          ? 'bg-white font-bold text-[#1B4332] shadow-2xs'
                          : 'font-medium text-white/80'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </div>
                  );
                })}
              </nav>
            </div>

            {/* Coral Sample Student Identity */}
            <div className="mt-3 hidden items-center gap-2.5 rounded-xl bg-white/10 p-2.5 md:flex">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8CCB9B] text-xs font-extrabold text-[#1B4332]">
                AK
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white">
                  {isAr ? 'أمينة خالد' : 'Amina K.'}
                </p>
                <p className="truncate text-[10px] text-white/75">
                  {isAr ? 'الصف السابع · كورال' : 'Grade 7 · Coral'}
                </p>
              </div>
            </div>
          </aside>

          {/* Cream / Warm Beige Main Dashboard Canvas */}
          <div className="flex flex-col justify-between bg-[#FAF7F0] p-4 sm:p-5 md:col-span-8 lg:col-span-8">
            <div>
              {/* Top Utility Header */}
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E0D4] pb-3">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#1B4332]/10 px-2 py-0.5 text-[11px] font-bold text-[#1B4332]">
                    {isAr ? 'العام الدراسي 2026–27' : 'AY 2026–27'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#E6E0D4] bg-white px-2.5 py-1 text-[11px] font-bold text-[#D9820B] tabular-nums">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    {isAr ? '12 يوماً' : '12d'}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg border border-[#E6E0D4] bg-white px-2.5 py-1 text-[11px] font-bold text-[#2E9B70] tabular-nums">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {isAr ? '680 نقطة' : '680 pts'}
                  </span>
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-lg border border-[#E6E0D4] bg-white text-[#1B4332]">
                    <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="absolute -top-1 -end-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#FB001F] text-[9px] font-bold text-white">
                      2
                    </span>
                  </span>
                </div>
              </div>

              {renderMainCanvas()}
            </div>
          </div>
        </div>
      </div>

      <p className="mt-2.5 text-center text-[11px] font-medium text-[#5A6478]">{previewLabel}</p>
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
      className="border-t border-[#EAE1D2] bg-[#F3EBDD] py-16 sm:py-20 lg:py-24"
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

        {/* Top: Five-Step Horizontal Journey Navigation (Scrollable on Mobile, 5-Column Row on Tablet/Desktop) */}
        <div
          role="tablist"
          aria-label={t.knowProgramme.dayTitle}
          className="mt-10 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-5 md:overflow-visible md:pb-0"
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
                className={`flex min-w-[185px] shrink-0 snap-start flex-col rounded-xl border p-4 text-start transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] md:min-w-0 ${
                  selected
                    ? 'border-[#0359AE] bg-[#E7F0FD]/55 shadow-sm ring-1 ring-[#0359AE]/15'
                    : 'border-[#DCE5F0] bg-white hover:border-[#0359AE]/40'
                }`}
              >
                <span
                  className={`tabular-nums text-xs font-bold ${
                    selected ? 'text-[#FB001F]' : 'text-[#5A6478]'
                  }`}
                >
                  {stage.number}
                </span>
                <span className="mt-1.5 text-sm font-bold leading-snug text-[#023E7A]">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Below: Interactive Two-Column Content & Realistic Student Dashboard Preview */}
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid items-center gap-8 rounded-2xl border border-[#DCE5F0] bg-white p-5 shadow-xs sm:p-8 lg:grid-cols-12"
        >
          {/* Left Column: Step Number, Small Supporting Icon, Exact Heading & Description */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#EAE1D2] bg-[#FAF7F2] px-3 py-1.5">
              <StageIcon stageId={activeStage.id} />
              <span className="tabular-nums text-xs font-bold text-[#FB001F]">
                {activeStage.number}
              </span>
            </div>

            <h4 className="mt-4 text-2xl font-bold leading-snug text-[#023E7A] sm:text-3xl">
              {activeStage.title}
            </h4>

            <p className="mt-4 text-base leading-relaxed text-[#5A6478] sm:text-lg">
              {activeStage.description}
            </p>
          </div>

          {/* Right Column: Large Realistic Student Dashboard Preview */}
          <div className="lg:col-span-8">
            <StudentDashboardPreview
              stageId={activeStage.id}
              lang={lang}
              previewLabel={t.gamification.previewLabel}
            />
          </div>
        </motion.div>

        {/* Part B: Explore the thriveCampus Experience (6 Interactive Dashboard Modules) */}
        <StudentDashboardShowcase lang={lang} />
      </div>
    </section>
  );
};
