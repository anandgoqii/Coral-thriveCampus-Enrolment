import { Language, PolicyKey } from '../types/programme';
import heroStudentsImg from '../assets/images/hero_coral_students_1796897652803.jpg';
import introClassroomImg from '../assets/images/intro_campus_learning_1796897654249.jpg';
import pillarHabitsImg from '../assets/images/pillar_healthy_habits_1796897654105.jpg';
import pillarMindImg from '../assets/images/pillar_calm_mind_1796897653924.jpg';
import pillarRoutinesImg from '../assets/images/pillar_daily_routines_1796897654729.jpg';
import parentHomeImg from '../assets/images/parent_child_home_1796897654821.jpg';
import gamificationStudentsImg from '../assets/images/gamification_students_celebrate_1796982940900.jpg';
import audienceStudentImg from '../assets/images/audience_student_driven_1796982942321.jpg';
import audienceParentImg from '../assets/images/audience_parent_peace_1796982943095.jpg';
import audienceTeacherImg from '../assets/images/audience_teacher_classroom_1796982943506.jpg';
import audienceSchoolImg from '../assets/images/audience_school_campus_1796982945800.jpg';
import privacyTrustImg from '../assets/images/privacy_parent_trust_1796982942893.jpg';

export const ASSETS = {
  heroStudents: heroStudentsImg,
  introClassroom: introClassroomImg,
  pillarHabits: pillarHabitsImg,
  pillarMind: pillarMindImg,
  pillarRoutines: pillarRoutinesImg,
  parentHome: parentHomeImg,
  gamificationStudents: gamificationStudentsImg,
  audienceStudent: audienceStudentImg,
  audienceParent: audienceParentImg,
  audienceTeacher: audienceTeacherImg,
  audienceSchool: audienceSchoolImg,
  privacyTrust: privacyTrustImg,
} as const;

export const SUPPORT_PHONE = '+966 500 308 102';
export const UNIT_PRICE_SAR = 150;
export const VAT_RATE = 0.15;

export interface ProgrammeCopy {
  brand: {
    schoolName: string;
    programmeName: string;
    partnershipTag: string;
    academicYear: string;
  };
  nav: {
    home: string;
    programme: string;
    howItWorks: string;
    dayInLife: string;
    privacy: string;
    faqs: string;
    enrolCta: string;
    languageToggle: string;
    backToHome: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    kicker: string;
    headline: string;
    leadBeforeStrong: string;
    leadStrong: string;
    leadAfterStrong: string;
    enrolCta: string;
    knowCta: string;
    trustChips: string[];
    imageAlt: string;
    streakLabel: string;
    streakValue: string;
    pointsLabel: string;
    pointsValue: string;
  };
  pillars: {
    eyebrow: string;
    headline: string;
    subhead: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
      image: string;
      imageAlt: string;
      accent: 'green' | 'blue' | 'orange';
    }>;
  };
  gamification: {
    headline: string;
    subhead: string;
    cards: Array<{
      id: string;
      number: string;
      title: string;
      description: string;
      accent: 'green' | 'orange' | 'blue';
    }>;
    stripCloseTitle: string;
    stripCloseSub: string;
    imageAlt: string;
    previewLabel: string;
    previewStudent: string;
    previewPoints: string;
    previewStreak: string;
    previewItems: Array<{
      title: string;
      points: string;
      done: boolean;
    }>;
    previewRewardNote: string;
  };
  audience: {
    eyebrow: string;
    headline: string;
    items: Array<{
      role: string;
      title: string;
      description: string;
      image: string;
      imageAlt: string;
      accent: 'blue' | 'green' | 'orange' | 'deep';
    }>;
  };
  knowProgramme: {
    title: string;
    subtitle: string;
    classroomImageAlt: string;
    dayTitle: string;
    stages: Array<{
      number: string;
      id: string;
      title: string;
      description: string;
    }>;
  };
  parentSnapshot: {
    eyebrow: string;
    disclaimer: string;
    title: string;
    subtitle: string;
    imageAlt: string;
    habitOverviewTitle: string;
    digestMeta: string;
    overview: Array<{
      id: 'habits' | 'streak' | 'achievements';
      label: string;
      value: string;
      caption: string;
    }>;
    habitsSectionTitle: string;
    habits: Array<{
      label: string;
      value: string;
      completed: number;
      total: number;
      percent: number;
    }>;
    highlightsSectionTitle: string;
    highlights: Array<{
      id: 'badge' | 'challenge' | 'routine';
      title: string;
      detail: string;
    }>;
    highlightsNote: string;
    starterSectionTitle: string;
    starterPrompts: string[];
    nextPromptCta: string;
    consentNote: string;
  };
  privacy: {
    eyebrow: string;
    headline: string;
    bullets: Array<{
      text: string;
      highlight?: string;
    }>;
    viewConsentCta: string;
    consentModalTitle: string;
    closeLabel: string;
    imageAlt: string;
  };
  pricing: {
    eyebrow: string;
    headline: string;
    description: string;
    disclaimer: string;
    cta: string;
  };
  faqs: {
    eyebrow: string;
    headline: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  enrolment: {
    progressLabels: [string, string, string];
    confirmationProgressLabel: string;
    step1: {
      title: string;
      subtitle: string;
      parentHeading: string;
      fullName: string;
      relationship: string;
      relationPlaceholder: string;
      relations: {
        father: string;
        mother: string;
        guardian: string;
      };
      mobile: string;
      mobilePlaceholder: string;
      mobileHint: string;
      email: string;
      childrenHeading: string;
      childLabel: string;
      removeChild: string;
      childName: string;
      section: string;
      sectionPlaceholder: string;
      sectionOptions: {
        boys: string;
        girls: string;
      };
      grade: string;
      gradePlaceholder: string;
      grades: Array<{ value: string; label: string }>;
      dob: string;
      addChild: string;
      cancelCta: string;
      continueCta: string;
      errors: {
        parentName: string;
        relationship: string;
        mobile: string;
        email: string;
        childIncomplete: string;
      };
    };
    step2: {
      title: string;
      subtitle: string;
      consentTitle: string;
      consentIntro: string;
      consentBullets: Array<{
        lead: string;
        body: string;
      }>;
      showOtherLangLabel: string;
      hideOtherLangLabel: string;
      mainCheckboxLead: string;
      mainCheckboxBody: string;
      commsCheckboxLabel: string;
      consentError: string;
      backCta: string;
      continueCta: string;
    };
    step3: {
      title: string;
      subtitle: string;
      orderSummaryTitle: string;
      childRowPrefix: string;
      subtotalLabel: string;
      vatLabel: string;
      totalLabel: string;
      vatNote: string;
      paymentMethodHeading: string;
      methods: Array<{
        id: 'mada' | 'apple' | 'card' | 'school';
        logoLabel: string;
        name: string;
      }>;
      prototypeGatewayNoteTitle: string;
      prototypeGatewayNoteBody: string;
      cardNumberLabel: string;
      expiryLabel: string;
      cvvLabel: string;
      nameOnCardLabel: string;
      schoolNoticeLead: string;
      schoolNoticeBody: string;
      securityNote: string;
      backCta: string;
      payNowCta: string;
      applePayCta: string;
      confirmReserveCta: string;
    };
    confirm: {
      title: string;
      subtitle: string;
      prototypeNote: string;
      nextStepsTitle: string;
      nextSteps: string[];
      restartCta: string;
      backHomeCta: string;
    };
  };
  footer: {
    initiativeLine: string;
    companyLine: string;
    links: Array<{
      key: PolicyKey;
      label: string;
    }>;
    policies: Record<
      PolicyKey,
      {
        title: string;
        paragraphs: string[];
      }
    >;
  };
}

export const CONTENT: Record<Language, ProgrammeCopy> = {
  en: {
    brand: {
      schoolName: 'Coral International School',
      programmeName: 'thriveCampus',
      partnershipTag: 'Coral International School × thriveCampus',
      academicYear: 'ACADEMIC YEAR 2026–27',
    },
    nav: {
      home: 'Home',
      programme: 'Why It Matters',
      howItWorks: 'The Experience',
      dayInLife: 'How It Works',
      privacy: 'Privacy & Safety',
      faqs: 'Parent FAQs',
      enrolCta: 'Enrol my child →',
      languageToggle: 'عربي',
      backToHome: '← Back to home',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      kicker: 'A NEW CORAL INITIATIVE · ACADEMIC YEAR 2026–27',
      headline: "Your child's future starts with\ntoday's habits.",
      leadBeforeStrong: 'Coral International School and GOQii are introducing ',
      leadStrong: 'thriveCampus',
      leadAfterStrong:
        ', which turns healthy living into a game your child actually wants to play. Students earn points, build streaks and unlock rewards for the small daily habits that shape a healthier body, a calmer mind and a steadier routine.',
      enrolCta: 'Enrol my child →',
      knowCta: 'Know the programme',
      trustChips: [
        '✦ XPRIZE Healthspan Participant',
        '✦ Arabic-first · Saudi-data-resident',
        '✦ PDPL-compliant',
      ],
      imageAlt: 'Coral International School students smiling together on campus',
      streakLabel: 'Healthy streak',
      streakValue: '12 days',
      pointsLabel: 'Daily points',
      pointsValue: '+45 pts',
    },
    pillars: {
      eyebrow: 'Going beyond the grades',
      headline: 'Three pillars. One daily routine.',
      subhead:
        "Every healthy choice earns points. Every day in a row grows the streak. They'll never miss a streak — now it's a healthy one.",
      items: [
        {
          number: '01',
          title: 'Healthy daily habits',
          description:
            'Sleep, movement, nutrition and mindfulness — built through gamified streaks, not lectures.',
          image: ASSETS.pillarHabits,
          imageAlt: 'Balanced lunch, fresh fruit, water bottle, and athletic shoes in sunlight',
          accent: 'green',
        },
        {
          number: '02',
          title: 'A calmer, stronger mind',
          description:
            'Simple daily check-ins and CBT-informed tools that help students understand their feelings and bounce back from tough days.',
          image: ASSETS.pillarMind,
          imageAlt: 'Student journaling quietly beside a sunlit school library window',
          accent: 'blue',
        },
        {
          number: '03',
          title: 'Routines that set them up to win',
          description:
            'Better sleep and a steady daily rhythm, so students start each day rested, organised and ready to focus.',
          image: ASSETS.pillarRoutines,
          imageAlt: 'Tidy evening study desk with lamp, planner, and restful atmosphere',
          accent: 'orange',
        },
      ],
    },
    gamification: {
      headline: 'Healthy, played like a game',
      subhead:
        'Kids already love points, levels and streaks. thriveCampus puts that same energy behind habits that matter, so staying healthy feels like winning.',
      cards: [
        {
          id: 'points',
          number: '01',
          title: 'Earn points',
          description: 'Every glass of water, every check-in, every early night pays off.',
          accent: 'green',
        },
        {
          id: 'streaks',
          number: '02',
          title: 'Build healthy streaks',
          description: 'Day after day, the streak grows, and so does the habit.',
          accent: 'orange',
        },
        {
          id: 'badges',
          number: '03',
          title: 'Unlock badges and quests',
          description: 'Missions and milestones that give every week something to aim for.',
          accent: 'blue',
        },
        {
          id: 'rewards',
          number: '04',
          title: 'Spend in the reward store',
          description: 'Points turn into real rewards chosen by the school.',
          accent: 'orange',
        },
      ],
      stripCloseTitle: 'Ready to learn, not to scroll.',
      stripCloseSub: 'Students arrive rested, focused and full of energy.',
      imageAlt: 'Coral International School students cheering together outdoors after completing a healthy team challenge',
      previewLabel: 'Illustrative Visual Representation — Not a Live Account',
      previewStudent: 'Sample Student View',
      previewPoints: '680 pts',
      previewStreak: '12-day streak',
      previewItems: [
        { title: 'Morning wake-up & sleep check-in', points: '+15 pts', done: true },
        { title: 'Water & meals on time', points: '+20 pts', done: true },
        { title: '3-minute breathing break', points: '+15 pts', done: true },
        { title: 'Screens down & steady bedtime', points: '+20 pts', done: false },
      ],
      previewRewardNote: 'Points turn into real rewards chosen by the school.',
    },
    audience: {
      eyebrow: 'A whole-family model',
      headline: 'Students at the center. Everyone around them.',
      items: [
        {
          role: 'THE STUDENT',
          title: 'From distracted to driven',
          description:
            'A gamified daily app with points, healthy streaks, badges, mood check-ins and Wellness Buddies.',
          image: ASSETS.audienceStudent,
          imageAlt: 'Focused student smiling at a sunlit study desk with a notebook and glass of water',
          accent: 'green',
        },
        {
          role: 'THE PARENT',
          title: 'From anxiety to peace of mind',
          description:
            'A weekly snapshot of their habits, streaks and wins. Transparent consent controls. Nothing seen without your approval.',
          image: ASSETS.audienceParent,
          imageAlt: 'Smiling parents relaxing together in a warm sunlit living room reviewing their child’s progress',
          accent: 'blue',
        },
        {
          role: 'THE TEACHER',
          title: 'From overwhelmed to in command',
          description:
            'Class-level wellbeing view. One-tap shout-outs and class challenges to reinforce positive behaviour.',
          image: ASSETS.audienceTeacher,
          imageAlt: 'Encouraging teacher guiding attentive students in a modern classroom',
          accent: 'orange',
        },
        {
          role: 'THE SCHOOL',
          title: 'From running a school to leading an institution',
          description: 'Board-ready reports. Real-time dashboards. Vision 2030 alignment.',
          image: ASSETS.audienceSchool,
          imageAlt: 'Sunlit modern international school courtyard with landscaped walkways',
          accent: 'deep',
        },
      ],
    },
    knowProgramme: {
      title: 'Know the programme',
      subtitle:
        "How thriveCampus works at Coral — from the day your child opens the app to the weekly snapshot you'll receive as a parent.",
      classroomImageAlt: 'Students and educator engaged in a classroom wellbeing activity',
      dayTitle: 'A day in the life',
      stages: [
        {
          number: '1',
          id: 'morning',
          title: 'Morning check-in',
          description:
            "Your child opens the app, logs their wake-up time and sleep, and sees today's points target and current streak.",
        },
        {
          number: '2',
          id: 'school',
          title: 'During the school day',
          description:
            'Movement, meals on time, water and a 3-minute breathing break, each logged with a tap and each worth points. Teachers can send one-tap shout-outs.',
        },
        {
          number: '3',
          id: 'after-school',
          title: 'After school',
          description:
            'A quick mood check-in, short age-appropriate wellness content, and a class challenge or quest to work on with friends.',
        },
        {
          number: '4',
          id: 'evening',
          title: 'Evening wind-down',
          description:
            'Plan tomorrow, brush, screens down and a steady bedtime. One more day on the streak.',
        },
        {
          number: '5',
          id: 'weekly',
          title: 'End of the week — the parent snapshot',
          description:
            'You receive a weekly holistic snapshot. Not surveillance — a conversation starter you can use at the dinner table.',
        },
      ],
    },
    parentSnapshot: {
      eyebrow: 'End of the week — the parent snapshot',
      disclaimer: 'Illustrative Visual Representation — Not a Live Account',
      title: "Your Child's Week at a Glance",
      subtitle:
        'A weekly snapshot of their habits, streaks and wins. Transparent consent controls. Nothing seen without your approval.',
      imageAlt: 'Parent and child smiling together while reviewing weekly progress on a tablet',
      habitOverviewTitle: 'Weekly habits & streaks snapshot',
      digestMeta: 'Illustrative Weekly Digest · Academic Year 2026–27',
      overview: [
        {
          id: 'habits',
          label: 'Healthy habits completed',
          value: '18 / 20',
          caption: 'Illustrative weekly check-ins',
        },
        {
          id: 'streak',
          label: 'Current healthy streak',
          value: '12 days',
          caption: 'Consecutive days active',
        },
        {
          id: 'achievements',
          label: 'Achievements earned',
          value: '3 wins',
          caption: 'Badges & class challenges',
        },
      ],
      habitsSectionTitle: 'Healthy habits progress',
      habits: [
        { label: 'Morning check-in & sleep', value: '5 / 5', completed: 5, total: 5, percent: 100 },
        { label: 'Movement, meals & water', value: '4 / 5', completed: 4, total: 5, percent: 80 },
        { label: '3-minute breathing break', value: '4 / 5', completed: 4, total: 5, percent: 80 },
        { label: 'Evening wind-down & bedtime', value: '5 / 5', completed: 5, total: 5, percent: 100 },
      ],
      highlightsSectionTitle: 'Weekly highlights',
      highlights: [
        {
          id: 'badge',
          title: 'Learning Star badge',
          detail: '3 consecutive habit days completed',
        },
        {
          id: 'challenge',
          title: 'Water Warrior Challenge',
          detail: 'Active participation in class hydration challenge',
        },
        {
          id: 'routine',
          title: 'Evening wind-down consistency',
          detail: '5 / 5 steady bedtimes logged this school week',
        },
      ],
      highlightsNote: 'Illustrative milestones · Personal details remain private without consent.',
      starterSectionTitle: 'Parent conversation starter (optional)',
      starterPrompts: [
        'Which healthy habit felt easiest to keep going this week, and which one was the most fun?',
        'How did the 3-minute breathing break or class challenge feel between lessons?',
        'Which school reward are you excited to work toward with your points next?',
      ],
      nextPromptCta: 'Another prompt',
      consentNote:
        'Transparent consent controls. Nothing seen without your approval.',
    },
    privacy: {
      eyebrow: 'Privacy by design',
      headline: 'What the school sees — and what it never sees',
      bullets: [
        {
          text: 'Coral leadership sees cohort-level trends only — never individual child data without appropriate consent.',
          highlight: 'cohort-level trends only',
        },
        {
          text: 'Mental-health screening data is governed by age-tiered rules. For adolescents, student consent is required.',
          highlight: 'age-tiered rules',
        },
        {
          text: 'All data is hosted inside the Kingdom of Saudi Arabia in full compliance with PDPL.',
          highlight: 'inside the Kingdom of Saudi Arabia',
        },
        {
          text: 'Zero third-party sharing for advertising, marketing or resale. Ever.',
          highlight: 'Zero third-party sharing',
        },
        {
          text: 'You can withdraw consent at any time, and a pro-rata refund is handled under the published refund policy.',
          highlight: 'withdraw consent at any time',
        },
      ],
      viewConsentCta: 'Parental consent',
      consentModalTitle: 'Consent to enrol your child in GOQii thriveCampus',
      closeLabel: 'Close',
      imageAlt: 'Parent and school counsellor speaking warmly in a bright private meeting room',
    },
    pricing: {
      eyebrow: 'The offer',
      headline: 'SAR 150 per student · per year',
      description:
        'Less than one textbook, for a whole year of healthier habits. The full app, points, badges and rewards, mood check-ins and the parent portal are all included.',
      disclaimer: 'Excluding VAT. Parent-opt-in. Never mandatory.',
      cta: 'Start enrolment →',
    },
    faqs: {
      eyebrow: 'Frequently asked questions',
      headline: 'What parents ask first',
      items: [
        {
          question: 'Is the programme compulsory?',
          answer:
            'No. thriveCampus is a parent-opt-in offering. Neither the school nor GOQii may compel any student to participate.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'SAR 150 per enrolled student per academic year (excluding VAT). There is nothing else to pay — the app, points, badges and rewards, mood check-ins and the parent portal are all included.',
        },
        {
          question: 'Is the Mind pillar therapy?',
          answer:
            "No. Mood check-ins and CBT-informed techniques are everyday wellbeing tools, not therapy or diagnosis. If a concern comes up, it goes to Coral's school counsellor under the agreed safeguarding pathway.",
        },
        {
          question: "Where is my child's data stored?",
          answer:
            'All personal data is hosted inside the Kingdom of Saudi Arabia in full compliance with the Personal Data Protection Law (PDPL).',
        },
        {
          question: 'Can I withdraw after enrolling?',
          answer:
            'Yes — at any time. Consent is fully revocable and a pro-rata refund is processed under the published refund policy.',
        },
        {
          question: 'How much screen time does this add?',
          answer:
            'About 5–10 minutes a day. It swaps aimless scrolling for short, rewarding moments that build healthy habits.',
        },
        {
          question: 'Who is GOQii?',
          answer:
            'GOQii is a global preventive-healthcare and wellness company operating in the Kingdom as GOQii Health Arabia Company (CR 7055540277), licensed by the Ministry of Commerce and designed for KSA schools (Arabic-first).',
        },
      ],
    },
    enrolment: {
      progressLabels: ['Child details', 'Parent consent', 'Payment'],
      confirmationProgressLabel: 'Welcome to thriveCampus!',
      step1: {
        title: 'Who are we enrolling?',
        subtitle: 'Start by telling us about yourself, then add each child you wish to enrol.',
        parentHeading: 'YOUR DETAILS (PARENT / GUARDIAN)',
        fullName: 'Full name',
        relationship: 'Relationship to child',
        relationPlaceholder: '—',
        relations: {
          father: 'Father',
          mother: 'Mother',
          guardian: 'Legal guardian',
        },
        mobile: 'Mobile (Saudi number)',
        mobilePlaceholder: '05XXXXXXXX',
        mobileHint: 'We use this for WhatsApp confirmation and help-desk.',
        email: 'Email',
        childrenHeading: 'YOUR CHILD(REN)',
        childLabel: 'Child',
        removeChild: '× Remove',
        childName: "Child's full name",
        section: 'Section',
        sectionPlaceholder: '—',
        sectionOptions: {
          boys: 'Boys Section',
          girls: 'Girls Section',
        },
        grade: 'Grade',
        gradePlaceholder: '—',
        grades: [
          { value: '5', label: 'Grade 5' },
          { value: '6', label: 'Grade 6' },
          { value: '7', label: 'Grade 7' },
          { value: '8', label: 'Grade 8' },
          { value: '9', label: 'Grade 9' },
          { value: '10', label: 'Grade 10' },
          { value: '11', label: 'Grade 11' },
          { value: '12', label: 'Grade 12' },
        ],
        dob: 'Date of birth',
        addChild: '+ Add another child',
        cancelCta: 'Cancel',
        continueCta: 'Continue →',
        errors: {
          parentName: 'Please enter your full name.',
          relationship: 'Please select your relationship to the child.',
          mobile: 'Please enter a valid Saudi mobile number (05XXXXXXXX).',
          email: 'Please enter a valid email address.',
          childIncomplete: "Please complete every child's details.",
        },
      },
      step2: {
        title: 'Parental consent',
        subtitle:
          'Please read the consent statement carefully. You can revoke consent at any time.',
        consentTitle: 'Consent to enrol your child in GOQii thriveCampus',
        consentIntro:
          'As the parent or legal guardian of the child(ren) listed above, I voluntarily consent to their enrolment in the thriveCampus programme offered by Coral International School in partnership with GOQii Health Arabia Company (CR 7055540277). I understand and agree that:',
        consentBullets: [
          {
            lead: 'Voluntary participation.',
            body: 'This programme is a parent-opt-in offering. Neither the school nor GOQii may compel my child to participate.',
          },
          {
            lead: 'Data handling.',
            body: "My child's personal data will be processed in full compliance with the Saudi Personal Data Protection Law (PDPL) and hosted inside the Kingdom.",
          },
          {
            lead: 'School visibility.',
            body: "Coral leadership sees cohort-level engagement and wellbeing trends — never my child's individual data without the appropriate consent.",
          },
          {
            lead: 'Mental-health data.',
            body: 'Access to mental-health screening data is tiered by age. For adolescents, student consent is required for certain views.',
          },
          {
            lead: 'No third-party sharing.',
            body: 'Personal data is never shared with third parties for advertising, marketing or resale.',
          },
          {
            lead: 'Revocation.',
            body: 'I may withdraw my consent at any time via the app, by email, or by contacting the school. A pro-rata refund will be processed under the published refund policy.',
          },
          {
            lead: 'Safeguarding.',
            body: "Any clinical concern identified through the programme will be escalated to Coral's school counsellor under the agreed clinical pathway.",
          },
          {
            lead: 'Pricing.',
            body: 'The programme fee is SAR 150 per enrolled student per academic year, excluding VAT.',
          },
        ],
        showOtherLangLabel: 'عرض النص العربي',
        hideOtherLangLabel: 'إخفاء النص العربي',
        mainCheckboxLead: 'I have read and agreed',
        mainCheckboxBody:
          ' to the consent statement above, and I confirm I am the parent or legal guardian of the child(ren) being enrolled.',
        commsCheckboxLabel:
          'I agree to receive programme-related communications from Coral and GOQii via email and WhatsApp.',
        consentError: 'Please tick the consent checkbox to continue.',
        backCta: '← Back',
        continueCta: 'Continue to payment →',
      },
      step3: {
        title: 'Payment',
        subtitle:
          "Choose a payment method. Your child's account is activated the moment payment is confirmed.",
        orderSummaryTitle: 'Order summary',
        childRowPrefix: 'Child',
        subtotalLabel: 'Subtotal',
        vatLabel: 'VAT (15%)',
        totalLabel: 'Total',
        vatNote: 'Tax invoice emailed instantly after payment',
        paymentMethodHeading: 'PAYMENT METHOD',
        methods: [
          { id: 'mada', logoLabel: 'mada', name: 'Mada card' },
          { id: 'apple', logoLabel: 'Pay', name: 'Apple Pay' },
          { id: 'card', logoLabel: 'VISA', name: 'Credit / Debit card' },
          { id: 'school', logoLabel: '🏫', name: 'Pay via school finance' },
        ],
        prototypeGatewayNoteTitle: 'Prototype payment simulation',
        prototypeGatewayNoteBody:
          'This prototype does not connect to a live payment gateway and does not collect or store raw card details. Selecting a payment method simulates confirmation.',
        cardNumberLabel: 'Card number',
        expiryLabel: 'Expiry (MM/YY)',
        cvvLabel: 'CVV',
        nameOnCardLabel: 'Name on card',
        schoolNoticeLead: 'Pay via Coral school finance office',
        schoolNoticeBody:
          "— you have 7 working days from today to settle the fee at the school's finance office. Your child's account is reserved and activated once Coral confirms payment.",
        securityNote:
          '🔒 Secured by Saudi PCI-DSS compliant gateway · ZATCA-compliant tax invoice emailed instantly',
        backCta: '← Back',
        payNowCta: 'Pay now',
        applePayCta: 'Apple Pay',
        confirmReserveCta: 'Confirm & reserve',
      },
      confirm: {
        title: 'Welcome to thriveCampus!',
        subtitle:
          'Your enrolment is confirmed. A receipt has been sent to your email and a welcome message to your WhatsApp.',
        prototypeNote:
          'Prototype confirmation — no live payment gateway transaction was processed.',
        nextStepsTitle: 'What happens next',
        nextSteps: [
          'You will receive a tax invoice (ZATCA-compliant) by email within a few minutes.',
          'On Programme Launch Day, your child will install the app during class — no setup required at home.',
          'Your first weekly parent snapshot arrives at the end of launch week.',
          'Any question? Reach the bilingual help-desk at +966 500 308 102 or on WhatsApp.',
        ],
        restartCta: 'Enrol another child',
        backHomeCta: '← Back to home',
      },
    },
    footer: {
      initiativeLine:
        'An initiative by Coral International School · powered by GOQii thriveCampus',
      companyLine:
        'GOQii Health Arabia Company · CR 7055540277 · Licensed by the Ministry of Commerce, Kingdom of Saudi Arabia',
      links: [
        { key: 'about', label: 'About the programme' },
        { key: 'privacy', label: 'Privacy' },
        { key: 'terms', label: 'Terms' },
        { key: 'refund', label: 'Refund policy' },
        { key: 'help', label: 'Help desk' },
      ],
      policies: {
        about: {
          title: 'About the programme',
          paragraphs: [
            "How thriveCampus works at Coral — from the day your child opens the app to the weekly snapshot you'll receive as a parent.",
          ],
        },
        privacy: {
          title: 'Privacy',
          paragraphs: [
            'All data is hosted inside the Kingdom of Saudi Arabia in full compliance with PDPL.',
            'Zero third-party sharing for advertising, marketing or resale. Ever.',
          ],
        },
        terms: {
          title: 'Terms',
          paragraphs: [
            'This programme is a parent-opt-in offering. Neither the school nor GOQii may compel my child to participate.',
            'The programme fee is SAR 150 per enrolled student per academic year, excluding VAT.',
          ],
        },
        refund: {
          title: 'Refund policy',
          paragraphs: [
            'You can withdraw consent at any time, and a pro-rata refund is handled under the published refund policy.',
          ],
        },
        help: {
          title: 'Help desk',
          paragraphs: [
            'Any question? Reach the bilingual help-desk at +966 500 308 102 or on WhatsApp.',
          ],
        },
      },
    },
  },
  ar: {
    brand: {
      schoolName: 'مدرسة كورال العالمية',
      programmeName: 'thriveCampus',
      partnershipTag: 'مدرسة كورال العالمية × thriveCampus',
      academicYear: 'العام الدراسي 2026–27',
    },
    nav: {
      home: 'الرئيسية',
      programme: 'لماذا يهمّنا',
      howItWorks: 'التجربة',
      dayInLife: 'كيف يعمل البرنامج',
      privacy: 'الخصوصية والأمان',
      faqs: 'أسئلة أولياء الأمور',
      enrolCta: '← تسجيل طفلي',
      languageToggle: 'EN',
      backToHome: '→ العودة للرئيسية',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
    },
    hero: {
      kicker: 'مبادرة جديدة من كورال · العام الدراسي 2026–27',
      headline: 'مستقبلهم يبدأ بعادات اليوم.',
      leadBeforeStrong: 'تقدّم مدرسة كورال العالمية وشركة GOQii برنامج ',
      leadStrong: 'thriveCampus',
      leadAfterStrong:
        '، الذي يحوّل الحياة الصحية إلى لعبة يحبّ طفلك أن يلعبها. يكسب الطلاب النقاط، ويبنون سلاسل الإنجاز، ويفتحون المكافآت مقابل عادات يومية صغيرة تصنع جسماً أصحّ وعقلاً أهدأ وروتيناً أكثر انتظاماً.',
      enrolCta: '← تسجيل طفلي',
      knowCta: 'تعرّف على البرنامج',
      trustChips: [
        '✦ مشارك في XPRIZE Healthspan',
        '✦ عربي أولاً · البيانات داخل المملكة',
        '✦ متوافق مع نظام PDPL',
      ],
      imageAlt: 'طلاب مدرسة كورال العالمية يبتسمون معاً في ساحة المدرسة',
      streakLabel: 'سلسلة صحية',
      streakValue: '12 يوماً',
      pointsLabel: 'نقاط اليوم',
      pointsValue: '+45 نقطة',
    },
    pillars: {
      eyebrow: 'أبعد من الدرجات',
      headline: 'ثلاث ركائز. روتين يومي واحد.',
      subhead:
        'كل خيار صحي يكسب نقاطاً، وكل يوم متواصل يطيل السلسلة. لن يفوّتوا سلسلة أبداً — لكنها هذه المرة سلسلة صحية.',
      items: [
        {
          number: '01',
          title: 'عادات يومية صحية',
          description:
            'النوم والحركة والتغذية واليقظة الذهنية — تُبنى عبر سلاسل مُلعَّبة لا محاضرات.',
          image: ASSETS.pillarHabits,
          imageAlt: 'وجبة متوازنة وفاكهة طازجة وزجاجة ماء وحذاء رياضي في ضوء الصباح',
          accent: 'green',
        },
        {
          number: '02',
          title: 'عقل أهدأ وأقوى',
          description:
            'تسجيلات يومية بسيطة وأدوات مستوحاة من العلاج المعرفي السلوكي تساعد الطلاب على فهم مشاعرهم وتجاوز الأيام الصعبة.',
          image: ASSETS.pillarMind,
          imageAlt: 'طالبة تدوّن بهدوء بجانب نافذة مكتبة مدرسية مشرقة',
          accent: 'blue',
        },
        {
          number: '03',
          title: 'روتين يصنع النجاح',
          description:
            'نوم أفضل وإيقاع يومي منتظم، ليبدأ الطلاب كل يوم مرتاحين ومنظّمين ومستعدين للتركيز.',
          image: ASSETS.pillarRoutines,
          imageAlt: 'مكتب دراسة مسائي منظم مع مصباح دافئ ومخطط يومي وأجواء هادئة',
          accent: 'orange',
        },
      ],
    },
    gamification: {
      headline: 'الصحة… بروح اللعب',
      subhead:
        'يحبّ الأطفال النقاط والمستويات وسلاسل الإنجاز. ويوجّه thriveCampus هذا الحماس نحو عادات تصنع الفرق، فتصبح الصحة شعوراً بالفوز.',
      cards: [
        {
          id: 'points',
          number: '01',
          title: 'اكسب النقاط',
          description: 'كل كوب ماء، وكل تسجيل للمزاج، وكل نوم مبكر له مكافأته.',
          accent: 'green',
        },
        {
          id: 'streaks',
          number: '02',
          title: 'ابنِ سلاسل صحية',
          description: 'يوماً بعد يوم تطول السلسلة، وتترسّخ العادة.',
          accent: 'orange',
        },
        {
          id: 'badges',
          number: '03',
          title: 'افتح الشارات والمهمات',
          description: 'مهمات وإنجازات تمنح كل أسبوع هدفاً جديداً.',
          accent: 'blue',
        },
        {
          id: 'rewards',
          number: '04',
          title: 'اصرف في متجر المكافآت',
          description: 'تتحوّل النقاط إلى مكافآت حقيقية تختارها المدرسة.',
          accent: 'orange',
        },
      ],
      stripCloseTitle: 'جاهز للتعلّم لا للتمرير.',
      stripCloseSub: 'يصل الطلاب إلى الفصل مرتاحين ومركّزين ومفعمين بالطاقة.',
      imageAlt: 'طلاب مدرسة كورال العالمية يحتفلون معاً في الساحة المدرسية بعد إتمام تحدٍّ صحي جماعي',
      previewLabel: 'تمثيل مرئي توضيحي — ليس حساباً فعلياً',
      previewStudent: 'نموذج عرض الطالب',
      previewPoints: '680 نقطة',
      previewStreak: 'سلسلة 12 يوماً',
      previewItems: [
        { title: 'تسجيل الاستيقاظ والنوم صباحاً', points: '+15 نقطة', done: true },
        { title: 'الوجبات وشرب الماء في وقتها', points: '+20 نقطة', done: true },
        { title: 'استراحة تنفّس لمدة 3 دقائق', points: '+15 نقطة', done: true },
        { title: 'إبعاد الشاشات وموعد نوم ثابت', points: '+20 نقطة', done: false },
      ],
      previewRewardNote: 'تتحوّل النقاط إلى مكافآت حقيقية تختارها المدرسة.',
    },
    audience: {
      eyebrow: 'نموذج للعائلة بأكملها',
      headline: 'الطالب في المركز. والجميع من حوله.',
      items: [
        {
          role: 'الطالب',
          title: 'من التشتّت إلى الاندفاع',
          description:
            'تطبيق يومي مُلعَّب مع النقاط، وسلاسل إنجاز صحية، وشارات، وتسجيل للمزاج، ورفاق العافية.',
          image: ASSETS.audienceStudent,
          imageAlt: 'طالب يبتسم بتركيز أمام مكتبه الدراسي مع دفتر ملاحظات وكوب ماء',
          accent: 'green',
        },
        {
          role: 'ولي الأمر',
          title: 'من القلق إلى راحة البال',
          description:
            'لقطة أسبوعية لعاداتهم وسلاسل إنجازهم ونجاحاتهم. ضوابط موافقة شفافة. لا شيء يُشاهَد دون موافقتك.',
          image: ASSETS.audienceParent,
          imageAlt: 'والدان يبتسمان بطمأنينة في غرفة معيشة دافئة ومشرقة',
          accent: 'blue',
        },
        {
          role: 'المعلم',
          title: 'من الإرهاق إلى السيطرة',
          description:
            'لوحة عافية الصف. تحفيزات بضغطة واحدة وتحديات صفية لتعزيز السلوك الإيجابي.',
          image: ASSETS.audienceTeacher,
          imageAlt: 'معلم يشجّع طلابه أثناء نشاط صفي إيجابي في فصل حديث',
          accent: 'orange',
        },
        {
          role: 'المدرسة',
          title: 'من إدارة مدرسة إلى قيادة مؤسسة',
          description: 'تقارير جاهزة للمجلس. لوحات فورية. توافق مع رؤية 2030.',
          image: ASSETS.audienceSchool,
          imageAlt: 'فناء مدرسة حديثة مشرقة بأشعة الشمس ومساحات خضراء منظمة',
          accent: 'deep',
        },
      ],
    },
    knowProgramme: {
      title: 'تعرّف على البرنامج',
      subtitle:
        'كيف يعمل thriveCampus في كورال — من اللحظة التي يفتح فيها طفلك التطبيق إلى اللقطة الأسبوعية التي تصلك كولي أمر.',
      classroomImageAlt: 'طلاب ومعلمة يشاركون في نشاط تفاعلي للرفاه الطلابي داخل الفصل',
      dayTitle: 'يوم في البرنامج',
      stages: [
        {
          number: '1',
          id: 'morning',
          title: 'تسجيل الحضور الصباحي',
          description:
            'يفتح طفلك التطبيق، يسجّل وقت استيقاظه ونومه، ويرى هدف النقاط لليوم وسلسلة إنجازه الحالية.',
        },
        {
          number: '2',
          id: 'school',
          title: 'خلال اليوم الدراسي',
          description:
            'الحركة، والوجبات في وقتها، وشرب الماء، واستراحة تنفّس لمدة 3 دقائق، تُسجَّل كلها بضغطة وتكسب كلها نقاطاً. ويمكن للمعلمين إرسال تحفيزات بضغطة واحدة.',
        },
        {
          number: '3',
          id: 'after-school',
          title: 'بعد المدرسة',
          description:
            'تسجيل سريع للمزاج، ومحتوى صحي قصير يناسب العمر، وتحدٍّ صفي أو مهمة ينجزها مع أصدقائه.',
        },
        {
          number: '4',
          id: 'evening',
          title: 'الاستعداد للنوم مساءً',
          description:
            'التخطيط للغد، وتنظيف الأسنان، وإبعاد الشاشات، وموعد نوم ثابت. يوم جديد يُضاف إلى السلسلة.',
        },
        {
          number: '5',
          id: 'weekly',
          title: 'نهاية الأسبوع — لقطة ولي الأمر',
          description:
            'تصلك لقطة أسبوعية شاملة. ليست مراقبة — بل بداية حوار يمكنك استخدامها على مائدة العشاء.',
        },
      ],
    },
    parentSnapshot: {
      eyebrow: 'نهاية الأسبوع — لقطة ولي الأمر',
      disclaimer: 'تمثيل مرئي توضيحي — ليس حساباً فعلياً',
      title: 'أسبوع طفلك في لمحة',
      subtitle:
        'لقطة أسبوعية لعاداتهم وسلاسل إنجازهم ونجاحاتهم. ضوابط موافقة شفافة. لا شيء يُشاهَد دون موافقتك.',
      imageAlt: 'أم وابنها يبتسمان معاً أثناء متابعة اللقطة الأسبوعية على الجهاز اللوحي',
      habitOverviewTitle: 'نظرة عامة على العادات والسلاسل الأسبوعية',
      digestMeta: 'ملخّص أسبوعي توضيحي · العام الدراسي 2026–27',
      overview: [
        {
          id: 'habits',
          label: 'العادات الصحية المنجزة',
          value: '18 / 20',
          caption: 'تسجيلات أسبوعية توضيحية',
        },
        {
          id: 'streak',
          label: 'السلسلة الصحية الحالية',
          value: '12 يوماً',
          caption: 'أيام نشاط متواصلة',
        },
        {
          id: 'achievements',
          label: 'الإنجازات المكتسبة',
          value: '3 إنجازات',
          caption: 'شارات وتحديات صفية',
        },
      ],
      habitsSectionTitle: 'تقدّم العادات الصحية',
      habits: [
        { label: 'تسجيل الحضور الصباحي والنوم', value: '5 / 5', completed: 5, total: 5, percent: 100 },
        { label: 'الحركة والوجبات والماء', value: '4 / 5', completed: 4, total: 5, percent: 80 },
        { label: 'استراحة تنفّس لمدة 3 دقائق', value: '4 / 5', completed: 4, total: 5, percent: 80 },
        { label: 'الاستعداد للنوم مساءً', value: '5 / 5', completed: 5, total: 5, percent: 100 },
      ],
      highlightsSectionTitle: 'أبرز إنجازات الأسبوع',
      highlights: [
        {
          id: 'badge',
          title: 'شارة نجم التعلّم',
          detail: 'أُنجزت بعد 3 أيام متواصلة من العادات الصحية',
        },
        {
          id: 'challenge',
          title: 'تحدي محارب الماء',
          detail: 'مشاركة نشطة في تحدي شرب الماء الصفي',
        },
        {
          id: 'routine',
          title: 'انتظام روتين المساء',
          detail: 'تسجيل 5 / 5 أوقات نوم ثابتة هذا الأسبوع',
        },
      ],
      highlightsNote: 'محطات توضيحية · تبقى التفاصيل الفردية محمية بموافقتك.',
      starterSectionTitle: 'بداية حوار للوالدين (اختياري)',
      starterPrompts: [
        'ما العادة اليومية التي شعرت أنها الأسهل هذا الأسبوع، وأيّها كانت الأكثر متعة؟',
        'كيف كانت استراحة التنفّس لثلاث دقائق أو التحدي الصفي بين الحصص؟',
        'ما المكافأة في متجر المدرسة التي تتحمّس لجمع النقاط من أجلها تالياً؟',
      ],
      nextPromptCta: 'سؤال آخر',
      consentNote: 'ضوابط موافقة شفافة. لا شيء يُشاهَد دون موافقتك.',
    },
    privacy: {
      eyebrow: 'الخصوصية بتصميم أصيل',
      headline: 'ما تراه المدرسة — وما لا تراه أبداً',
      bullets: [
        {
          text: 'ترى قيادة كورال اتجاهات على مستوى الفوج فقط — لا بيانات فردية للطالب دون الموافقة المناسبة.',
          highlight: 'اتجاهات على مستوى الفوج فقط',
        },
        {
          text: 'تخضع بيانات فحص الصحة النفسية لـقواعد متدرّجة حسب العمر. وفي المراحل العليا تُشترط موافقة الطالب.',
          highlight: 'قواعد متدرّجة حسب العمر',
        },
        {
          text: 'جميع البيانات مُستضافة داخل المملكة العربية السعودية بامتثال كامل لنظام حماية البيانات (PDPL).',
          highlight: 'داخل المملكة العربية السعودية',
        },
        {
          text: 'لا مشاركة مع أي طرف ثالث لأغراض إعلانية أو تسويقية أو إعادة بيع. أبداً.',
          highlight: 'لا مشاركة مع أي طرف ثالث',
        },
        {
          text: 'يمكنك إلغاء الموافقة في أي وقت، ويُعالَج استرداد تناسبي وفق سياسة الاسترداد المنشورة.',
          highlight: 'يمكنك إلغاء الموافقة في أي وقت',
        },
      ],
      viewConsentCta: 'موافقة ولي الأمر',
      consentModalTitle: 'الموافقة على تسجيل طفلك في GOQii thriveCampus',
      closeLabel: 'إغلاق',
      imageAlt: 'ولي أمر ومرشدة مدرسية يتحاوران بثقة وود في قاعة اجتماعات مشرقة',
    },
    pricing: {
      eyebrow: 'العرض',
      headline: '150 ريالاً سعودياً لكل طالب سنوياً',
      description:
        'أقل من تكلفة كتاب مدرسي واحد، مقابل عام كامل من العادات الصحية. التطبيق الكامل، والنقاط والشارات والمكافآت، وتسجيل المزاج، وبوابة ولي الأمر — كلها مشمولة.',
      disclaimer: 'غير شامل ضريبة القيمة المضافة. بموافقة ولي الأمر. اختياري دائماً.',
      cta: '← ابدأ التسجيل',
    },
    faqs: {
      eyebrow: 'الأسئلة الشائعة',
      headline: 'ما يسأل عنه أولياء الأمور أولاً',
      items: [
        {
          question: 'هل البرنامج إلزامي؟',
          answer:
            'لا. thriveCampus اختياري بموافقة ولي الأمر. لا تستطيع المدرسة ولا GOQii إلزام أي طالب بالمشاركة.',
        },
        {
          question: 'كم تبلغ التكلفة؟',
          answer:
            '150 ريالاً سعودياً لكل طالب مُسجّل عن كل عام دراسي (غير شامل ضريبة القيمة المضافة). لا رسوم إضافية. التطبيق، والنقاط والشارات والمكافآت، وتسجيل المزاج، وبوابة ولي الأمر — كلها مشمولة.',
        },
        {
          question: 'هل ركيزة العقل علاج نفسي؟',
          answer:
            'لا. تسجيل المزاج والتقنيات المستوحاة من العلاج المعرفي السلوكي أدوات عافية يومية، وليست علاجاً أو تشخيصاً. وإذا ظهر ما يستدعي الاهتمام، يُحال إلى المرشد الطلابي في كورال وفق مسار الحماية المتفق عليه.',
        },
        {
          question: 'أين تُحفَظ بيانات طفلي؟',
          answer:
            'تُستضاف جميع البيانات الشخصية داخل المملكة العربية السعودية بامتثال كامل لنظام حماية البيانات الشخصية (PDPL).',
        },
        {
          question: 'هل يمكنني إلغاء التسجيل لاحقاً؟',
          answer:
            'نعم — في أي وقت. الموافقة قابلة للإلغاء بالكامل، ويُعالَج استرداد تناسبي وفق سياسة الاسترداد المنشورة.',
        },
        {
          question: 'كم يضيف هذا من وقت الشاشة؟',
          answer:
            'نحو 5–10 دقائق يومياً. يستبدل التمرير العشوائي بلحظات قصيرة ومُجزية تبني عادات صحية.',
        },
        {
          question: 'من هي GOQii؟',
          answer:
            'GOQii شركة عالمية للرعاية الصحية الوقائية والعافية، تعمل في المملكة باسم شركة GOQii للصحة العربية (سجل تجاري 7055540277)، مرخّصة من وزارة التجارة ومُصمَّمة للمدارس السعودية (عربي أولاً).',
        },
      ],
    },
    enrolment: {
      progressLabels: ['بيانات الطفل', 'موافقة ولي الأمر', 'الدفع'],
      confirmationProgressLabel: 'أهلاً بك في thriveCampus!',
      step1: {
        title: 'من سنسجّل في البرنامج؟',
        subtitle: 'ابدأ بتعريفنا بنفسك، ثم أضِف كل طفل ترغب بتسجيله.',
        parentHeading: 'بياناتك (ولي الأمر / الوصي)',
        fullName: 'الاسم الكامل',
        relationship: 'صلة القرابة بالطفل',
        relationPlaceholder: '—',
        relations: {
          father: 'الأب',
          mother: 'الأم',
          guardian: 'الوصي القانوني',
        },
        mobile: 'الجوال (رقم سعودي)',
        mobilePlaceholder: '05XXXXXXXX',
        mobileHint: 'نستخدمه لتأكيد واتساب والدعم الفني.',
        email: 'البريد الإلكتروني',
        childrenHeading: 'أطفالك',
        childLabel: 'الطفل',
        removeChild: '× إزالة',
        childName: 'اسم الطفل الكامل',
        section: 'القسم',
        sectionPlaceholder: '—',
        sectionOptions: {
          boys: 'قسم البنين',
          girls: 'قسم البنات',
        },
        grade: 'الصف',
        gradePlaceholder: '—',
        grades: [
          { value: '5', label: 'الصف 5' },
          { value: '6', label: 'الصف 6' },
          { value: '7', label: 'الصف 7' },
          { value: '8', label: 'الصف 8' },
          { value: '9', label: 'الصف 9' },
          { value: '10', label: 'الصف 10' },
          { value: '11', label: 'الصف 11' },
          { value: '12', label: 'الصف 12' },
        ],
        dob: 'تاريخ الميلاد',
        addChild: '+ إضافة طفل آخر',
        cancelCta: 'إلغاء',
        continueCta: '← متابعة',
        errors: {
          parentName: 'يرجى إدخال الاسم الكامل.',
          relationship: 'يرجى اختيار صلة القرابة بالطفل.',
          mobile: 'يرجى إدخال رقم جوال سعودي صحيح (05XXXXXXXX).',
          email: 'يرجى إدخال بريد إلكتروني صحيح.',
          childIncomplete: 'يرجى إكمال بيانات كل طفل.',
        },
      },
      step2: {
        title: 'موافقة ولي الأمر',
        subtitle: 'يرجى قراءة إقرار الموافقة بعناية. يمكنك إلغاء الموافقة في أي وقت.',
        consentTitle: 'الموافقة على تسجيل طفلك في GOQii thriveCampus',
        consentIntro:
          'بصفتي ولي الأمر أو الوصي القانوني على الطفل/الأطفال المذكورين أعلاه، أوافق طوعاً على تسجيلهم في برنامج thriveCampus الذي تقدّمه مدرسة كورال العالمية بالشراكة مع شركة GOQii للصحة العربية (سجل تجاري 7055540277). أقرّ بأنني فهمت ووافقت على ما يلي:',
        consentBullets: [
          {
            lead: 'المشاركة الطوعية.',
            body: 'هذا البرنامج اختياري بموافقة ولي الأمر. لا يحق للمدرسة ولا لـ GOQii إلزام طفلي بالمشاركة.',
          },
          {
            lead: 'معالجة البيانات.',
            body: 'ستُعالَج بيانات طفلي الشخصية بامتثال كامل لنظام حماية البيانات الشخصية السعودي (PDPL) وتُستضاف داخل المملكة.',
          },
          {
            lead: 'ما تراه المدرسة.',
            body: 'ترى قيادة كورال اتجاهات المشاركة والعافية على مستوى الفوج — لا بيانات طفلي الفردية دون الموافقة المناسبة.',
          },
          {
            lead: 'بيانات الصحة النفسية.',
            body: 'الوصول إلى بيانات فحص الصحة النفسية متدرّج حسب العمر. وفي المراحل العليا تُشترط موافقة الطالب للوصول إلى بعض العروض.',
          },
          {
            lead: 'لا مشاركة مع أطراف ثالثة.',
            body: 'لا تُشارَك البيانات الشخصية أبداً مع أطراف ثالثة لأغراض إعلانية أو تسويقية أو إعادة بيع.',
          },
          {
            lead: 'الإلغاء.',
            body: 'يمكنني إلغاء الموافقة في أي وقت عبر التطبيق أو البريد الإلكتروني أو بالتواصل مع المدرسة. يُعالَج استرداد تناسبي وفق سياسة الاسترداد المنشورة.',
          },
          {
            lead: 'الحماية.',
            body: 'يتم تصعيد أي قلق إكلينيكي يُكتشف من خلال البرنامج إلى مرشد المدرسة في كورال وفق المسار الإكلينيكي المتّفق عليه.',
          },
          {
            lead: 'السعر.',
            body: 'رسوم البرنامج 150 ريالاً سعودياً لكل طالب مسجّل عن كل عام دراسي، غير شاملة ضريبة القيمة المضافة.',
          },
        ],
        showOtherLangLabel: 'View English consent text',
        hideOtherLangLabel: 'Hide English consent text',
        mainCheckboxLead: 'قرأتُ ووافقتُ',
        mainCheckboxBody:
          ' على إقرار الموافقة أعلاه، وأؤكد أنني ولي الأمر أو الوصي القانوني على الطفل/الأطفال الذين سيتم تسجيلهم.',
        commsCheckboxLabel:
          'أوافق على استلام مراسلات متعلقة بالبرنامج من كورال و GOQii عبر البريد الإلكتروني وواتساب.',
        consentError: 'يرجى تحديد مربع الموافقة للمتابعة.',
        backCta: 'رجوع →',
        continueCta: '← المتابعة إلى الدفع',
      },
      step3: {
        title: 'الدفع',
        subtitle: 'اختر طريقة الدفع. يُفعَّل حساب طفلك فور تأكيد الدفع.',
        orderSummaryTitle: 'ملخص الطلب',
        childRowPrefix: 'الطفل',
        subtotalLabel: 'المجموع الفرعي',
        vatLabel: 'ضريبة القيمة المضافة (15%)',
        totalLabel: 'المجموع',
        vatNote: 'الفاتورة الضريبية تُرسَل فوراً بعد الدفع',
        paymentMethodHeading: 'طريقة الدفع',
        methods: [
          { id: 'mada', logoLabel: 'mada', name: 'بطاقة مدى' },
          { id: 'apple', logoLabel: 'Pay', name: 'Apple Pay' },
          { id: 'card', logoLabel: 'VISA', name: 'بطاقة ائتمان / خصم' },
          { id: 'school', logoLabel: '🏫', name: 'الدفع عبر مالية المدرسة' },
        ],
        prototypeGatewayNoteTitle: 'محاكاة الدفع في النموذج التجريبي',
        prototypeGatewayNoteBody:
          'لا يتصل هذا النموذج التجريبي ببوابة دفع حية، ولا يقوم بجمع أو حفظ أرقام البطاقات البنكية. اختيار وسيلة الدفع يحاكي خطوة التأكيد فقط.',
        cardNumberLabel: 'رقم البطاقة',
        expiryLabel: 'انتهاء (شهر/سنة)',
        cvvLabel: 'CVV',
        nameOnCardLabel: 'الاسم على البطاقة',
        schoolNoticeLead: 'الدفع عبر مالية المدرسة',
        schoolNoticeBody:
          '— لديك 7 أيام عمل من اليوم لسداد الرسوم في مكتب مالية المدرسة. يُحجز حساب طفلك ويُفعَّل بمجرد تأكيد كورال للدفع.',
        securityNote:
          '🔒 مُؤمَّن عبر بوابة متوافقة مع PCI-DSS السعودي · فاتورة ضريبية متوافقة مع هيئة الزكاة والضريبة تُرسَل فوراً',
        backCta: 'رجوع →',
        payNowCta: 'ادفع الآن',
        applePayCta: 'Apple Pay',
        confirmReserveCta: 'تأكيد والحجز',
      },
      confirm: {
        title: 'أهلاً بك في thriveCampus!',
        subtitle:
          'تم تأكيد تسجيلك. أُرسلت الفاتورة إلى بريدك الإلكتروني ورسالة الترحيب إلى واتساب.',
        prototypeNote:
          'تأكيد تجريبي — لم تتم معالجة أي عملية دفع مالية حقيقية عبر بوابة دفع حية.',
        nextStepsTitle: 'ماذا يحدث الآن',
        nextSteps: [
          'ستصلك فاتورة ضريبية (متوافقة مع هيئة الزكاة والضريبة) عبر البريد خلال دقائق.',
          'في يوم إطلاق البرنامج، سيثبّت طفلك التطبيق داخل الفصل — لا حاجة لأي إعداد في المنزل.',
          'تصلك أول لقطة أسبوعية لولي الأمر في نهاية أسبوع الإطلاق.',
          'أي سؤال؟ تواصل مع الدعم الفني ثنائي اللغة على +966 500 308 102 أو عبر واتساب.',
        ],
        restartCta: 'تسجيل طفل آخر',
        backHomeCta: '→ العودة للرئيسية',
      },
    },
    footer: {
      initiativeLine:
        'مبادرة من مدرسة كورال العالمية · مدعومة بـ GOQii thriveCampus',
      companyLine:
        'شركة GOQii للصحة العربية · سجل تجاري 7055540277 · مرخّصة من وزارة التجارة بالمملكة العربية السعودية',
      links: [
        { key: 'about', label: 'عن البرنامج' },
        { key: 'privacy', label: 'سياسة الخصوصية' },
        { key: 'terms', label: 'الشروط والأحكام' },
        { key: 'refund', label: 'سياسة الاسترداد' },
        { key: 'help', label: 'الدعم الفني' },
      ],
      policies: {
        about: {
          title: 'عن البرنامج',
          paragraphs: [
            'كيف يعمل thriveCampus في كورال — من اللحظة التي يفتح فيها طفلك التطبيق إلى اللقطة الأسبوعية التي تصلك كولي أمر.',
          ],
        },
        privacy: {
          title: 'سياسة الخصوصية',
          paragraphs: [
            'جميع البيانات مُستضافة داخل المملكة العربية السعودية بامتثال كامل لنظام حماية البيانات (PDPL).',
            'لا مشاركة مع أي طرف ثالث لأغراض إعلانية أو تسويقية أو إعادة بيع. أبداً.',
          ],
        },
        terms: {
          title: 'الشروط والأحكام',
          paragraphs: [
            'هذا البرنامج اختياري بموافقة ولي الأمر. لا يحق للمدرسة ولا لـ GOQii إلزام طفلي بالمشاركة.',
            'رسوم البرنامج 150 ريالاً سعودياً لكل طالب مسجّل عن كل عام دراسي، غير شاملة ضريبة القيمة المضافة.',
          ],
        },
        refund: {
          title: 'سياسة الاسترداد',
          paragraphs: [
            'يمكنك إلغاء الموافقة في أي وقت، ويُعالَج استرداد تناسبي وفق سياسة الاسترداد المنشورة.',
          ],
        },
        help: {
          title: 'الدعم الفني',
          paragraphs: [
            'أي سؤال؟ تواصل مع الدعم الفني ثنائي اللغة على +966 500 308 102 أو عبر واتساب.',
          ],
        },
      },
    },
  },
};
