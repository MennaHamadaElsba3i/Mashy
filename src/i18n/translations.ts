import type { Language } from '../types';

export interface TranslationSchema {
  meta: {
    siteTitle: string;
    siteDescription: string;
  };
  brand: {
    wordmark: string;
    arabicSubtitle: string;
    locationTag: string;
    bio: string;
    copyright: string;
  };
  nav: {
    home: string;
    properties: string;
    buildings: string;
    about: string;
    blog: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    backToTop: string;
  };
  hero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subheadline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    captionTitle: string;
    captionLocation: string;
    searchPlaceholder: string;
    searchButton: string;
  };
  stats: {
    stat1Number: string;
    stat1Label: string;
    stat1Desc: string;
    stat2Number: string;
    stat2Label: string;
    stat2Desc: string;
    stat3Number: string;
    stat3Label: string;
    stat3Desc: string;
    detailCaption: string;
  };
  featuredProperties: {
    eyebrow: string;
    title: string;
    intro: string;
    viewAll: string;
    viewDetails: string;
    sar: string;
    monthlySuffix: string;
    verifiedBadge: string;
    roomsLabel: string;
    loungesLabel: string;
    bathsLabel: string;
  };
  featuredByLocation: {
    eyebrow: string;
    title: string;
    intro: string;
    exploreArea: string;
    propertiesCountLabel: string;
    viewAllAreas: string;
  };
  buildingsSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    description: string;
    cta: string;
    exploreBuilding: string;
  };
  aboutSection: {
    eyebrow: string;
    cityLabel: string;
    headline: string;
    paragraph1: string;
    paragraph2: string;
    learnMore: string;
    readLess: string;
    fullPageCta: string;
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  whyChooseUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  journalSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    readMore: string;
    close: string;
    readFullArticle: string;
    viewAllArticles: string;
    trendingBadge: string;
  };
  testimonialsSection: {
    eyebrow: string;
    title: string;
  };
  contactSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    description: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submittingButton: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
    errors: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageRequired: string;
      messageTooShort: string;
    };
  };
  footer: {
    navigateHeading: string;
    infoHeading: string;
    contactHeading: string;
    story: string;
    team: string;
    privacy: string;
    terms: string;
    sitemap: string;
    cityLine: string;
  };
  propertiesPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    neighborhoodTitlePrefix: string;
    buildingTitlePrefix: string;
    showAllNeighborhoods: string;
    searchPlaceholder: string;
    filterAll: string;
    filterClassificationLabel: string;
    filterAvailabilityLabel: string;
    filterLocationLabel: string;
    filterBuildingLabel: string;
    filterPriceLabel: string;
    resetFilters: string;
    resultsCount: string;
    emptyTitle: string;
    emptyDescription: string;
    classifications: {
      all: string;
      studio: string;
      'one-bedroom': string;
      'two-bedroom': string;
    };
    availabilities: {
      all: string;
      available: string;
      occupied: string;
    };
    priceRanges: {
      all: string;
      upTo3500: string;
      from3500To5000: string;
      above5000: string;
    };
  };
  propertyDetails: {
    backToProperties: string;
    rooms: string;
    lounges: string;
    bathrooms: string;
    area: string;
    sqm: string;
    floor: string;
    building: string;
    pricingTitle: string;
    monthlyRate: string;
    semiAnnualRate: string;
    annualRate: string;
    overviewTitle: string;
    highlightsTitle: string;
    amenitiesTitle: string;
    inquiryTitle: string;
    inquirySubtitle: string;
    inquiryDefaultMessage: string;
    relatedTitle: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  buildingsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    totalUnits: string;
    unitMix: string;
    landmarksTitle: string;
    servicesTitle: string;
    specsTitle: string;
    backToBuildings: string;
    viewBuildingUnits: string;
    inquireBuilding: string;
    inquireDefaultMessage: string;
    unitsInBuildingTitle: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyEyebrow: string;
    storyTitle: string;
    storyBody1: string;
    storyBody2: string;
    visionTitle: string;
    visionBody: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
  };
  storyPage: {
    eyebrow: string;
    title: string;
    body1: string;
    body2: string;
    ctaButton: string;
  };
  teamPage: {
    eyebrow: string;
    title: string;
    visionHeading: string;
    visionBody: string;
    pillarsHeading: string;
    ctaButton: string;
  };
  blogPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categories: {
      rentals: string;
      market: string;
      apartments: string;
      guides: string;
    };
    emptyTitle: string;
    emptyDescription: string;
    resetSearch: string;
    backToBlog: string;
    keyTakeaways: string;
    relatedTitle: string;
    writtenBy: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officeTitle: string;
    officeDesc: string;
    neighborhoodsCovered: string;
  };
  sitemapPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    mainPagesStat: string;
    infoPagesStat: string;
    unitsStat: string;
    mainNavHeading: string;
    infoLinksHeading: string;
    neighborhoodsHeading: string;
    buildingsHeading: string;
    propertiesHeading: string;
  };
  legalPage: {
    eyebrow: string;
    privacyTitle: string;
    termsTitle: string;
    privacySections: { heading: string; body: string }[];
    termsSections: { heading: string; body: string }[];
  };
}

export const translations: Record<Language, TranslationSchema> = {
  ar: {
    meta: {
      siteTitle: 'ماشي | منصة الشقق المفروشة للإيجار في الرياض - MASHY',
      siteDescription:
        'شركة ماشي للتسويق العقاري — شركة سعودية متخصصة في تشغيل وإدارة الشقق المفروشة وتأجير الوحدات السكنية في الرياض.',
    },
    brand: {
      wordmark: 'MASHY',
      arabicSubtitle: 'ماشي للتسويق العقاري',
      locationTag: 'الرياض — المملكة العربية السعودية',
      bio: 'ارتقِ بأسلوب حياتك مع مجموعتنا الحصرية من الشقق المفروشة والوحدات السكنية المدارة في الرياض.',
      copyright: '© 2026 ماشي للتسويق العقاري. جميع الحقوق محفوظة',
    },
    nav: {
      home: 'الرئيسية',
      properties: 'العقارات',
      buildings: 'المجمعات السكنية',
      about: 'لماذا تختارنا',
      blog: 'المدونة',
      contact: 'تواصل معنا',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      backToTop: 'العودة للأعلى',
    },
    hero: {
      eyebrowLeft: 'تجربة عقارية فاخرة',
      eyebrowRight: 'الرياض، السعودية',
      headlinePrefix: 'نسوّق، نطوّر، ونوفّر تجربة سكن ',
      headlineAccent: 'متكاملة',
      headlineSuffix: '.',
      subheadline: 'استمتع بأرقى تجارب السكن في شقق تجمع بين الأصالة والحداثة.',
      description:
        'منصة الشقق المفروشة للإيجار في الرياض — وحدات مجهزة بمواقع مميزة، مع اهتمام عالٍ بالنظافة والراحة وسهولة الحجز.',
      primaryCta: 'استكشف العقارات',
      secondaryCta: 'ابدأ رحلتك معنا',
      captionTitle: 'العليا 1 — شقة 615',
      captionLocation: 'وسط الرياض · متاحة',
      searchPlaceholder: 'اختر الحي أو ابحث عن شقة...',
      searchButton: 'بحث',
    },
    stats: {
      stat1Number: '111+',
      stat1Label: 'منزل متاح',
      stat1Desc: 'وحدة سكنية مفروشة متاحة',
      stat2Number: '1940+',
      stat2Label: 'صفقة ناجحة',
      stat2Desc: 'عقد إيجار وخدمة موثقة',
      stat3Number: '11+',
      stat3Label: 'وحدة عقارية',
      stat3Desc: 'مجمعات وعمارات في الرياض',
      detailCaption: 'إنجازاتنا — منصتنا في أرقام',
    },
    featuredProperties: {
      eyebrow: 'حصرية · عقاراتنا المميزة',
      title: 'عقاراتنا المميزة',
      intro:
        'مختارات من الشقق المفروشة والاستديوهات في أرقى أحياء الرياض، جاهزة للسكن الفوري بعقود موثقة.',
      viewAll: 'عرض جميع العقارات',
      viewDetails: 'التفاصيل',
      sar: 'ر.س',
      monthlySuffix: '/ شهرياً',
      verifiedBadge: 'موثق — إيجار',
      roomsLabel: 'غرف',
      loungesLabel: 'صالة',
      bathsLabel: 'حمام',
    },
    featuredByLocation: {
      eyebrow: 'عقاراتنا المميزة حسب الموقع',
      title: 'تصنيفات العقارات حسب الحي',
      intro:
        'استعرض عقارات ماشي المعتمدة في سبعة من أبرز أحياء الرياض — اختر الحي لعرض الشقق المتاحة فيه فقط.',
      exploreArea: 'عرض عقارات الحي',
      propertiesCountLabel: 'عقار في هذا الحي',
      viewAllAreas: 'استعرض كل العقارات',
    },
    buildingsSection: {
      eyebrow: 'المجمعات والعمارات',
      headlinePrefix: 'مجمعاتنا ',
      headlineAccent: 'السكنية',
      headlineSuffix: ' في الرياض.',
      description:
        '11 عمارة سكنية تديرها ماشي بالكامل في العليا والعقيق والمونسية والعارض والنرجس والملز والعريجاء، بالقرب من محطات المترو والخدمات.',
      cta: 'استكشف جميع العمارات',
      exploreBuilding: 'استكشف المشروع',
    },
    aboutSection: {
      eyebrow: 'عن شركة ماشي',
      cityLabel: 'الرياض',
      headline: 'شركة ماشي للتسويق العقاري',
      paragraph1:
        'شركة ماشي شركة سعودية متخصصة في تشغيل وإدارة الشقق المفروشة وتأجير الوحدات السكنية بأسلوب عصري يلبي احتياجات الأفراد والعائلات. نحرص على تقديم وحدات سكنية مجهزة بمواقع مميزة، مع اهتمام عالٍ بالنظافة والراحة وسهولة الحجز وخدمة العملاء، لنوفّر تجربة سكن عملية ومريحة تجمع بين الجودة والسعر المناسب.',
      paragraph2:
        'أن نكون العلامة الرائدة في تسويق وإدارة الشقق المفروشة بالمملكة، عبر تقديم حلول تسويقية مبتكرة وتجربة سكن مميزة ترفع مستوى الثقة والراحة للعملاء.',
      learnMore: 'اعرف المزيد عن ماشي +',
      readLess: 'اقرأ أقل —',
      fullPageCta: 'قصتنا ورؤيتنا',
      pillars: [
        {
          number: '01',
          title: 'استشارات عقارية مخصصة',
          description: 'نصمم مسارات استثمارية وسكنية تناسب تطلعاتك بدقة.',
        },
        {
          number: '02',
          title: 'وصول حصري للعقارات غير المدرجة',
          description: 'فرص فريدة خارج الأسواق التقليدية لعملائنا النخبة.',
        },
        {
          number: '03',
          title: 'إدارة أملاك متكاملة وشفافة',
          description: 'راحة بال مطلقة وخدمة عالية الجودة على مدار الساعة.',
        },
      ],
    },
    whyChooseUs: {
      eyebrow: 'لماذا تختارنا',
      title: 'مميزات خدماتنا الاستثنائية',
      subtitle:
        'نحرص في منصتنا على تقديم أفضل مستويات الخدمة لضمان تجربة سكنية واستثمارية فريدة وموثوقة تفوق توقعاتكم.',
      items: [
        {
          number: '01',
          title: 'إرشادات الخبراء',
          description: 'استفد من خبرة فريقنا المتمرس لتجربة سكن واستئجار سلسة ومثالية.',
        },
        {
          number: '02',
          title: 'خدمة مخصصة',
          description: 'تتكيف خدماتنا مع احتياجاتك الفريدة، مما يجعل رحلتك خالية من التوتر ومريحة.',
        },
        {
          number: '03',
          title: 'عملية شفافة',
          description: 'ابقَ على اطلاع دائم بنهجنا الواضح والصادق في اختيار وإدارة عقارك.',
        },
        {
          number: '04',
          title: 'دعم استثنائي',
          description: 'نوفر لكم راحة البال التامة من خلال خدمة عملاء ودعم فني مستجيب على مدار الساعة.',
        },
      ],
    },
    journalSection: {
      eyebrow: 'أحدث الأفكار والرؤى العقارية',
      title: 'الأكثر رواجًا من مدونتنا',
      subtitle: 'محتوى عقاري عملي، مقارنات وحدات الرياض، وتحديثات السوق من فريق ماشي.',
      readMore: 'اقرأ المقال',
      close: 'إغلاق',
      readFullArticle: 'قراءة المقال كاملاً',
      viewAllArticles: 'عرض كل المقالات',
      trendingBadge: 'رائج',
    },
    testimonialsSection: {
      eyebrow: 'شهادات',
      title: 'آراء عملائنا المميزين',
    },
    contactSection: {
      eyebrow: 'تواصل حصري',
      headlinePrefix: 'لنبني مستقبلك الاستثنائي ',
      headlineAccent: 'معاً',
      headlineSuffix: '.',
      description:
        'دعنا نساعدك في اتخاذ الخطوة التالية نحو سكنك المثالي. تواصل معنا اليوم لترتيب معاينة أو استشارة مجانية.',
      phoneLabel: 'الهاتف / للمعاينة',
      phoneValue: '+966 55 545 8305',
      emailLabel: 'البريد الإلكتروني',
      emailValue: 'kkaseem@hotmail.com',
      addressLabel: 'العنوان',
      addressValue: 'الرياض، المملكة العربية السعودية',
      hoursLabel: 'حالة الاستجابة',
      hoursValue: 'متاح يومياً — في حال عدم رد المشرف أو الحارس يُرجى الاتصال مباشرة',
    },
    form: {
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'الاسم الكامل',
      emailLabel: 'البريد الإلكتروني *',
      emailPlaceholder: 'name@example.com',
      phoneLabel: 'رقم الجوال (اختياري)',
      phonePlaceholder: '+966 5X XXX XXXX',
      subjectLabel: 'نوع الاستفسار',
      subjectPlaceholder: 'استئجار شقة / معاينة / إدارة أملاك',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اذكر الحي أو رقم الشقة المطلوبة...',
      submitButton: 'اطلب استشارة مجانية',
      submittingButton: 'جارٍ الإرسال...',
      successTitle: 'تم استلام طلبك بنجاح',
      successMessage:
        'شكراً لتواصلك مع شركة ماشي للتسويق العقاري. سيتواصل معك أحد مستشارينا في أقرب وقت.',
      sendAnother: 'إرسال رسالة أخرى',
      errors: {
        nameRequired: 'يرجى إدخال الاسم الكامل.',
        emailRequired: 'يرجى إدخال البريد الإلكتروني.',
        emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
        messageRequired: 'يرجى كتابة رسالتك.',
        messageTooShort: 'يرجى كتابة تفاصيل أكثر (10 أحرف على الأقل).',
      },
    },
    footer: {
      navigateHeading: 'عن الشركة',
      infoHeading: 'الدعم والمعلومات',
      contactHeading: 'تواصل معنا',
      story: 'قصتنا',
      team: 'فريقنا',
      privacy: 'سياسة الخصوصية',
      terms: 'شروط الخدمة',
      sitemap: 'خريطة الموقع',
      cityLine: 'الرياض، المملكة العربية السعودية',
    },
    propertiesPage: {
      eyebrow: 'البحث الذكي',
      title: 'استكشف مجموعتنا الفاخرة',
      subtitle: 'ابحث عبر أفضل العمارات والشقق المفروشة في الرياض لتجد المسكن الذي يلبي احتياجاتك.',
      neighborhoodTitlePrefix: 'العقارات في حي',
      buildingTitlePrefix: 'الشقق المتاحة في',
      showAllNeighborhoods: 'العودة لجميع العقارات',
      searchPlaceholder: 'ابحث برقم الشقة أو العمارة أو الحي...',
      filterAll: 'كل المناطق',
      filterClassificationLabel: 'تصنيف الشقة',
      filterAvailabilityLabel: 'حالة الشقة',
      filterLocationLabel: 'الحي',
      filterBuildingLabel: 'العمارة',
      filterPriceLabel: 'الإيجار الشهري',
      resetFilters: 'إعادة تعيين الفلاتر',
      resultsCount: 'وحدة سكنية',
      emptyTitle: 'لا توجد وحدات مطابقة لبحثك',
      emptyDescription: 'جرّب تغيير تصنيف الشقة أو حالة التوافر لاستعراض جميع الوحدات.',
      classifications: {
        all: 'كل التصنيفات',
        studio: 'استديو',
        'one-bedroom': 'غرفة وصالة',
        'two-bedroom': 'غرفتين',
      },
      availabilities: {
        all: 'كل الحالات',
        available: 'متاحة (خالية)',
        occupied: 'مشغولة',
      },
      priceRanges: {
        all: 'جميع الأسعار',
        upTo3500: 'حتى 3,500 ر.س / شهري',
        from3500To5000: '3,500 – 5,000 ر.س / شهري',
        above5000: 'أكثر من 5,000 ر.س / شهري',
      },
    },
    propertyDetails: {
      backToProperties: 'العودة إلى العقارات',
      rooms: 'غرف',
      lounges: 'صالة',
      bathrooms: 'حمام',
      area: 'المساحة',
      sqm: 'م²',
      floor: 'الطابق / الموقع',
      building: 'العمارة',
      pricingTitle: 'الأسعار وخيارات الدفع',
      monthlyRate: 'إيجار شهري',
      semiAnnualRate: 'إيجار نصف سنوي',
      annualRate: 'إيجار سنوي',
      overviewTitle: 'الوصف',
      highlightsTitle: 'مميزات الموقع والوحدة',
      amenitiesTitle: 'التجهيزات والخدمات المشمولة',
      inquiryTitle: 'للمعاينة والتواصل',
      inquirySubtitle: 'في حال عدم رد المشرف أو الحارس يُرجى الاتصال على +966 55 545 8305',
      inquiryDefaultMessage: 'مرحباً فريق ماشي، أرغب في معاينة الوحدة:',
      relatedTitle: 'شقق مشابهة في نفس الحي أو الفئة',
      notFoundTitle: 'لم يتم العثور على الوحدة',
      notFoundDesc: 'قد تكون هذه الوحدة غير مدرجة حالياً.',
    },
    buildingsPage: {
      eyebrow: 'المشاريع والعمارات',
      title: 'العمارات والمجمعات السكنية',
      subtitle:
        'استكشف عمارات ماشي الـ 11 في الرياض (العليا، العقيق، المونسية، العارض، النرجس، الملز، العريجاء الغربي) واختر المشروع لعرض شققه.',
      totalUnits: 'إجمالي الوحدات',
      unitMix: 'تنوع الشقق',
      landmarksTitle: 'الموقع والمعالم القريبة',
      servicesTitle: 'المزايا والخدمات المشمولة',
      specsTitle: 'بيانات العمارة',
      backToBuildings: 'العودة لجميع العمارات',
      viewBuildingUnits: 'عرض الوحدات المتاحة في العمارة',
      inquireBuilding: 'استفسر عن التوافر في العمارة',
      inquireDefaultMessage: 'مرحباً فريق ماشي، أود الاستفسار عن الشقق المتاحة في عمارة:',
      unitsInBuildingTitle: 'الشقق المدرجة في هذه العمارة',
    },
    aboutPage: {
      eyebrow: 'لماذا تختارنا',
      title: 'شركة ماشي للتسويق العقاري',
      subtitle: 'شركة سعودية متخصصة في تشغيل وإدارة الشقق المفروشة وتأجير الوحدات السكنية في الرياض.',
      storyEyebrow: 'قصتنا',
      storyTitle: 'تجربة سكن عملية ومريحة تجمع بين الجودة والسعر المناسب',
      storyBody1:
        'شركة ماشي شركة سعودية متخصصة في تشغيل وإدارة الشقق المفروشة وتأجير الوحدات السكنية بأسلوب عصري يلبي احتياجات الأفراد والعائلات.',
      storyBody2:
        'نحرص على تقديم وحدات سكنية مجهزة بمواقع مميزة، مع اهتمام عالٍ بالنظافة والراحة وسهولة الحجز وخدمة العملاء، لنوفّر تجربة سكن عملية ومريحة تجمع بين الجودة والسعر المناسب.',
      visionTitle: 'رؤيتنا',
      visionBody:
        'أن نكون العلامة الرائدة في تسويق وإدارة الشقق المفروشة بالمملكة، عبر تقديم حلول تسويقية مبتكرة وتجربة سكن مميزة ترفع مستوى الثقة والراحة للعملاء، مع بناء حضور قوي يربط بين جودة السكن وسهولة الوصول والخدمة الاحترافية.',
      ctaTitle: 'تبحث عن شقة مفروشة أو ترغب في استشارة عقارية؟',
      ctaDesc: 'تواصل معنا اليوم لترتيب معاينة أو جلسة استشارية مجانية مع فريق ماشي.',
      ctaButton: 'اطلب استشارة مجانية',
    },
    storyPage: {
      eyebrow: 'صفحة تعريفية · قصتنا',
      title: 'قصتنا',
      body1:
        'شركة ماشي شركة سعودية متخصصة في تسويق وإدارة الشقق المفروشة وتأجير الوحدات السكنية بأسلوب عصري يلبي احتياجات الأفراد والعائلات.',
      body2:
        'نحرص على تقديم وحدات سكنية مجهزة بمواقع مميزة، مع اهتمام عالٍ بالنظافة والراحة وسهولة الحجز وخدمة العملاء، لنوفّر تجربة سكن عملية ومريحة تجمع بين الجودة والسعر المناسب.',
      ctaButton: 'تصفح العقارات المتاحة',
    },
    teamPage: {
      eyebrow: 'صفحة تعريفية · فريقنا',
      title: 'فريقنا ورؤيتنا',
      visionHeading: 'رؤيتنا',
      visionBody:
        'أن نكون العلامة الرائدة في تسويق وإدارة الشقق المفروشة بالمملكة، عبر تقديم حلول تسويقية مبتكرة وتجربة سكن مميزة ترفع مستوى الثقة والراحة للعملاء، مع بناء حضور قوي يربط بين جودة السكن وسهولة الوصول والخدمة الاحترافية.',
      pillarsHeading: 'ركائز عمل فريق ماشي',
      ctaButton: 'تواصل مع فريقنا',
    },
    blogPage: {
      eyebrow: 'مجلة ماشي',
      title: 'أفكار لخطوتك القادمة',
      subtitle: 'محتوى عقاري عملي، تحديثات السوق، ومقارنات دقيقة لوحدات الرياض من فريقنا.',
      searchPlaceholder: 'ابحث في المقالات...',
      allCategories: 'كل المقالات',
      categories: {
        rentals: 'الإيجارات',
        market: 'السوق العقاري السعودي',
        apartments: 'الشقق والفلل',
        guides: 'دليل ونصائح العقارات',
      },
      emptyTitle: 'لم يتم العثور على مقالات مطابقة',
      emptyDescription: 'جرّب البحث بكلمة أخرى أو استعراض كل المقالات.',
      resetSearch: 'عرض كل المقالات',
      backToBlog: 'العودة إلى المدونة',
      keyTakeaways: 'الخلاصة',
      relatedTitle: 'مقالات ذات صلة',
      writtenBy: 'بواسطة',
    },
    contactPage: {
      eyebrow: 'تواصل معنا',
      title: 'نسعد بالتواصل معك في أي وقت',
      subtitle: 'فريق ماشي جاهز للرد على استفسارات السكن والمعاينات وإدارة الأملاك في الرياض.',
      officeTitle: 'معلومات التواصل المباشر',
      officeDesc: 'تواصل عبر الهاتف أو البريد الإلكتروني أو أرسل طلبك عبر النموذج.',
      neighborhoodsCovered: 'الأحياء التي تغطيها عمارات ماشي',
    },
    sitemapPage: {
      eyebrow: 'استكشف بسهولة',
      title: 'خريطة الموقع',
      subtitle: 'دليل منظم ومحدّث لجميع صفحات الموقع، والأحياء، والعمارات، والشقق المتاحة في الرياض.',
      mainPagesStat: 'صفحات رئيسية',
      infoPagesStat: 'صفحات معلومات',
      unitsStat: 'عقارات متاحة ومُدارة',
      mainNavHeading: 'التنقل الرئيسي',
      infoLinksHeading: 'معلومات مفيدة',
      neighborhoodsHeading: 'تصنيفات العقارات حسب الحي',
      buildingsHeading: 'العمارات والمجمعات',
      propertiesHeading: 'الوحدات المدرجة',
    },
    legalPage: {
      eyebrow: 'صفحة تعريفية',
      privacyTitle: 'سياسة الخصوصية',
      termsTitle: 'شروط الخدمة',
      privacySections: [
        {
          heading: 'جمع واستخدام البيانات',
          body: 'نستخدم البيانات المدخلة في نماذج التواصل والاستشارة (مثل الاسم والبريد الإلكتروني ورقم الجوال) حصرياً للرد على استفسارات السكن وترتيب المعاينات وتقديم خدمات التأجير وإدارة الأملاك.',
        },
        {
          heading: 'حفظ التفضيلات والخصوصية',
          body: 'يحفظ الموقع تفضيل اللغة المختارة محلياً لتيسير التصفح، ولا نبيع أو نشارك بيانات العملاء مع أي جهات تسويقية خارجية.',
        },
      ],
      termsSections: [
        {
          heading: 'نطاق الخدمات والعقود',
          body: 'تخضع جميع عقود الإيجار وتأكيد الحجوزات في شقق ماشي للتوثيق الرسمي عبر منصة إيجار والأنظمة العقارية المعمول بها في المملكة العربية السعودية.',
        },
        {
          heading: 'التوافر والأسعار',
          body: 'تُحدّث حالة الوحدات (متاحة / مشغولة) والأسعار الشهرية أو السنوية بشكل دوري، ويُرجى التواصل مع فريق الإشراف لتأكيد التوافر الفعلي قبل إتمام التعاقد.',
        },
      ],
    },
  },
  en: {
    meta: {
      siteTitle: 'MASHY | Furnished Apartments for Rent in Riyadh',
      siteDescription:
        'MASHY Real Estate Marketing — Saudi company specialising in operating and managing furnished apartments across Riyadh.',
    },
    brand: {
      wordmark: 'MASHY',
      arabicSubtitle: 'ماشي للتسويق العقاري',
      locationTag: 'RIYADH — SAUDI ARABIA',
      bio: 'Elevate your lifestyle with our curated collection of furnished apartments and managed buildings in Riyadh.',
      copyright: '© 2026 MASHY REAL ESTATE MARKETING. ALL RIGHTS RESERVED',
    },
    nav: {
      home: 'HOME',
      properties: 'PROPERTIES',
      buildings: 'BUILDINGS',
      about: 'WHY CHOOSE US',
      blog: 'BLOG',
      contact: 'CONTACT US',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      backToTop: 'BACK TO TOP',
    },
    hero: {
      eyebrowLeft: 'LUXURY REAL ESTATE EXPERIENCE',
      eyebrowRight: 'RIYADH, KSA',
      headlinePrefix: 'WE MARKET, DEVELOP & DELIVER ',
      headlineAccent: 'complete',
      headlineSuffix: ' LIVING.',
      subheadline: 'Enjoy refined urban living in furnished apartments blending warmth and function.',
      description:
        'Your Riyadh destination for move-in ready furnished studios, one-bedroom, and two-bedroom residences with dedicated care.',
      primaryCta: 'Explore properties',
      secondaryCta: 'Start your journey',
      captionTitle: 'AL OLAYA 1 — APT 615',
      captionLocation: 'CENTRAL RIYADH · AVAILABLE',
      searchPlaceholder: 'Search apartment, building, or district...',
      searchButton: 'Search',
    },
    stats: {
      stat1Number: '111+',
      stat1Label: 'AVAILABLE HOMES',
      stat1Desc: 'Furnished apartments in Riyadh',
      stat2Number: '1940+',
      stat2Label: 'SUCCESSFUL DEALS',
      stat2Desc: 'Verified leases & placements',
      stat3Number: '11+',
      stat3Label: 'RESIDENTIAL BUILDINGS',
      stat3Desc: 'Managed properties across Riyadh',
      detailCaption: 'OUR ACHIEVEMENTS — IN NUMBERS',
    },
    featuredProperties: {
      eyebrow: 'EXCLUSIVE · FEATURED PROPERTIES',
      title: 'Our Featured Properties',
      intro:
        'A curated selection of turnkey furnished studios and suites across Riyadh’s central and northern neighbourhoods.',
      viewAll: 'VIEW ALL PROPERTIES',
      viewDetails: 'DETAILS',
      sar: 'SAR',
      monthlySuffix: '/ monthly',
      verifiedBadge: 'VERIFIED — EJAR',
      roomsLabel: 'Rooms',
      loungesLabel: 'Lounge',
      bathsLabel: 'Bath',
    },
    featuredByLocation: {
      eyebrow: 'FEATURED BY LOCATION',
      title: 'Properties by neighbourhood',
      intro:
        'Explore MASHY’s verified apartments across seven Riyadh districts — choose an area to view only its listings.',
      exploreArea: 'EXPLORE AREA',
      propertiesCountLabel: 'properties in district',
      viewAllAreas: 'VIEW ALL PROPERTIES',
    },
    buildingsSection: {
      eyebrow: 'RESIDENTIAL COMPOUNDS & BUILDINGS',
      headlinePrefix: 'OUR FEATURED ',
      headlineAccent: 'buildings',
      headlineSuffix: '.',
      description:
        'Eleven residential buildings operated by MASHY across Al Olaya, Al Aqiq, Al Munisiyah, Al Arid, Al Narjis, Al Malaz, and Al Uraija West.',
      cta: 'EXPLORE ALL BUILDINGS',
      exploreBuilding: 'EXPLORE PROJECT',
    },
    aboutSection: {
      eyebrow: 'ABOUT US',
      cityLabel: 'RIYADH',
      headline: 'MASHY Real Estate Marketing',
      paragraph1:
        'MASHY is a Saudi company specialising in operating and managing furnished apartments and residential rentals in a modern style tailored for individuals and families. We focus on prime locations, spotless upkeep, effortless booking, and attentive customer care.',
      paragraph2:
        'Our vision is to be the Kingdom’s leading brand in furnished apartment marketing and management through clear processes, responsive service, and dependable living quality.',
      learnMore: 'Learn more about MASHY +',
      readLess: 'Read less —',
      fullPageCta: 'Our Story & Vision',
      pillars: [
        {
          number: '01',
          title: 'Personalized Real Estate Consulting',
          description: 'We design investment and residential pathways that match your aspirations precisely.',
        },
        {
          number: '02',
          title: 'Exclusive Access to Off-Market Properties',
          description: 'Unique opportunities outside traditional markets for our discerning clients.',
        },
        {
          number: '03',
          title: 'Comprehensive & Transparent Property Management',
          description: 'Complete peace of mind and high-quality service around the clock.',
        },
      ],
    },
    whyChooseUs: {
      eyebrow: 'WHY CHOOSE US',
      title: 'Our Exceptional Service Features',
      subtitle:
        'We are committed to providing the highest levels of service to ensure a unique and reliable residential experience.',
      items: [
        {
          number: '01',
          title: 'Expert Guidance',
          description: 'Benefit from our experienced team for a smooth and seamless leasing experience.',
        },
        {
          number: '02',
          title: 'Custom Service',
          description: 'Our services adapt to your unique needs, making your journey comfortable and stress-free.',
        },
        {
          number: '03',
          title: 'Transparent Process',
          description: 'Stay informed with our clear and honest approach to property selection and management.',
        },
        {
          number: '04',
          title: 'Exceptional Support',
          description: 'We provide peace of mind through responsive customer service and technical support 24/7.',
        },
      ],
    },
    journalSection: {
      eyebrow: 'FRESH IDEAS & REAL ESTATE INSIGHTS',
      title: 'Trending from our blog',
      subtitle: 'Practical Riyadh rental comparisons, market notes, and resident guides from our team.',
      readMore: 'READ ARTICLE',
      close: 'CLOSE',
      readFullArticle: 'READ FULL ARTICLE',
      viewAllArticles: 'VIEW ALL ARTICLES',
      trendingBadge: 'TRENDING',
    },
    testimonialsSection: {
      eyebrow: 'TESTIMONIALS',
      title: 'Our Featured Client Reviews',
    },
    contactSection: {
      eyebrow: 'EXCLUSIVE CONTACT',
      headlinePrefix: 'LET’S BUILD YOUR EXCEPTIONAL ',
      headlineAccent: 'future',
      headlineSuffix: ' TOGETHER.',
      description:
        'Let us help you take the next step toward your home in Riyadh. Contact us today for a private viewing or free consultation.',
      phoneLabel: 'PHONE / VIEWINGS',
      phoneValue: '+966 55 545 8305',
      emailLabel: 'EMAIL',
      emailValue: 'kkaseem@hotmail.com',
      addressLabel: 'ADDRESS',
      addressValue: 'Riyadh, Saudi Arabia',
      hoursLabel: 'SUPPORT',
      hoursValue: 'Available daily — if the caretaker is unreachable, call directly',
    },
    form: {
      nameLabel: 'FULL NAME *',
      namePlaceholder: 'Your full name',
      emailLabel: 'EMAIL *',
      emailPlaceholder: 'name@example.com',
      phoneLabel: 'PHONE (OPTIONAL)',
      phonePlaceholder: '+966 5X XXX XXXX',
      subjectLabel: 'INQUIRY TYPE',
      subjectPlaceholder: 'Monthly Rental / Viewing / Management',
      messageLabel: 'MESSAGE',
      messagePlaceholder: 'Mention your preferred district or unit number...',
      submitButton: 'REQUEST FREE CONSULTATION',
      submittingButton: 'SENDING...',
      successTitle: 'Your request has been received',
      successMessage:
        'Thank you for contacting MASHY Real Estate Marketing. An advisor will reach out shortly.',
      sendAnother: 'Send another message',
      errors: {
        nameRequired: 'Please enter your full name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please write your message.',
        messageTooShort: 'Please include at least 10 characters.',
      },
    },
    footer: {
      navigateHeading: 'ABOUT COMPANY',
      infoHeading: 'SUPPORT & INFO',
      contactHeading: 'CONTACT US',
      story: 'Our Story',
      team: 'Our Team',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      sitemap: 'Sitemap',
      cityLine: 'Riyadh, Saudi Arabia',
    },
    propertiesPage: {
      eyebrow: 'SMART SEARCH',
      title: 'Explore Our Residence Collection',
      subtitle:
        'Search across MASHY’s furnished buildings and apartments in Riyadh to find the unit that fits your daily routine.',
      neighborhoodTitlePrefix: 'Properties in',
      buildingTitlePrefix: 'Available Units in',
      showAllNeighborhoods: 'Back to all properties',
      searchPlaceholder: 'Search by unit, building, or neighbourhood...',
      filterAll: 'All Areas',
      filterClassificationLabel: 'CLASSIFICATION',
      filterAvailabilityLabel: 'STATUS',
      filterLocationLabel: 'NEIGHBOURHOOD',
      filterBuildingLabel: 'BUILDING',
      filterPriceLabel: 'MONTHLY RENT',
      resetFilters: 'Reset filters',
      resultsCount: 'residences',
      emptyTitle: 'No matching apartments found',
      emptyDescription: 'Try adjusting classification or status filters to view all units.',
      classifications: {
        all: 'All Classifications',
        studio: 'Studio',
        'one-bedroom': '1BR & Living',
        'two-bedroom': '2BR & Living',
      },
      availabilities: {
        all: 'All Statuses',
        available: 'Available',
        occupied: 'Occupied',
      },
      priceRanges: {
        all: 'Any Monthly Rate',
        upTo3500: 'Up to SAR 3,500 / mo',
        from3500To5000: 'SAR 3,500 – 5,000 / mo',
        above5000: 'Above SAR 5,000 / mo',
      },
    },
    propertyDetails: {
      backToProperties: 'Back to properties',
      rooms: 'Rooms',
      lounges: 'Lounge',
      bathrooms: 'Baths',
      area: 'Area',
      sqm: 'm²',
      floor: 'Floor / Unit',
      building: 'Building',
      pricingTitle: 'Rates & Payment Options',
      monthlyRate: 'Monthly Rent',
      semiAnnualRate: 'Semi-Annual',
      annualRate: 'Annual',
      overviewTitle: 'Description',
      highlightsTitle: 'Location & Unit Highlights',
      amenitiesTitle: 'Included Furnishings & Services',
      inquiryTitle: 'Arrange a Viewing',
      inquirySubtitle: 'If the site supervisor is unreachable, call +966 55 545 8305',
      inquiryDefaultMessage: 'Hello MASHY team, I would like to inquire about:',
      relatedTitle: 'Similar Apartments in Riyadh',
      notFoundTitle: 'Apartment not found',
      notFoundDesc: 'This unit is not currently listed.',
    },
    buildingsPage: {
      eyebrow: 'PROJECTS & BUILDINGS',
      title: 'Residential Buildings',
      subtitle:
        'Explore all 11 MASHY residential buildings across Al Olaya, Al Aqiq, Al Munisiyah, Al Arid, Al Narjis, Al Malaz, and Al Uraija West.',
      totalUnits: 'Total Units',
      unitMix: 'Unit Types',
      landmarksTitle: 'Location & Nearby Landmarks',
      servicesTitle: 'Included Services',
      specsTitle: 'Building Overview',
      backToBuildings: 'Back to All Buildings',
      viewBuildingUnits: 'View Apartments in Building',
      inquireBuilding: 'Inquire About Building',
      inquireDefaultMessage: 'Hello MASHY team, I would like to ask about available units in:',
      unitsInBuildingTitle: 'Apartments in This Building',
    },
    aboutPage: {
      eyebrow: 'WHY CHOOSE US',
      title: 'MASHY Real Estate Marketing',
      subtitle: 'A Saudi company specialising in furnished apartment operations and leasing in Riyadh.',
      storyEyebrow: 'OUR STORY',
      storyTitle: 'Practical, comfortable living pairing quality with fair value',
      storyBody1:
        'MASHY is a Saudi company specialising in operating and managing furnished apartments and residential rentals tailored to individuals and families.',
      storyBody2:
        'We provide turnkey residences in prime locations with high standards of cleanliness, comfort, effortless booking, and attentive customer support.',
      visionTitle: 'Our Vision',
      visionBody:
        'To be the Kingdom’s leading brand in furnished apartment marketing and management—delivering innovative solutions and elevated living experiences built on trust, accessibility, and professional care.',
      ctaTitle: 'Looking for a furnished home or property consultation?',
      ctaDesc: 'Speak with our team today to arrange a viewing or complimentary consultation.',
      ctaButton: 'Request Free Consultation',
    },
    storyPage: {
      eyebrow: 'INFORMATION · OUR STORY',
      title: 'Our Story',
      body1:
        'MASHY is a Saudi company specialising in marketing and managing furnished apartments and residential leasing tailored to individuals and families.',
      body2:
        'We focus on thoughtfully equipped residences in prime Riyadh locations with high attention to cleanliness, comfort, easy booking, and customer service.',
      ctaButton: 'Browse Available Apartments',
    },
    teamPage: {
      eyebrow: 'INFORMATION · OUR TEAM',
      title: 'Our Team & Vision',
      visionHeading: 'Our Vision',
      visionBody:
        'To be the leading brand in marketing and managing furnished apartments in the Kingdom through innovative marketing solutions and standout living experiences rooted in trust and professional service.',
      pillarsHeading: 'Our Core Pillars',
      ctaButton: 'Contact Our Team',
    },
    blogPage: {
      eyebrow: 'MASHY JOURNAL',
      title: 'Ideas for your next step',
      subtitle: 'Practical real estate guidance, Riyadh rental comparisons, and stories from our team.',
      searchPlaceholder: 'Search articles...',
      allCategories: 'All Articles',
      categories: {
        rentals: 'Property Rentals',
        market: 'Saudi Real Estate',
        apartments: 'Apartments & Villas',
        guides: 'Property Guides',
      },
      emptyTitle: 'No matching articles found',
      emptyDescription: 'Try another keyword or clear filters to browse all articles.',
      resetSearch: 'View all articles',
      backToBlog: 'Back to Blog',
      keyTakeaways: 'Summary',
      relatedTitle: 'Related Articles',
      writtenBy: 'By',
    },
    contactPage: {
      eyebrow: 'CONTACT US',
      title: 'We look forward to hearing from you',
      subtitle: 'Our team is ready to assist with Riyadh apartment viewings, leasing, and management.',
      officeTitle: 'Direct Contact Channels',
      officeDesc: 'Reach us by phone, email, or submit your inquiry using the form.',
      neighborhoodsCovered: 'Riyadh Districts Covered by MASHY',
    },
    sitemapPage: {
      eyebrow: 'EXPLORE EASILY',
      title: 'Sitemap',
      subtitle: 'An organised directory of all pages, Riyadh districts, buildings, and listed residences.',
      mainPagesStat: 'Main Pages',
      infoPagesStat: 'Info Pages',
      unitsStat: 'Available & Managed Units',
      mainNavHeading: 'Main Navigation',
      infoLinksHeading: 'Useful Information',
      neighborhoodsHeading: 'Properties by Neighbourhood',
      buildingsHeading: 'Residential Buildings',
      propertiesHeading: 'Listed Residences',
    },
    legalPage: {
      eyebrow: 'INFORMATION',
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms of Service',
      privacySections: [
        {
          heading: 'Data Collection & Usage',
          body: 'Information submitted through contact and consultation forms (such as your name, email, and phone number) is used solely to respond to housing inquiries, arrange viewings, and deliver property management services.',
        },
        {
          heading: 'Preferences & Confidentiality',
          body: 'Language preferences are stored locally for convenience. MASHY never sells or shares client contact details with external third-party marketers.',
        },
      ],
      termsSections: [
        {
          heading: 'Leasing & Ejar Documentation',
          body: 'All apartment leases and reservations across MASHY residences are subject to official verification on Saudi Arabia’s Ejar platform and applicable real estate regulations.',
        },
        {
          heading: 'Availability & Rates',
          body: 'Unit availability (Available / Occupied) and monthly, semi-annual, or annual rates are updated regularly. Please confirm live availability with our supervision team prior to contracting.',
        },
      ],
    },
  },
};
