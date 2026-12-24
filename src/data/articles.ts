import type { Article } from '../types';

export const articlesData: Article[] = [
  {
    id: 'art-1',
    slug: 'al-arid-or-al-uraija-100m-studio-at-3000-sar',
    category: 'rentals',
    categoryLabel: { ar: 'الإيجارات', en: 'PROPERTY RENTALS' },
    trending: true,
    date: { ar: '24 ديسمبر 2026', en: 'DEC 24, 2026' },
    isoDate: '2026-12-24',
    readTime: { ar: '4 دقائق قراءة', en: '4 min read' },
    title: {
      ar: 'العارض أم العريجاء؟ استوديو 100 متر بـ3,000 ريال',
      en: 'Al Arid or Al Uraija? A 100 sqm Studio at 3,000 SAR',
    },
    excerpt: {
      ar: 'ثلاثة آلاف ريال شهريًا رقم يتكرر في البحث عن سكن في الرياض، والوحدات المتاحة بهذا السعر اليوم قليلة. منها وحدتان بمساحة معلنة واحدة (100 متر مربع) وسعر شهري واحد، لكن في حيّين مختلفين تمامًا: العارض في شمال الرياض، والعريجاء في غربها.',
      en: 'Three thousand riyals a month is a figure that repeats in Riyadh rental searches, and the units available at that price today are few. Two of them carry the same stated area (100 square metres) and the same monthly price, yet sit in two completely different districts.',
    },
    image: '/images/journal-1.jpg',
    author: 'esraa',
    paragraphs: [
      {
        ar: 'الصفحة تصف الوحدة الأولى «العارض 1 شقة 5» بأنها شقة دور أول استديو في حي العارض شمال الرياض، فيها غرفة نوم ومطبخ وحمام بمساحة 100 متر مربع، وإيجار شهري 3,000 ريال، ونصف سنوي 18,000 ريال، وسنوي 33,000 ريال، مع أثاث جديد ومطبخ مجهز بجميع أدوات الطبخ وغسالة ملابس وشمول الصيانة للكهرباء والسباكة وتوثيق العقد في منصة إيجار.',
        en: 'Al Arid 1 Apt 5 is listed as a ground/first-floor 100 m² studio in North Riyadh at SAR 3,000 monthly, SAR 18,000 semi-annually, and SAR 33,000 annually—complete with new furniture, full kitchenware, washing machine, electrical and plumbing maintenance, and Ejar verification.',
      },
      {
        ar: 'أما الوحدة الثانية «العريجاء 1 شقة 11» في حي العريجاء غرب الرياض، فهي استديو كبير في الدور الثاني بدون مصعد بمساحة 100 متر مربع أيضًا، وإيجار شهري 3,000 ريال، ونصف سنوي 17,000 ريال، وسنوي 33,000 ريال، مع أثاث جديد ومطبخ مجهز وغسالة ملابس وشمول الصيانة وتوثيق العقد في منصة إيجار.',
        en: 'Al Uraija 1 Apt 11 in West Riyadh is also a 100 m² large studio (second-floor walk-up) at SAR 3,000 monthly and SAR 33,000 annually—offering a SAR 1,000 saving on the semi-annual plan (SAR 17,000) alongside full furnishings and Ejar documentation.',
      },
      {
        ar: 'الفرق الحقيقي يظهر في الاتجاه الجغرافي: العارض تبعد 15 دقيقة عن مطار الملك خالد الدولي و17 دقيقة عن جامعة الأميرة نورة و20 دقيقة عن البوليفارد، بينما العريجاء تبعد 300 متر فقط عن الدائري الغربي ودقيقتين عن الجسر المعلق و3 كم عن محطة مترو الدوح على الخط البرتقالي.',
        en: 'The real choice comes down to geography: Al Arid places you 15 minutes from KKIA Airport and 17 minutes from PNU, whereas Al Uraija sits 300 metres from the Western Ring Road and 3 km from Al-Dauh Orange Line Metro.',
      },
    ],
    comparison: {
      headers: [
        { ar: 'البند', en: 'Detail' },
        { ar: 'العارض 1 شقة 5', en: 'Al Arid 1 Apt 5' },
        { ar: 'العريجاء 1 شقة 11', en: 'Al Uraija 1 Apt 11' },
      ],
      rows: [
        {
          label: { ar: 'الحي', en: 'District' },
          colA: { ar: 'العارض، شمال الرياض', en: 'Al Arid, North Riyadh' },
          colB: { ar: 'العريجاء، غرب الرياض', en: 'Al Uraija, West Riyadh' },
        },
        {
          label: { ar: 'الدور', en: 'Floor' },
          colA: { ar: 'الأول', en: 'First Floor' },
          colB: { ar: 'الثاني بدون مصعد', en: 'Second (Walk-up)' },
        },
        {
          label: { ar: 'الإيجار الشهري', en: 'Monthly' },
          colA: { ar: '3,000 ريال', en: 'SAR 3,000' },
          colB: { ar: '3,000 ريال', en: 'SAR 3,000' },
        },
        {
          label: { ar: 'نصف سنوي', en: 'Semi-Annual' },
          colA: { ar: '18,000 ريال', en: 'SAR 18,000' },
          colB: { ar: '17,000 ريال', en: 'SAR 17,000' },
        },
        {
          label: { ar: 'سنوي', en: 'Annual' },
          colA: { ar: '33,000 ريال', en: 'SAR 33,000' },
          colB: { ar: '33,000 ريال', en: 'SAR 33,000' },
        },
      ],
    },
    keyTakeaways: [
      { ar: 'الوحدتان بنفس السعر الشهري (3,000 ريال) والسنوي (33,000 ريال) وبنفس المساحة (100 م²).', en: 'Both units share the same monthly (SAR 3,000) and annual (SAR 33,000) rate and 100 m² area.' },
      { ar: 'العارض مناسبة لمسافري المطار والعاملين في شمال الرياض؛ العريجاء تخدم غرب ووسط الرياض.', en: 'Al Arid favours airport commuters and North Riyadh; Al Uraija serves West & Central Riyadh.' },
      { ar: 'الدفع النصف سنوي في العريجاء يوفّر 1,000 ريال مقارنة بالعارض.', en: 'The semi-annual plan in Al Uraija saves SAR 1,000.' },
    ],
  },
  {
    id: 'art-2',
    slug: 'two-bedroom-units-available-at-4000-and-5000-sar',
    category: 'rentals',
    categoryLabel: { ar: 'الإيجارات', en: 'PROPERTY RENTALS' },
    trending: true,
    date: { ar: '24 ديسمبر 2026', en: 'DEC 24, 2026' },
    isoDate: '2026-12-24',
    readTime: { ar: '3 دقائق قراءة', en: '3 min read' },
    title: {
      ar: 'غرفتان وصالة: الوحدتان المتاحتان اليوم بـ4,000 و5,000 ريال',
      en: 'Two-Bedroom Units Available Today at 4,000 and 5,000 SAR',
    },
    excerpt: {
      ar: 'من يبحث عن شقة بغرفتي نوم في الرياض اليوم يجد أمامه وحدتين مميزتين على موقع ماشي: واحدة في العريجاء بـ4,000 ريال شهريًا، وأخرى في العارض بـ5,000 ريال. هذا المقال يعرض الوحدتين كما تصفهما صفحتاهما.',
      en: 'Anyone looking for a two-bedroom apartment in Riyadh today finds two distinct MASHY options: one in Al Uraija at SAR 4,000 a month and another in Al Arid at SAR 5,000.',
    },
    image: '/images/interior-wide.jpg',
    author: 'esraa',
    paragraphs: [
      {
        ar: 'الوحدة الأولى هي «العريجاء 1 - شقة 6» في الدور الأول بغرب الرياض، تضم غرفتي نوم وصالة ومطبخًا مجهزًا وغسالة ملابس بإيجار شهري 4,000 ريال، وتتميز بقربها من الدائري الغربي ومحطة مترو الدوح.',
        en: 'Al Uraija 1 Apt 6 sits on the first floor in West Riyadh with two bedrooms, a living hall, equipped kitchen, and washer at SAR 4,000/month near the Western Ring Road and Al-Dauh Metro.',
      },
      {
        ar: 'أما الوحدة الثانية فهي «العارض 1 - شقة 4» في شمال الرياض بمساحة 100 متر مربع، بإيجار شهري 5,000 ريال شامل الكهرباء والماء والإنترنت وموثق في منصة إيجار، وتبعد 5 كم عن محطة مترو ساب بالخط الأزرق.',
        en: 'Al Arid 1 Apt 4 in North Riyadh spans 100 m² at SAR 5,000/month including electricity, water, and internet, registered on Ejar and 5 km from SAB Blue Line Metro.',
      },
    ],
    keyTakeaways: [
      { ar: 'فارق 1,000 ريال شهريًا يعكس الموقع الجغرافي بين غرب الرياض (العريجاء) وشمالها (العارض).', en: 'The SAR 1,000 monthly difference reflects West vs. North Riyadh positioning.' },
      { ar: 'كلتا الوحدتين في الدور الأول وموثقتان عبر منصة إيجار.', en: 'Both apartments are on the first floor and verified via Ejar.' },
    ],
  },
  {
    id: 'art-3',
    slug: 'al-arid-1-studio-3000-or-two-bedroom-5000',
    category: 'rentals',
    categoryLabel: { ar: 'الإيجارات', en: 'PROPERTY RENTALS' },
    trending: true,
    date: { ar: '24 ديسمبر 2026', en: 'DEC 24, 2026' },
    isoDate: '2026-12-24',
    readTime: { ar: '3 دقائق قراءة', en: '3 min read' },
    title: {
      ar: 'العارض 1: استوديو بـ3,000 أم غرفتين وصالة بـ5,000؟',
      en: 'Al Arid 1: A 3,000 SAR Studio or a 5,000 SAR Two-Bedroom?',
    },
    excerpt: {
      ar: 'عمارة واحدة في حي العارض، ووحدتان في الدور الأول، ومساحة واحدة تقولها الصفحتان: 100 متر مربع. كلتاهما تشمل الكهرباء والماء والإنترنت، وكلتاهما موثقة العقد في منصة إيجار.',
      en: 'One building in Al Arid district, two units on the first floor, and one stated footprint of 100 m². Both include electricity, water, and internet, and both are Ejar-verified.',
    },
    image: '/images/journal-2.jpg',
    author: 'esraa',
    paragraphs: [
      {
        ar: 'داخل عمارة العارض 1 نفسها، يظهر سؤال عملي لمن يفكرون في السكن في شمال الرياض: هل يكفي استديو الدور الأول (شقة 5) بـ3,000 ريال شهريًا، أم أن توزيع غرفتي النوم والصالة (شقة 4) بـ5,000 ريال يستحق الفارق؟',
        en: 'Inside Al Arid 1 itself, prospective residents weigh a practical choice: the first-floor studio (Apt 5) at SAR 3,000/month or the two-bedroom-and-lounge layout (Apt 4) at SAR 5,000/month.',
      },
      {
        ar: 'للأفراد والباحثين عن إقامة عملية قرب المطار أو المركز المالي، يمنح الاستديو كل مزايا الموقع والفواتير المشمولة بأقل تكلفة ممكنة؛ أما للعائلات الصغيرة أو من يحتاجون غرفة عمل مستقلة، فتوفّر شقة الغرفتين فصلاً واضحًا للخصوصية.',
        en: 'For solo professionals seeking proximity to KKIA or KAFD, the studio delivers full utilities and location convenience at minimal cost; for small families or remote workers needing a separate room, the two-bedroom floorplan offers genuine separation.',
      },
    ],
    keyTakeaways: [
      { ar: 'المبنى والمزايا التشغيلية والفواتير متطابقة بين الوحدتين.', en: 'Building services, utilities, and Ejar registration are identical across both units.' },
      { ar: 'الاختيار يتحدد بعدد القاطنين والحاجة لغرفة نوم ثانية أو مكتب مستقل.', en: 'The decision hinges on household size and need for a second private room.' },
    ],
  },
  {
    id: 'art-4',
    slug: 'four-balcony-apartments-in-al-olaya-1-at-6000-sar',
    category: 'apartments',
    categoryLabel: { ar: 'الشقق والفلل', en: 'APARTMENTS & SUITES' },
    date: { ar: '23 ديسمبر 2026', en: 'DEC 23, 2026' },
    isoDate: '2026-12-23',
    readTime: { ar: '4 دقائق قراءة', en: '4 min read' },
    title: {
      ar: 'أربع شقق ببلكونة في العليا 1 بـ6,000 ريال: أي واحدة تختار؟',
      en: 'Four Balcony Apartments in Al Olaya 1 at 6,000 SAR: Which One to Pick?',
    },
    excerpt: {
      ar: 'في العليا 1، أربع شقق بغرفة وصالة مع بلكونة متاحة بالسعر نفسه: 6,000 ريال شهريًا. نفس المواصفات ونفس الشمول ونفس المبنى — ما الذي يفرّق بينها فعلًا؟',
      en: 'In Al Olaya 1, four one-bedroom apartments with balconies share the same SAR 6,000 monthly rate, specifications, and amenities—here is what sets each floor apart.',
    },
    image: '/images/property-1.jpg',
    author: 'esraa',
    paragraphs: [
      {
        ar: 'عند تساوي السعر والمواصفات داخل عمارة العليا 1، يصبح اختيار رقم الشقة مرتبطًا بارتفاع الطابق، اتجاه الإطلالة، وقرب الوحدة من المصعد أو هدوء الأجنحة الطرفية.',
        en: 'When pricing and specifications match across Al Olaya 1, choosing the right apartment comes down to floor elevation, sun orientation, and proximity to the lift versus quieter corner wings.',
      },
      {
        ar: 'تتميّز شقق الدور السادس مثل 614 و611 و610 بإطلالة مرتفعة وأقل ضجيجًا، مع قربها المباشر من محطة مترو وزارة الداخلية على بُعد دقيقة واحدة مشيًا.',
        en: 'Sixth-floor units such as 614, 611, and 610 enjoy elevated views and reduced street noise while remaining one minute on foot from the Ministry of Interior Metro.',
      },
    ],
    keyTakeaways: [
      { ar: 'المقارنة بين الطوابق العليا والأولى تساعدك على الموازنة بين الإطلالة وسرعة الدخول.', en: 'Comparing higher and lower floors balances skyline views with quick access.' },
      { ar: 'جميع شقق العليا 1 شاملة للإنترنت والصيانة وتوثيق إيجار.', en: 'All Al Olaya 1 residences include Wi-Fi, maintenance, and Ejar leases.' },
    ],
  },
  {
    id: 'art-5',
    slug: 'kitchen-in-a-furnished-apartment-what-to-check',
    category: 'guides',
    categoryLabel: { ar: 'دليل ونصائح العقارات', en: 'PROPERTY GUIDES' },
    date: { ar: '22 ديسمبر 2026', en: 'DEC 22, 2026' },
    isoDate: '2026-12-22',
    readTime: { ar: '4 دقائق قراءة', en: '4 min read' },
    title: {
      ar: 'المطبخ في الشقة المفروشة: ما الذي تجده فعلًا وما تسأل عنه قبل الحجز؟',
      en: 'The Kitchen in a Furnished Apartment: What You Actually Get & What to Ask',
    },
    excerpt: {
      ar: 'تفتح إعلان شقة مفروشة في الرياض وترى صورة مطبخ لامع، فتفترض أنك ستطبخ من أول يوم. دليل عملي لتفاصيل التجهيز الفعلي قبل التوقيع.',
      en: 'You see a bright kitchen photo and assume you can cook on day one—a practical checklist for verifying furnished kitchenware before signing.',
    },
    image: '/images/journal-3.jpg',
    author: 'esraa',
    paragraphs: [
      {
        ar: 'في شقق ماشي المفروشة، نحرص على توضيح ما إذا كانت الوحدة مجهّزة بأدوات الطبخ الأساسية والغسالة والغلاية والثلاجة بحيث يبدأ الساكن يومه الأول براحة دون مصاريف تأسيس إضافية.',
        en: 'Across MASHY’s furnished residences, we explicitly specify included cookware, appliances, and washing machines so residents settle in from day one without unexpected setup purchases.',
      },
      {
        ar: 'قبل توقيع أي عقد، اسأل دائمًا عن قائمة الأجهزة العاملة، شمول صيانة الأجهزة الكهربائية، ووضوح فواتير الكهرباء والماء والإنترنت.',
        en: 'Before signing any lease, verify the appliance inventory, whether electrical maintenance covers kitchen hardware, and whether utilities and broadband are bundled.',
      },
    ],
    keyTakeaways: [
      { ar: 'تأكد من وجود أدوات الطبخ الأساسية والغسالة ضمن مواصفات الوحدة.', en: 'Confirm cookware and washing machine availability in the unit specs.' },
      { ar: 'الشفافية في شمول الصيانة والإنترنت تمنع المفاجآت بعد الانتقال.', en: 'Clear utility and maintenance terms prevent post-move surprises.' },
    ],
  },
];
