/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { EnrolmentState, Language } from './types/programme';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PillarCards } from './components/PillarCards';
import { GamificationSection } from './components/GamificationSection';
import { AudienceSection } from './components/AudienceSection';
import { DailyJourney } from './components/DailyJourney';
import { ParentExperience } from './components/ParentExperience';
import { PrivacySection } from './components/PrivacySection';
import { PricingSection } from './components/PricingSection';
import { FAQAccordion } from './components/FAQAccordion';
import { Footer } from './components/Footer';

const EnrolmentWizard = lazy(() =>
  import('./components/EnrolmentWizard').then((m) => ({ default: m.EnrolmentWizard }))
);

const STORAGE_KEY = 'coral_thrivecampus_enrolment_v2';

function createInitialEnrolmentState(): EnrolmentState {
  return {
    step: 1,
    parent: {
      fullName: '',
      relationship: '',
      mobile: '',
      email: '',
    },
    children: [
      {
        id: 'child-1',
        fullName: '',
        section: '',
        grade: '',
        dateOfBirth: '',
      },
    ],
    mainConsentAccepted: false,
    communicationsOptIn: false,
    paymentMethod: 'mada',
    confirmationRef: null,
    submittedAt: null,
  };
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isEnrolmentView, setIsEnrolmentView] = useState(false);
  const [enrolmentState, setEnrolmentState] = useState<EnrolmentState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as EnrolmentState;
      }
    } catch {
      // Ignore storage errors
    }
    return createInitialEnrolmentState();
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolmentState));
    } catch {
      // Ignore storage errors
    }
  }, [enrolmentState]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleStartEnrolment = () => {
    setIsEnrolmentView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitEnrolment = () => {
    setIsEnrolmentView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetEnrolment = () => {
    setEnrolmentState(createInitialEnrolmentState());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToKnowProgramme = () => {
    if (isEnrolmentView) {
      setIsEnrolmentView(false);
      setTimeout(() => {
        document.getElementById('know-programme')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById('know-programme')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
        className="min-h-screen bg-[#F3EBDD] text-[#1E2A3B] selection:bg-[#0359AE]/15 selection:text-[#023E7A]"
      >
        <Header
          lang={lang}
          onToggleLang={handleToggleLang}
          onStartEnrolment={handleStartEnrolment}
          isEnrolmentView={isEnrolmentView}
          onExitEnrolment={handleExitEnrolment}
        />

        <main>
          {isEnrolmentView ? (
            <Suspense
              fallback={
                <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm font-medium text-[#5A6478]">
                  {lang === 'ar' ? 'جارٍ التحميل...' : 'Loading...'}
                </div>
              }
            >
              <EnrolmentWizard
                lang={lang}
                state={enrolmentState}
                onChange={setEnrolmentState}
                onExitEnrolment={handleExitEnrolment}
                onResetEnrolment={handleResetEnrolment}
              />
            </Suspense>
          ) : (
            <>
              <HeroSection lang={lang} onStartEnrolment={handleStartEnrolment} />
              <PillarCards lang={lang} />
              <GamificationSection lang={lang} />
              <AudienceSection lang={lang} />
              <DailyJourney lang={lang} />
              <ParentExperience lang={lang} />
              <PrivacySection lang={lang} />
              <PricingSection lang={lang} onStartEnrolment={handleStartEnrolment} />
              <FAQAccordion lang={lang} />
            </>
          )}
        </main>

        <Footer
          lang={lang}
          onToggleLang={handleToggleLang}
          onJumpToKnowProgramme={handleJumpToKnowProgramme}
        />
      </div>
    </MotionConfig>
  );
}
