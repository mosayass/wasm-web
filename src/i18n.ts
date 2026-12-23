export type Language = 'en' | 'ar';

export const LANGUAGE_STORAGE_KEY = 'wasm-technologies-lang';

export interface NavCopy {
  ariaLabel: string;
  alqalam: string;
  support: string;
  toggleLabel: string;
  toggleAriaLabel: string;
}

export interface HomeCopy {
  documentTitle: string;
  brand: string;
  nav: NavCopy;
  hero: {
    headline: string;
    intro: string;
    cta: string;
  };
  product: {
    sectionLabel: string;
    status: string;
    titlePrimary: string;
    titleSecondary: string;
    titleSecondaryLang: Language;
    description: string;
    cta: string;
  };
  footer: {
    brand: string;
    email: string;
    copyright: (year: number) => string;
  };
}

export interface AlqalamCopy {
  documentTitle: string;
  brand: string;
  nav: NavCopy;
  hero: {
    status: string;
    titlePrimary: string;
    titleSecondary: string;
    titleSecondaryLang: Language;
    lead: string;
    summary: string;
  };
  highlights: {
    sectionLabel: string;
    items: ReadonlyArray<{
      title: string;
      description: string;
    }>;
  };
  download: {
    sectionLabel: string;
    title: string;
    note: string;
    googlePlay: string;
    appStore: string;
    comingSoon: string;
  };
  legal: {
    sectionLabel: string;
    title: string;
    note: string;
    links: ReadonlyArray<{
      href: string;
      label: string;
      description: string;
    }>;
  };
  footer: {
    brand: string;
    developerLabel: string;
    developerName: string;
    email: string;
    copyright: (year: number) => string;
  };
}

export const NAV_COPY: Record<Language, NavCopy> = {
  en: {
    ariaLabel: 'Primary',
    alqalam: 'Alqalam',
    support: 'Support',
    toggleLabel: 'العربية',
    toggleAriaLabel: 'Switch language to Arabic',
  },
  ar: {
    ariaLabel: 'التنقل الرئيسي',
    alqalam: 'القلم',
    support: 'الدعم',
    toggleLabel: 'EN',
    toggleAriaLabel: 'Switch language to English',
  },
};

export const COPY: Record<Language, HomeCopy> = {
  en: {
    documentTitle: 'Wasm Technologies',
    brand: 'Wasm Technologies',
    nav: NAV_COPY.en,
    hero: {
      headline: 'Quiet software for focused study and applied AI.',
      intro:
        'Wasm Technologies is an independent software studio crafting calm, purposeful tools that respect attention and privacy. We pair thoughtful typography and restrained interfaces with on-device intelligence.',
      cta: 'Explore Alqalam',
    },
    product: {
      sectionLabel: 'Featured Product',
      status: 'Coming Soon',
      titlePrimary: 'Alqalam',
      titleSecondary: 'القلم',
      titleSecondaryLang: 'ar',
      description:
        'A serene companion for Quran memorization, built around natural writing and reflection. Alqalam uses on-device Arabic handwriting recognition to help you review verses directly by hand.',
      cta: 'View Alqalam',
    },
    footer: {
      brand: 'Wasm Technologies',
      email: 'support@wasmtechnologies.com',
      copyright: (year: number) => `© ${year} Wasm Technologies`,
    },
  },
  ar: {
    documentTitle: 'وسم للتقنيات — Wasm Technologies',
    brand: 'وسم للتقنيات',
    nav: NAV_COPY.ar,
    hero: {
      headline: 'برمجيات هادئة للدراسة المركّزة والذكاء الاصطناعي التطبيقي.',
      intro:
        'وسم للتقنيات استوديو برمجيات مستقل يبني أدوات هادئة وهادفة تحترم تركيزك وخصوصيتك. نجمع بين التصميم المتقن والواجهات البسيطة والذكاء الاصطناعي على الجهاز.',
      cta: 'تعرّف على القلم',
    },
    product: {
      sectionLabel: 'المنتج الرئيسي',
      status: 'قريبًا',
      titlePrimary: 'القلم',
      titleSecondary: 'Alqalam',
      titleSecondaryLang: 'en',
      description:
        'رفيق هادئ لحفظ القرآن الكريم، بُني حول الكتابة الطبيعية والتدبّر. يعتمد «القلم» على التعرّف على خط اليد العربي على الجهاز لمراجعة الآيات بالكتابة المباشرة.',
      cta: 'صفحة القلم',
    },
    footer: {
      brand: 'وسم للتقنيات',
      email: 'support@wasmtechnologies.com',
      copyright: (year: number) => `© ${year} وسم للتقنيات`,
    },
  },
};

export const ALQALAM_COPY: Record<Language, AlqalamCopy> = {
  en: {
    documentTitle: 'Alqalam القلم — Wasm Technologies',
    brand: 'Wasm Technologies',
    nav: NAV_COPY.en,
    hero: {
      status: 'Coming Soon',
      titlePrimary: 'Alqalam',
      titleSecondary: 'القلم',
      titleSecondaryLang: 'ar',
      lead: 'Quran memorization and writing practice with on-device Arabic handwriting recognition.',
      summary:
        'Designed for iOS and Android tablets and phones. Practice writing verses directly by hand, work offline without interruption, and study in an environment with zero ads and zero third-party trackers.',
    },
    highlights: {
      sectionLabel: 'Highlights',
      items: [
        {
          title: 'On-device Arabic handwriting recognition',
          description:
            'Write with a stylus or finger while recognition runs locally on your device for immediate, private feedback.',
        },
        {
          title: 'Offline-capable practice',
          description:
            'Memorization sessions and writing review work without an internet connection, syncing your progress when you sign in.',
        },
        {
          title: 'Zero ads and no third-party trackers',
          description:
            'No advertising networks, behavioral analytics SDKs, or third-party crash trackers. Optional handwriting samples for model improvement are strictly opt-in and off by default.',
        },
        {
          title: 'Focused Mushaf-inspired surface',
          description:
            'A warm parchment palette and restrained layout keep attention on the verses and your own handwriting.',
        },
      ],
    },
    download: {
      sectionLabel: 'Download',
      title: 'Mobile releases in preparation',
      note: 'Alqalam will be published on Google Play and the Apple App Store under developer Ihab A. A. Abuwardah.',
      googlePlay: 'Google Play',
      appStore: 'App Store',
      comingSoon: 'Coming Soon',
    },
    legal: {
      sectionLabel: 'Legal & Support',
      title: 'Policies, account control, and help',
      note: 'Every store and legal page is published in both English and Arabic.',
      links: [
        {
          href: '/alqalam/privacy',
          label: 'Privacy Policy',
          description: 'How account, progress, and opt-in handwriting data are handled.',
        },
        {
          href: '/alqalam/terms',
          label: 'Terms of Use',
          description: 'Eligibility, permitted personal use, and educational disclaimer.',
        },
        {
          href: '/alqalam/delete-account',
          label: 'Account & Data Deletion',
          description: 'Delete your account in-app or submit an online deletion request.',
        },
        {
          href: '/alqalam/support',
          label: 'Support & FAQ',
          description: 'Contact support and read answers on verification, consent, and deletion.',
        },
      ],
    },
    footer: {
      brand: 'Wasm Technologies',
      developerLabel: 'Developer',
      developerName: 'Ihab A. A. Abuwardah',
      email: 'support@wasmtechnologies.com',
      copyright: (year: number) => `© ${year} Wasm Technologies`,
    },
  },
  ar: {
    documentTitle: 'القلم Alqalam — وسم للتقنيات',
    brand: 'وسم للتقنيات',
    nav: NAV_COPY.ar,
    hero: {
      status: 'قريباً',
      titlePrimary: 'القلم',
      titleSecondary: 'Alqalam',
      titleSecondaryLang: 'en',
      lead: 'حفظ القرآن الكريم والتدرّب على كتابته عبر التعرّف على خط اليد العربي على الجهاز.',
      summary:
        'مصمّم لهواتف وأجهزة \u2066iOS\u2069 و\u2066Android\u2069 اللوحية. تدرّب على كتابة الآيات بيدك مباشرة، واعمل دون الحاجة إلى اتصال دائم بالإنترنت، في بيئة خالية تماماً من الإعلانات وأدوات التتبع الخارجية.',
    },
    highlights: {
      sectionLabel: 'المزايا',
      items: [
        {
          title: 'تعرّف على خط اليد العربي على الجهاز',
          description:
            'اكتب بالقلم الرقمي أو باللمس، بينما يعمل التعرّف على الخط محلياً على جهازك لاستجابة فورية تحفظ خصوصيتك.',
        },
        {
          title: 'تدريب يعمل دون اتصال بالإنترنت',
          description:
            'تعمل جلسات الحفظ والمراجعة بالكتابة دون إنترنت، مع مزامنة تقدمك تلقائياً عند تسجيل الدخول.',
        },
        {
          title: 'دون إعلانات ودون أدوات تتبع خارجية',
          description:
            'لا شبكات إعلانية ولا أدوات تحليلات سلوكية ولا متتبّعات أعطال خارجية. ومشاركة عينات الكتابة لتحسين النموذج اختيارية تماماً ومتوقفة افتراضياً.',
        },
        {
          title: 'مساحة هادئة مستلهمة من ورق المصحف',
          description:
            'ألوان هادئة وتخطيط بسيط يبقيان تركيزك منصباً على الآيات وكتابتك.',
        },
      ],
    },
    download: {
      sectionLabel: 'التحميل',
      title: 'إصدارات الهواتف والأجهزة اللوحية قيد التجهيز',
      note: 'سيُنشر تطبيق القلم على متجري \u2066Google Play\u2069 و\u2066App Store\u2069 باسم المطوّر \u2066Ihab A. A. Abuwardah\u2069.',
      googlePlay: 'Google Play',
      appStore: 'App Store',
      comingSoon: 'قريباً',
    },
    legal: {
      sectionLabel: 'القانونية والدعم',
      title: 'السياسات والتحكم بالحساب والمساعدة',
      note: 'جميع صفحات المتجر والسياسات متاحة باللغتين العربية والإنجليزية.',
      links: [
        {
          href: '/alqalam/privacy',
          label: 'سياسة الخصوصية',
          description: 'تفاصيل جمع بيانات الحساب والتقدم وعينات الكتابة الاختيارية وحذفها.',
        },
        {
          href: '/alqalam/terms',
          label: 'شروط الاستخدام',
          description: 'شروط الأهلية والاستخدام الشخصي وإخلاء المسؤولية التعليمية.',
        },
        {
          href: '/alqalam/delete-account',
          label: 'حذف الحساب والبيانات',
          description: 'طريقة حذف حسابك من داخل التطبيق أو إرسال طلب حذف عبر الويب.',
        },
        {
          href: '/alqalam/support',
          label: 'الدعم والأسئلة الشائعة',
          description: 'التواصل مع الدعم وإجابات حول تأكيد البريد والموافقة وحذف الحساب.',
        },
      ],
    },
    footer: {
      brand: 'وسم للتقنيات',
      developerLabel: 'المطوّر',
      developerName: 'Ihab A. A. Abuwardah',
      email: 'support@wasmtechnologies.com',
      copyright: (year: number) => `© ${year} وسم للتقنيات`,
    },
  },
};

export function getInitialLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return 'en';
}
