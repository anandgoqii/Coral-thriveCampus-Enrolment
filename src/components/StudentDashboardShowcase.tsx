import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BedDouble,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Coins,
  Compass,
  Droplets,
  Flame,
  Footprints,
  Gamepad2,
  Gift,
  HeartHandshake,
  Home,
  MessageSquare,
  Moon,
  Palette,
  Send,
  ShieldCheck,
  Star,
  Trophy,
  User,
  Wind,
} from 'lucide-react';
import { Language } from '../types/programme';
import { CONTENT } from '../data/content';

export type DashboardModuleId =
  | 'home'
  | 'challenges'
  | 'rewards'
  | 'library'
  | 'messages'
  | 'profile';

interface StudentDashboardShowcaseProps {
  lang: Language;
}

type ChallengeStatus = 'Pending' | 'Submitted' | 'Approved';

type RewardCategory =
  | 'all'
  | 'recognition'
  | 'academic'
  | 'wellness'
  | 'tech'
  | 'sports'
  | 'outdoor';

export const StudentDashboardShowcase: React.FC<StudentDashboardShowcaseProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const t = CONTENT[lang];

  const [activeModule, setActiveModule] = useState<DashboardModuleId>('home');

  // Home state
  const [homeActivities, setHomeActivities] = useState<boolean[]>([true, true, true, false]);

  // Challenges state
  const [challengeStatusFilter, setChallengeStatusFilter] = useState<'all' | ChallengeStatus>('all');

  // Rewards state
  const [rewardCategory, setRewardCategory] = useState<RewardCategory>('all');
  const [redeemedId, setRedeemedId] = useState<string | null>(null);

  // Library state
  const [libraryFilter, setLibraryFilter] = useState<'all' | 'habits' | 'mind' | 'routines'>('all');

  // Messages state
  const [selectedContactId, setSelectedContactId] = useState<string>('teacher');
  const [draftMessage, setDraftMessage] = useState<string>('');
  const [customMessages, setCustomMessages] = useState<Record<string, string[]>>({});

  // Profile state
  const [avatarBgIndex, setAvatarBgIndex] = useState<number>(0);
  const avatarThemes = [
    { bg: 'bg-[#8CCB9B]', text: 'text-[#1B4332]', label: isAr ? 'أخضر الغابة' : 'Forest Mint' },
    { bg: 'bg-[#E7F0FD]', text: 'text-[#023E7A]', label: isAr ? 'أزرق كورال' : 'Coral Sky' },
    { bg: 'bg-[#FFF8EB]', text: 'text-[#9A5B06]', label: isAr ? 'ذهبي دافئ' : 'Warm Amber' },
  ];

  const modules: Array<{
    id: DashboardModuleId;
    label: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>;
  }> = isAr
    ? [
        { id: 'home', label: 'الرئيسية', icon: Home },
        { id: 'challenges', label: 'التحديات', icon: Trophy },
        { id: 'rewards', label: 'المكافآت', icon: Gift },
        { id: 'library', label: 'المكتبة', icon: BookOpen },
        { id: 'messages', label: 'الرسائل', icon: MessageSquare },
        { id: 'profile', label: 'ملفي الشخصي', icon: User },
      ]
    : [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'challenges', label: 'Challenges', icon: Trophy },
        { id: 'rewards', label: 'Rewards', icon: Gift },
        { id: 'library', label: 'Library', icon: BookOpen },
        { id: 'messages', label: 'Messages', icon: MessageSquare },
        { id: 'profile', label: 'My Profile', icon: User },
      ];

  const handleSendSampleMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftMessage.trim();
    if (!trimmed) return;
    setCustomMessages((prev) => ({
      ...prev,
      [selectedContactId]: [...(prev[selectedContactId] || []), trimmed],
    }));
    setDraftMessage('');
  };

  const renderHomeModule = () => {
    const calendarDays = isAr
      ? [
          { day: 'أحد', num: '12', done: true },
          { day: 'إثنين', num: '13', done: true },
          { day: 'ثلاثاء', num: '14', done: true },
          { day: 'أربعاء', num: '15', done: true, today: true },
          { day: 'خميس', num: '16', done: false },
          { day: 'جمعة', num: '17', done: false },
          { day: 'سبت', num: '18', done: false },
        ]
      : [
          { day: 'Sun', num: '12', done: true },
          { day: 'Mon', num: '13', done: true },
          { day: 'Tue', num: '14', done: true },
          { day: 'Wed', num: '15', done: true, today: true },
          { day: 'Thu', num: '16', done: false },
          { day: 'Fri', num: '17', done: false },
          { day: 'Sat', num: '18', done: false },
        ];

    const dailyActivities = isAr
      ? [
          { title: 'تسجيل الاستيقاظ والنوم صباحاً', pts: '+15 TH' },
          { title: 'شرب الماء والوجبات في وقتها', pts: '+20 TH' },
          { title: 'استراحة تنفّس لمدة 3 دقائق', pts: '+15 TH' },
          { title: 'إبعاد الشاشات وموعد نوم ثابت', pts: '+20 TH' },
        ]
      : [
          { title: 'Morning wake-up & sleep check-in', pts: '+15 TH' },
          { title: 'Water intake & meals on time', pts: '+20 TH' },
          { title: '3-minute breathing break', pts: '+15 TH' },
          { title: 'Screens down & steady bedtime', pts: '+20 TH' },
        ];

    const completedCount = homeActivities.filter(Boolean).length;

    return (
      <div className="space-y-4">
        {/* Greeting + Learning Star + Tier + Notifications */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E0D4] bg-white p-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h5 className="text-base font-bold text-[#1B4332] sm:text-lg">
                {isAr ? 'مرحباً بعودتك، أمينة' : 'Welcome back, Amina'}
              </h5>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF8EB] px-2 py-0.5 text-[11px] font-bold text-[#B4690E]">
                <Star className="h-3 w-3 fill-[#F5A623] text-[#F5A623]" aria-hidden="true" />
                {isAr ? 'نجم التعلّم' : 'Learning Star'}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#5A6478]">
              {isAr
                ? 'مدرسة كورال العالمية · المستوى الفضي (1,240 نقطة مستوى)'
                : 'Coral International School · Silver Tier (1,240 Tier pts)'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2F8F2] px-2.5 py-1 text-xs font-bold text-[#2E9B70] tabular-nums">
              <Flame className="h-3.5 w-3.5 text-[#F5A623]" aria-hidden="true" />
              {isAr ? 'سلسلة 12 يوماً' : '12-day streak'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#E7F0FD] px-2.5 py-1 text-xs font-bold text-[#0359AE] tabular-nums">
              <Coins className="h-3.5 w-3.5" aria-hidden="true" />
              {isAr ? '680 عملة TH' : '680 TH Coins'}
            </span>
          </div>
        </div>

        {/* Daily Goal + Quest Progress + Weekly Calendar */}
        <div className="grid gap-3.5 lg:grid-cols-12">
          <div className="space-y-3 rounded-xl border border-[#E6E0D4] bg-white p-4 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#1B4332]">
                  {isAr ? 'الهدف اليومي' : 'Daily Goal Progress'}
                </span>
                <span className="tabular-nums font-bold text-[#2E9B70]">
                  {completedCount} / 4
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                <div
                  className="h-full rounded-full bg-[#2E9B70] transition-all duration-300"
                  style={{ width: `${(completedCount / 4) * 100}%` }}
                />
              </div>
            </div>

            <div className="border-t border-[#EFEAE0] pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#1B4332]">
                  {isAr ? 'تقدّم المهمة الأسبوعية' : 'Weekly Quest Progress'}
                </span>
                <span className="tabular-nums font-bold text-[#0359AE]">75%</span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                <div className="h-full w-3/4 rounded-full bg-[#0359AE]" />
              </div>
            </div>
          </div>

          {/* Weekly Calendar */}
          <div className="rounded-xl border border-[#E6E0D4] bg-white p-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#1B4332]">
                <Calendar className="h-4 w-4 text-[#2E9B70]" aria-hidden="true" />
                {isAr ? 'التقويم الأسبوعي' : 'Weekly Calendar'}
              </span>
              <span className="text-[11px] font-medium text-[#5A6478]">
                {isAr ? '4 أيام نشطة' : '4 active days'}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-1.5">
              {calendarDays.map((item) => (
                <div
                  key={item.day}
                  className={`flex flex-col items-center rounded-lg border py-1.5 text-center ${
                    item.today
                      ? 'border-[#1B4332] bg-[#1B4332] text-white'
                      : item.done
                        ? 'border-[#2E9B70]/35 bg-[#F2F8F2] text-[#1B4332]'
                        : 'border-[#E6E0D4] bg-[#FAF7F0] text-[#5A6478]'
                  }`}
                >
                  <span className="text-[10px] font-medium">{item.day}</span>
                  <span className="mt-0.5 tabular-nums text-xs font-bold">{item.num}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Activities + Notifications */}
        <div className="grid gap-3.5 lg:grid-cols-12">
          <div className="rounded-xl border border-[#E6E0D4] bg-white p-4 lg:col-span-7">
            <p className="text-xs font-bold text-[#1B4332]">
              {isAr ? 'الأنشطة اليومية' : 'Daily Activities'}
            </p>
            <div className="mt-2.5 space-y-2">
              {dailyActivities.map((act, idx) => {
                const done = homeActivities[idx];
                return (
                  <button
                    key={act.title}
                    type="button"
                    onClick={() =>
                      setHomeActivities((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                    }
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start text-xs transition-colors ${
                      done
                        ? 'border-[#2E9B70]/35 bg-[#F2F8F2]/80 text-[#1E2A3B]'
                        : 'border-[#E6E0D4] bg-[#FAF7F0] text-[#5A6478]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {done ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2E9B70]" aria-hidden="true" />
                      ) : (
                        <span className="h-4 w-4 shrink-0 rounded-full border border-[#CBD5E1]" />
                      )}
                      <span className={done ? 'font-semibold' : ''}>{act.title}</span>
                    </span>
                    <span className="tabular-nums shrink-0 font-bold text-[#2E9B70]">
                      {act.pts}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#E6E0D4] bg-white p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#1B4332]">
                <Bell className="h-4 w-4 text-[#0359AE]" aria-hidden="true" />
                {isAr ? 'الإشعارات' : 'Notifications'}
              </span>
              <span className="rounded-md bg-[#FFF2F3] px-1.5 py-0.5 text-[10px] font-bold text-[#FB001F]">
                2
              </span>
            </div>
            <div className="mt-2.5 space-y-2 text-[11px]">
              <div className="rounded-lg border border-[#E6E0D4] bg-[#FAF7F0] p-2.5">
                <p className="font-bold text-[#1E2A3B]">
                  {isAr ? 'تم فتح شارة نجم التعلّم' : 'Learning Star badge unlocked'}
                </p>
                <p className="mt-0.5 text-[#5A6478]">
                  {isAr ? 'أكملت 3 أيام متواصلة من الأنشطة' : 'Completed 3 consecutive days'}
                </p>
              </div>
              <div className="rounded-lg border border-[#E6E0D4] bg-[#FAF7F0] p-2.5">
                <p className="font-bold text-[#1E2A3B]">
                  {isAr ? 'تحفيز من المعلم' : 'New teacher shout-out'}
                </p>
                <p className="mt-0.5 text-[#5A6478]">
                  {isAr ? 'عمل رائع في تحدي شرب الماء' : 'Great consistency in Hydration Week'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderChallengesModule = () => {
    const challenges = isAr
      ? [
          { title: 'تحدي محارب الماء', pts: '+100 TH', status: 'نشط · 5/7 أيام', pct: 71, icon: Droplets, color: 'bg-[#E7F0FD] text-[#0359AE]' },
          { title: 'تحدي انضباط النوم', pts: '+120 TH', status: 'نشط · 4/7 أيام', pct: 57, icon: Moon, color: 'bg-[#EEF2FF] text-[#3730A3]' },
          { title: 'أسبوع اليقظة الذهنية', pts: '+90 TH', status: 'مكتمل', pct: 100, icon: Wind, color: 'bg-[#E6F7F4] text-[#1D7874]' },
          { title: 'النوم 8 ساعات', pts: '+40 TH', status: 'نشط', pct: 80, icon: BedDouble, color: 'bg-[#FFF8EB] text-[#D9820B]' },
          { title: 'تحدي الترطيب لـ 7 أيام', pts: '+110 TH', status: 'نشط', pct: 70, icon: Droplets, color: 'bg-[#E7F0FD] text-[#0359AE]' },
          { title: 'المشي 10 آلاف خطوة', pts: '+150 TH', status: 'مكتمل', pct: 100, icon: Footprints, color: 'bg-[#F2F8F2] text-[#2E9B70]' },
        ]
      : [
          { title: 'Water Warrior Challenge', pts: '+100 TH', status: 'Active · 5/7 days', pct: 71, icon: Droplets, color: 'bg-[#E7F0FD] text-[#0359AE]' },
          { title: 'Sleep Discipline Challenge', pts: '+120 TH', status: 'Active · 4/7 days', pct: 57, icon: Moon, color: 'bg-[#EEF2FF] text-[#3730A3]' },
          { title: 'Mindfulness Week', pts: '+90 TH', status: 'Completed', pct: 100, icon: Wind, color: 'bg-[#E6F7F4] text-[#1D7874]' },
          { title: 'Sleep 8 Hours', pts: '+40 TH', status: 'Active', pct: 80, icon: BedDouble, color: 'bg-[#FFF8EB] text-[#D9820B]' },
          { title: '7-Day Hydration Challenge', pts: '+110 TH', status: 'Active', pct: 70, icon: Droplets, color: 'bg-[#E7F0FD] text-[#0359AE]' },
          { title: 'Walk 10K Steps', pts: '+150 TH', status: 'Completed', pct: 100, icon: Footprints, color: 'bg-[#F2F8F2] text-[#2E9B70]' },
        ];

    const assignedActivities: Array<{
      title: string;
      pts: string;
      status: ChallengeStatus;
      statusLabel: string;
    }> = isAr
      ? [
          { title: 'تسجيل روتين النوم المسائي', pts: '+25 TH', status: 'Pending', statusLabel: 'قيد الانتظار' },
          { title: 'سجل شرب الماء في اليوم الرابع', pts: '+20 TH', status: 'Submitted', statusLabel: 'تم الإرسال' },
          { title: 'استراحة تنفّس الصف السابع', pts: '+30 TH', status: 'Approved', statusLabel: 'معتمد' },
        ]
      : [
          { title: 'Evening bedtime routine log', pts: '+25 TH', status: 'Pending', statusLabel: 'Pending' },
          { title: 'Day 4 hydration check-in', pts: '+20 TH', status: 'Submitted', statusLabel: 'Submitted' },
          { title: 'Grade 7 breathing reset', pts: '+30 TH', status: 'Approved', statusLabel: 'Approved' },
        ];

    const filteredActivities =
      challengeStatusFilter === 'all'
        ? assignedActivities
        : assignedActivities.filter((a) => a.status === challengeStatusFilter);

    const statusBadgeStyle: Record<ChallengeStatus, string> = {
      Pending: 'bg-[#FFF8EB] text-[#B4690E]',
      Submitted: 'bg-[#E7F0FD] text-[#0359AE]',
      Approved: 'bg-[#F2F8F2] text-[#2E9B70]',
    };

    return (
      <div className="space-y-4">
        {/* Challenge Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#1B4332] p-4 text-white">
          <div>
            <p className="text-[11px] font-bold tracking-wide text-[#8CCB9B]">
              {isAr ? 'تحديات مدرسة كورال' : 'CORAL CHALLENGES'}
            </p>
            <h5 className="mt-0.5 text-base font-bold sm:text-lg">
              {isAr ? 'التحديات والأنشطة المخصّصة' : 'Active Challenges & Assigned Quests'}
            </h5>
          </div>
          <span className="rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white tabular-nums">
            {isAr ? '6 تحديات · 2 مكتملان' : '6 Challenges · 2 Completed'}
          </span>
        </div>

        {/* 6 Challenge Cards */}
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((ch) => {
            const Icon = ch.icon;
            return (
              <div
                key={ch.title}
                className="flex flex-col justify-between rounded-xl border border-[#E6E0D4] bg-white p-3.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${ch.color}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums text-[11px] font-bold text-[#2E9B70]">
                      {ch.pts}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#1E2A3B]">{ch.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#5A6478]">{ch.status}</p>
                </div>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
                  <div
                    className="h-full rounded-full bg-[#2E9B70]"
                    style={{ width: `${ch.pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Assigned Activities with Pending / Submitted / Approved */}
        <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAE0] pb-3">
            <p className="text-xs font-bold text-[#1B4332]">
              {isAr ? 'الأنشطة المعيّنة' : 'Assigned Activities'}
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              {(['all', 'Pending', 'Submitted', 'Approved'] as const).map((statusKey) => (
                <button
                  key={statusKey}
                  type="button"
                  onClick={() => setChallengeStatusFilter(statusKey)}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                    challengeStatusFilter === statusKey
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#FAF7F0] text-[#5A6478] hover:text-[#1E2A3B]'
                  }`}
                >
                  {statusKey === 'all'
                    ? isAr
                      ? 'الكل'
                      : 'All'
                    : isAr
                      ? statusKey === 'Pending'
                        ? 'قيد الانتظار'
                        : statusKey === 'Submitted'
                          ? 'تم الإرسال'
                          : 'معتمد'
                      : statusKey}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 space-y-2">
            {filteredActivities.map((act) => (
              <div
                key={act.title}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E6E0D4] bg-[#FAF7F0] px-3 py-2.5 text-xs"
              >
                <span className="font-semibold text-[#1E2A3B]">{act.title}</span>
                <div className="flex items-center gap-2">
                  <span className="tabular-nums font-bold text-[#2E9B70]">{act.pts}</span>
                  <span
                    className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      statusBadgeStyle[act.status]
                    }`}
                  >
                    {act.statusLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderRewardsModule = () => {
    const categories: Array<{ id: RewardCategory; label: string }> = isAr
      ? [
          { id: 'all', label: 'الكل' },
          { id: 'recognition', label: 'التقدير والمكانة' },
          { id: 'academic', label: 'مسرّعات أكاديمية' },
          { id: 'wellness', label: 'العافية النفسية' },
          { id: 'tech', label: 'الألعاب والتقنية' },
          { id: 'sports', label: 'معدات الرياضة واللياقة' },
          { id: 'outdoor', label: 'تجارب خارجية' },
        ]
      : [
          { id: 'all', label: 'All' },
          { id: 'recognition', label: 'Recognition & Status' },
          { id: 'academic', label: 'Academic Accelerators' },
          { id: 'wellness', label: 'Mental Wellness' },
          { id: 'tech', label: 'Gaming & Tech' },
          { id: 'sports', label: 'Sports and Fitness Gear' },
          { id: 'outdoor', label: 'Outdoor Experiences' },
        ];

    const rewards: Array<{
      id: string;
      category: RewardCategory;
      title: string;
      subtitle: string;
      cost: number;
      icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean | 'true' }>;
      color: string;
    }> = isAr
      ? [
          {
            id: 'jarir',
            category: 'academic',
            title: 'قسيمة مكتبة جرير (نموذج توضيحي)',
            subtitle: 'مسرّعات أكاديمية · كتب وأدوات دراسية',
            cost: 500,
            icon: BookOpen,
            color: 'bg-[#E7F0FD] text-[#0359AE]',
          },
          {
            id: 'noon',
            category: 'tech',
            title: 'بطاقة هدية نون (نموذج توضيحي)',
            subtitle: 'الألعاب والتقنية',
            cost: 650,
            icon: Gamepad2,
            color: 'bg-[#FFF8EB] text-[#D9820B]',
          },
          {
            id: 'amazon',
            category: 'sports',
            title: 'بطاقة هدية أمازون (نموذج توضيحي)',
            subtitle: 'معدات الرياضة واللياقة',
            cost: 600,
            icon: Trophy,
            color: 'bg-[#F2F8F2] text-[#2E9B70]',
          },
          {
            id: 'recognition',
            category: 'recognition',
            title: 'شهادة التميّز المدرسي',
            subtitle: 'التقدير والمكانة',
            cost: 300,
            icon: Award,
            color: 'bg-[#EEF2FF] text-[#3730A3]',
          },
          {
            id: 'wellness',
            category: 'wellness',
            title: 'مفكرة اليقظة والتركيز',
            subtitle: 'العافية النفسية',
            cost: 350,
            icon: HeartHandshake,
            color: 'bg-[#E6F7F4] text-[#1D7874]',
          },
          {
            id: 'outdoor',
            category: 'outdoor',
            title: 'يوم نشاط خارجي للفريق',
            subtitle: 'تجارب خارجية',
            cost: 450,
            icon: Compass,
            color: 'bg-[#F2F8F2] text-[#2E9B70]',
          },
        ]
      : [
          {
            id: 'jarir',
            category: 'academic',
            title: 'Jarir Gift Card (Sample)',
            subtitle: 'Academic Accelerators',
            cost: 500,
            icon: BookOpen,
            color: 'bg-[#E7F0FD] text-[#0359AE]',
          },
          {
            id: 'noon',
            category: 'tech',
            title: 'Noon Gift Card (Sample)',
            subtitle: 'Gaming & Tech',
            cost: 650,
            icon: Gamepad2,
            color: 'bg-[#FFF8EB] text-[#D9820B]',
          },
          {
            id: 'amazon',
            category: 'sports',
            title: 'Amazon Gift Card (Sample)',
            subtitle: 'Sports and Fitness Gear',
            cost: 600,
            icon: Trophy,
            color: 'bg-[#F2F8F2] text-[#2E9B70]',
          },
          {
            id: 'recognition',
            category: 'recognition',
            title: 'School Recognition Certificate',
            subtitle: 'Recognition & Status',
            cost: 300,
            icon: Award,
            color: 'bg-[#EEF2FF] text-[#3730A3]',
          },
          {
            id: 'wellness',
            category: 'wellness',
            title: 'Mindfulness Reflection Journal',
            subtitle: 'Mental Wellness',
            cost: 350,
            icon: HeartHandshake,
            color: 'bg-[#E6F7F4] text-[#1D7874]',
          },
          {
            id: 'outdoor',
            category: 'outdoor',
            title: 'Outdoor Activity Pass',
            subtitle: 'Outdoor Experiences',
            cost: 450,
            icon: Compass,
            color: 'bg-[#F2F8F2] text-[#2E9B70]',
          },
        ];

    const visibleRewards =
      rewardCategory === 'all' ? rewards : rewards.filter((r) => r.category === rewardCategory);

    return (
      <div className="space-y-4">
        {/* Available TH Coins Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E0D4] bg-white p-4">
          <div>
            <p className="text-xs font-bold text-[#1B4332]">
              {isAr ? 'رصيد عملات TH المتاح' : 'Available TH Coins'}
            </p>
            <p className="mt-0.5 text-xl font-extrabold text-[#2E9B70] tabular-nums">
              {isAr ? '680 عملة TH' : '680 TH Coins'}
            </p>
          </div>
          <p className="max-w-xs text-[11px] text-[#5A6478]">
            {isAr
              ? 'أمثلة توضيحية من المتجر؛ المكافآت النهائية تختارها المدرسة وتعتمدها.'
              : 'Sample store examples shown; final rewards are chosen by Coral International School.'}
          </p>
        </div>

        {/* Reward Category Filters */}
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setRewardCategory(cat.id)}
              className={`shrink-0 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                rewardCategory === cat.id
                  ? 'border-[#1B4332] bg-[#1B4332] text-white'
                  : 'border-[#E6E0D4] bg-white text-[#5A6478] hover:text-[#1E2A3B]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reward Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleRewards.map((reward) => {
            const Icon = reward.icon;
            const isRedeemed = redeemedId === reward.id;
            return (
              <div
                key={reward.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6E0D4] bg-white p-3.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${reward.color}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="tabular-nums rounded-md bg-[#F2F8F2] px-2 py-0.5 text-[11px] font-bold text-[#2E9B70]">
                      {reward.cost} TH
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#1E2A3B]">{reward.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#5A6478]">{reward.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setRedeemedId(isRedeemed ? null : reward.id)}
                  className={`mt-3 w-full rounded-lg py-1.5 text-[11px] font-bold transition-colors ${
                    isRedeemed
                      ? 'bg-[#F2F8F2] text-[#2E9B70]'
                      : 'bg-[#0359AE] text-white hover:bg-[#023E7A]'
                  }`}
                >
                  {isRedeemed
                    ? isAr
                      ? 'تمت معاينة الاستبدال ✓'
                      : 'Sample selected ✓'
                    : isAr
                      ? 'معاينة الاستبدال'
                      : 'Redeem'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderLibraryModule = () => {
    const resources = isAr
      ? [
          {
            pillar: 'habits',
            title: 'النوم والحركة والتغذية',
            sub: 'محتوى عافية قصير يناسب العمر · دقيقتان',
            tag: 'عادات يومية صحية',
          },
          {
            pillar: 'mind',
            title: 'أدوات فهم المشاعر والهدوء',
            sub: 'تقنيات مستوحاة من العلاج المعرفي السلوكي',
            tag: 'عقل أهدأ وأقوى',
          },
          {
            pillar: 'mind',
            title: 'استراحة تنفّس لمدة 3 دقائق',
            sub: 'تمرين موجّه للتركيز خلال اليوم الدراسي',
            tag: 'عقل أهدأ وأقوى',
          },
          {
            pillar: 'routines',
            title: 'بناء روتين نوم ثابت',
            sub: 'خطوات بسيطة قبل النوم ليوم دراسي نشيط',
            tag: 'روتين يصنع النجاح',
          },
        ]
      : [
          {
            pillar: 'habits',
            title: 'Sleep, movement & balanced nutrition',
            sub: 'Short age-appropriate wellness resource · 2 min',
            tag: 'Healthy daily habits',
          },
          {
            pillar: 'mind',
            title: 'Understanding feelings & resilience',
            sub: 'Simple CBT-informed everyday wellbeing tools',
            tag: 'A calmer, stronger mind',
          },
          {
            pillar: 'mind',
            title: 'Guided 3-minute breathing break',
            sub: 'Quick focus reset between classes',
            tag: 'A calmer, stronger mind',
          },
          {
            pillar: 'routines',
            title: 'Steady evening & bedtime rhythm',
            sub: 'Daily routine guide for rested mornings',
            tag: 'Routines that set them up to win',
          },
        ];

    const filteredResources =
      libraryFilter === 'all' ? resources : resources.filter((r) => r.pillar === libraryFilter);

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E6E0D4] bg-white p-4">
          <div>
            <p className="text-sm font-bold text-[#1B4332]">
              {isAr ? 'مكتبة العافية المناسبة للعمر' : 'Age-Appropriate Wellness Library'}
            </p>
            <p className="mt-0.5 text-xs text-[#5A6478]">
              {isAr
                ? 'محتوى صحي قصير يدعم ركائز البرنامج الثلاث'
                : 'Short wellness resources aligned to the three programme pillars'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {(
              [
                ['all', isAr ? 'الكل' : 'All'],
                ['habits', isAr ? 'العادات' : 'Habits'],
                ['mind', isAr ? 'العقل' : 'Mind'],
                ['routines', isAr ? 'الروتين' : 'Routines'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setLibraryFilter(key)}
                className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                  libraryFilter === key
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-[#FAF7F0] text-[#5A6478] hover:text-[#1E2A3B]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {filteredResources.map((res) => (
            <div
              key={res.title}
              className="flex flex-col justify-between rounded-xl border border-[#E6E0D4] bg-white p-4"
            >
              <div>
                <span className="inline-block rounded-md bg-[#F2F8F2] px-2 py-0.5 text-[10px] font-bold text-[#2E9B70]">
                  {res.tag}
                </span>
                <p className="mt-2 text-xs font-bold text-[#1E2A3B] sm:text-sm">{res.title}</p>
                <p className="mt-1 text-[11px] text-[#5A6478]">{res.sub}</p>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-[#0359AE]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isAr ? 'محتوى قصير داخل التطبيق' : 'In-app wellness bite'}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderMessagesModule = () => {
    const contacts = isAr
      ? [
          {
            id: 'teacher',
            name: 'أ. ليلى المنصور',
            role: 'معلمة الفصل · كورال',
            preview: 'تحفيز بضغطة واحدة: التزام رائع اليوم!',
            messages: [
              { from: 'them', text: 'أحسنت يا أمينة في تحدي الصف هذا الأسبوع!' },
              { from: 'me', text: 'شكراً أستاذة ليلى! سنكمل التحدي مع الفريق.' },
            ],
          },
          {
            id: 'coach',
            name: 'المدرب طارق',
            role: 'مرشد العافية',
            preview: 'تذكير لطيف بأوقات شرب الماء والنوم.',
            messages: [
              { from: 'them', text: 'هل حافظت على وقت النوم الثابت هذا الأسبوع؟' },
              { from: 'me', text: 'نعم، أربعة أيام متتالية حتى الآن.' },
            ],
          },
        ]
      : [
          {
            id: 'teacher',
            name: 'Ms. Layla Al-Mansoor',
            role: 'Class Teacher · Coral',
            preview: 'One-tap shout-out: Great focus today!',
            messages: [
              { from: 'them', text: 'Great teamwork on your Grade 7 class challenge this week, Amina!' },
              { from: 'me', text: 'Thank you Ms. Layla! Looking forward to tomorrow’s activity.' },
            ],
          },
          {
            id: 'coach',
            name: 'Coach Tariq',
            role: 'Wellbeing Coach',
            preview: 'Keep up your 12-day healthy streak.',
            messages: [
              { from: 'them', text: 'Nice job staying consistent with your 3-minute breathing breaks.' },
              { from: 'me', text: 'It really helps before afternoon classes.' },
            ],
          },
        ];

    const activeContact = contacts.find((c) => c.id === selectedContactId) || contacts[0];
    const extraReplies = customMessages[activeContact.id] || [];

    return (
      <div className="grid overflow-hidden rounded-xl border border-[#E6E0D4] bg-white md:grid-cols-12">
        {/* Contact List */}
        <div className="border-b border-[#E6E0D4] bg-[#FAF7F0] p-3 md:col-span-5 md:border-b-0 md:border-e">
          <p className="mb-2.5 text-xs font-bold text-[#1B4332]">
            {isAr ? 'المعلمون والمرشدون' : 'Teachers & Coaches'}
          </p>
          <div className="space-y-1.5">
            {contacts.map((c) => {
              const selected = c.id === activeContact.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedContactId(c.id)}
                  className={`flex w-full items-start gap-2.5 rounded-lg border p-2.5 text-start transition-colors ${
                    selected
                      ? 'border-[#1B4332] bg-white shadow-2xs'
                      : 'border-transparent hover:bg-white/70'
                  }`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1B4332] text-xs font-bold text-white">
                    {c.name.slice(0, 2)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#1E2A3B]">{c.name}</p>
                    <p className="truncate text-[10px] font-medium text-[#2E9B70]">{c.role}</p>
                    <p className="mt-0.5 truncate text-[10px] text-[#5A6478]">{c.preview}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Conversation Thread + Composer */}
        <div className="flex flex-col justify-between p-3.5 md:col-span-7">
          <div>
            <div className="border-b border-[#EFEAE0] pb-2.5">
              <p className="text-xs font-bold text-[#1B4332]">{activeContact.name}</p>
              <p className="text-[10px] text-[#5A6478]">{activeContact.role}</p>
            </div>

            <div className="mt-3 space-y-2">
              {activeContact.messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    m.from === 'me'
                      ? 'ms-auto bg-[#1B4332] text-white'
                      : 'bg-[#FAF7F0] text-[#1E2A3B]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {extraReplies.map((reply, idx) => (
                <div
                  key={`extra-${idx}`}
                  className="ms-auto max-w-[85%] rounded-xl bg-[#1B4332] px-3 py-2 text-xs leading-relaxed text-white"
                >
                  {reply}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendSampleMessage} className="mt-4 flex items-center gap-2 border-t border-[#EFEAE0] pt-3">
            <input
              type="text"
              value={draftMessage}
              onChange={(e) => setDraftMessage(e.target.value)}
              placeholder={isAr ? 'اكتب رسالة قصيرة...' : 'Write a message...'}
              className="w-full rounded-lg border border-[#DCE5F0] bg-[#FAF7F0] px-3 py-2 text-xs text-[#1E2A3B] focus:border-[#0359AE] focus:outline-none"
            />
            <button
              type="submit"
              aria-label={isAr ? 'إرسال' : 'Send'}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0359AE] text-white transition-colors hover:bg-[#023E7A]"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
    );
  };

  const renderProfileModule = () => {
    const theme = avatarThemes[avatarBgIndex];
    const badges = isAr
      ? [
          { name: 'نجم التعلّم', icon: Star, color: 'text-[#D9820B] bg-[#FFF8EB]' },
          { name: 'بطل الترطيب', icon: Droplets, color: 'text-[#0359AE] bg-[#E7F0FD]' },
          { name: 'سلسلة 7 أيام', icon: Flame, color: 'text-[#FB001F] bg-[#FFF2F3]' },
          { name: 'عقل هادئ', icon: Wind, color: 'text-[#2E9B70] bg-[#F2F8F2]' },
          { name: 'نوم منتظم', icon: Moon, color: 'text-[#3730A3] bg-[#EEF2FF]' },
          { name: 'روح الفريق', icon: Award, color: 'text-[#1B4332] bg-[#F2F8F2]' },
        ]
      : [
          { name: 'Learning Star', icon: Star, color: 'text-[#D9820B] bg-[#FFF8EB]' },
          { name: 'Hydration Hero', icon: Droplets, color: 'text-[#0359AE] bg-[#E7F0FD]' },
          { name: '7-Day Streak', icon: Flame, color: 'text-[#FB001F] bg-[#FFF2F3]' },
          { name: 'Calm Mind', icon: Wind, color: 'text-[#2E9B70] bg-[#F2F8F2]' },
          { name: 'Steady Sleep', icon: Moon, color: 'text-[#3730A3] bg-[#EEF2FF]' },
          { name: 'Team Spirit', icon: Award, color: 'text-[#1B4332] bg-[#F2F8F2]' },
        ];

    return (
      <div className="space-y-4">
        {/* Student Avatar + Customise + Core Profile */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E6E0D4] bg-white p-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold ${theme.bg} ${theme.text}`}
            >
              AK
            </div>
            <div>
              <h5 className="text-base font-bold text-[#1B4332]">
                {isAr ? 'أمينة خالد' : 'Amina K.'}
              </h5>
              <p className="text-xs text-[#5A6478]">
                {isAr
                  ? 'الصف السابع · مدرسة كورال العالمية'
                  : 'Grade 7 · Coral International School'}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-[#2E9B70]">
                {isAr ? 'المستوى الفضي · مستوى 4' : 'Silver Tier · Achievement Level 4'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAvatarBgIndex((prev) => (prev + 1) % avatarThemes.length)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE5F0] bg-[#FAF7F0] px-3 py-2 text-xs font-bold text-[#023E7A] transition-colors hover:border-[#0359AE]/40"
          >
            <Palette className="h-3.5 w-3.5 text-[#0359AE]" aria-hidden="true" />
            <span>
              {isAr ? `تخصيص الصورة (${theme.label})` : `Customise avatar (${theme.label})`}
            </span>
          </button>
        </div>

        {/* Profile Stats Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { label: isAr ? 'عملات TH' : 'TH Coins', value: '680', color: 'text-[#0359AE]' },
            { label: isAr ? 'نقاط المستوى' : 'Tier Points', value: '1,240', color: 'text-[#1B4332]' },
            { label: isAr ? 'السلسلة الحالية' : 'Current Streak', value: isAr ? '12 يوماً' : '12 days', color: 'text-[#D9820B]' },
            { label: isAr ? 'الشارات المكتسبة' : 'Badges Earned', value: '6', color: 'text-[#2E9B70]' },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-[#E6E0D4] bg-white p-3">
              <p className="text-[11px] text-[#5A6478]">{stat.label}</p>
              <p className={`mt-1 tabular-nums text-base font-extrabold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Achievement Level Progress + Badge Collection */}
        <div className="rounded-xl border border-[#E6E0D4] bg-white p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-[#1B4332]">
              {isAr ? 'مجموعة الشارات ومستوى الإنجاز' : 'Badge Collection & Achievement Level'}
            </span>
            <span className="tabular-nums font-bold text-[#2E9B70]">78%</span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
            <div className="h-full w-[78%] rounded-full bg-[#2E9B70]" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {badges.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.name}
                  className="flex items-center gap-2.5 rounded-lg border border-[#E6E0D4] bg-[#FAF7F0] px-3 py-2"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${badge.color}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="truncate text-[11px] font-bold text-[#1E2A3B]">
                    {badge.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'home':
        return renderHomeModule();
      case 'challenges':
        return renderChallengesModule();
      case 'rewards':
        return renderRewardsModule();
      case 'library':
        return renderLibraryModule();
      case 'messages':
        return renderMessagesModule();
      case 'profile':
        return renderProfileModule();
    }
  };

  return (
    <div className="mt-16 border-t border-[#EAE1D2] pt-14 sm:mt-20 sm:pt-16">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h3 className="text-balance text-2xl font-extrabold tracking-tight text-[#023E7A] sm:text-3xl">
            {isAr ? 'استكشف تجربة thriveCampus' : 'Explore the thriveCampus Experience'}
          </h3>
          <p className="mt-2.5 text-base leading-relaxed text-[#5A6478]">
            {t.knowProgramme.subtitle}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#DCE5F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#5A6478] md:self-auto">
          <ShieldCheck className="h-4 w-4 text-[#0359AE]" aria-hidden="true" />
          {t.gamification.previewLabel}
        </span>
      </div>

      {/* Six Interactive Dashboard Category Tabs (Horizontal Desktop / Scrollable Mobile) */}
      <div
        role="tablist"
        aria-label={isAr ? 'أقسام لوحة الطالب' : 'Student dashboard modules'}
        className="mt-8 flex gap-2.5 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-6 md:overflow-visible md:pb-0"
      >
        {modules.map((mod) => {
          const Icon = mod.icon;
          const isSelected = activeModule === mod.id;
          return (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveModule(mod.id)}
              className={`flex min-w-[132px] shrink-0 snap-start items-center justify-center gap-2 rounded-xl border px-3.5 py-3 text-xs font-bold transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0359AE] md:min-w-0 sm:text-sm ${
                isSelected
                  ? 'border-[#0359AE] bg-[#0359AE] text-white shadow-sm'
                  : 'border-[#DCE5F0] bg-white text-[#1E2A3B] hover:border-[#0359AE]/40 hover:text-[#0359AE]'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{mod.label}</span>
            </button>
          );
        })}
      </div>

      {/* Large Interactive Student Dashboard Window */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#DCE5F0] bg-white p-2.5 shadow-sm sm:p-4">
        <div className="overflow-hidden rounded-2xl border border-[#D8D1C5] bg-[#FAF7F0]">
          <div className="grid lg:grid-cols-12">
            {/* Deep Forest-Green Sidebar */}
            <aside className="flex flex-col justify-between bg-[#1B4332] p-4 text-white lg:col-span-3">
              <div>
                <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                  <div>
                    <p className="text-sm font-extrabold tracking-wide text-white">
                      GOQii <span className="text-[#8CCB9B]">thriveCampus</span>
                    </p>
                    <p className="text-[11px] text-white/75">
                      {isAr ? 'مدرسة كورال العالمية' : 'Coral International School'}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-xs font-extrabold text-[#8CCB9B]">
                    C
                  </span>
                </div>

                <nav
                  aria-label={isAr ? 'قائمة لوحة الطالب التفاعلية' : 'Interactive dashboard sidebar'}
                  className="mt-3.5 flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
                >
                  {modules.map((mod) => {
                    const Icon = mod.icon;
                    const active = activeModule === mod.id;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveModule(mod.id)}
                        className={`flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-start text-xs transition-colors ${
                          active
                            ? 'bg-white font-bold text-[#1B4332] shadow-2xs'
                            : 'font-medium text-white/80 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="whitespace-nowrap">{mod.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-4 hidden items-center gap-2.5 rounded-xl bg-white/10 p-3 lg:flex">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${avatarThemes[avatarBgIndex].bg} ${avatarThemes[avatarBgIndex].text}`}
                >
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

            {/* Cream Main Dashboard Viewport */}
            <div className="p-4 sm:p-6 lg:col-span-9">
              <motion.div
                key={activeModule}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                {renderActiveModule()}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
