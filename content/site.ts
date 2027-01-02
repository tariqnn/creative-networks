export type Lang = 'en' | 'ar'

export const contactInfo = {
  email: 'info@creativnetworks.com',
  phone: '+962 795 550 073',
  tel: 'tel:+962795550073',
  whatsapp: 'https://wa.me/962795550073',
  linkedin: 'https://www.linkedin.com/in/creative-networks-78086a459/',
  instagram: 'https://www.instagram.com/cre.ativenetworks/',
  facebook: 'https://www.facebook.com/share/18HhGpXZAY/',
}

const en = {
  meta: {
    title: 'Creative Networks | Websites, apps and systems, Middle East to Europe',
    description:
      'Creative Networks designs and builds websites, mobile apps and complete business systems for companies in every sector, from the Middle East to Europe.',
  },
  nav: { work: 'Work', sectors: 'Sectors', services: 'Services', contact: 'Contact', cta: 'Start a project', other: 'العربية', whatsapp: 'Chat with us on WhatsApp', open: 'Open menu', close: 'Close menu', main: 'Main' },
  hero: {
    eyebrow: 'Digital studio, Middle East to Europe',
    lines: ['We make', 'digital moves', 'matter.'],
    text: 'Websites, apps and complete business systems, for companies in every sector.',
    primary: 'Start a project',
    secondary: 'See our work',
    stats: [
      { value: '7+', label: 'years building' },
      { value: '50+', label: 'projects' },
      { value: '30+', label: 'clients' },
    ],
  },
  reach: {
    title: 'Two regions. One team.',
    text: 'We are based in Amman, between the two markets we build for. Your product can speak Arabic and English from the first day, read right to left or left to right, and feel local in both.',
    points: [
      { title: 'Middle East', text: 'Arabic first design, made for phones and for how people here buy, book and message.' },
      { title: 'Europe', text: 'More than one language in one product, with privacy planned in from the start.' },
    ],
    map: 'Map of Europe and the Middle East with lines from Amman to other cities',
    cities: { amman: 'Amman', dubai: 'Dubai', riyadh: 'Riyadh', istanbul: 'Istanbul', milan: 'Milan', berlin: 'Berlin', london: 'London', madrid: 'Madrid' },
  },
  work: {
    title: 'Work you can look at.',
    demo: 'Screens show demo data',
    stadhub: {
      label: 'Our own product',
      title: 'StadHub runs the whole sports academy.',
      text: 'Registrations, payments, attendance, coaches and parents in one place, with a built-in AI assistant. We designed it, built it and keep improving it.',
      points: ['Photograph a paper list and the AI types it in', 'Separate apps for coaches and parents', 'English, Italian, German and Arabic'],
      film: 'Watch the StadHub film', guide: 'See the full tour (4 min)', pdf: 'Read the introduction (PDF)',
      demo: 'Ask for a demo',
      dashAlt: 'StadHub dashboard with students, revenue, fees and attendance',
      phoneAlt: 'StadHub parent app with the next training and attendance',
    },
    infinity: {
      label: 'Sports facility: website, app and system',
      title: 'Infinity Sports',
      text: 'One app for players, parents and coaches, connected to the system that runs the facility: bookings, payments, invoices and staff.',
      result: 'Payment tracking time cut in half',
      website: 'And the new website: every court drawn on screen, live booking, English and Arabic.',
      film: 'Watch the website film', visit: 'Open infinitysportsjo.com',
      alts: ['Infinity Sports app, family home screen', 'Infinity Sports app, session recap in dark mode', 'Infinity Sports app, coach schedule for today'],
    },
    more: 'More projects',
    items: [
      { name: 'Sahati Link', label: 'Healthcare app', text: 'Patients book, chat and see their doctor by secure video.', result: '35% fewer missed appointments', image: 'project-healthcare' },
      { name: 'Nexora Market', label: 'E-commerce platform', text: 'A fast store with live stock and a simple checkout.', result: '40% faster loading', image: 'project-commerce' },
      { name: 'Skyline Enterprises', label: 'CRM with AI', text: 'Scores leads, drafts emails and sums up documents for the sales team.', result: '38% more deals closed', image: 'service-systems' },
      { name: 'EduNova Academy', label: 'Online learning', text: 'Video courses, assignments and supervised online exams.', result: '4,000+ students in month one', image: 'project-education' },
      { name: 'PlayUp', label: 'Sports website and app', text: 'Find a game, book a court and join tournaments in Amman.', result: 'Website and mobile app', image: 'project-playup', link: 'https://play-up.fit' },
      { name: 'SD13', label: 'Academy platform', text: 'A fast website with a full admin system behind it.', result: '45% more online registrations', image: 'project-sd13', link: 'https://www.sd13sportsacademy.com' },
      { name: 'PulseMetrics', label: 'Social media analytics', text: 'Reach, engagement and content results on one live dashboard.', result: '70% less reporting time', image: 'project-analytics' },
      { name: 'FlexMotion Fitness', label: 'Gym website and app', text: 'Class booking, memberships and personal workout plans.', result: '52% more class bookings', image: 'project-fitness' },
    ] as Project[],
  },
  sectors: {
    title: 'Every sector. Your way of working.',
    items: [
      { name: 'Sports and fitness', text: 'Academies, clubs, bookings, memberships' },
      { name: 'Healthcare', text: 'Appointments, patient messages, video visits' },
      { name: 'Retail and e-commerce', text: 'Online stores, stock, checkout' },
      { name: 'Education', text: 'Courses, exams, student portals' },
      { name: 'Real estate', text: 'Listings, enquiries, tenant portals' },
      { name: 'Restaurants and hotels', text: 'Ordering, reservations, loyalty' },
      { name: 'Logistics', text: 'Tracking, drivers, dispatch' },
      { name: 'Professional services', text: 'CRM, documents, reports' },
    ],
    other: { name: 'Something else?', text: 'Tell us how you work and we will build around it.' },
  },
  services: {
    title: 'What we build.',
    items: [
      { name: 'Websites', text: 'Company sites, stores and customer portals that load fast and make the next step obvious.', tech: 'Next.js, React, WordPress' },
      { name: 'Mobile apps', text: 'iPhone and Android apps for bookings, communities and everyday work.', tech: 'Flutter, React Native, Swift, Kotlin' },
      { name: 'Business systems', text: 'Operations, finance and admin in one secure place, with reports your team can use.', tech: 'Node.js, PostgreSQL, AWS' },
    ],
    stepsTitle: 'How it goes',
    steps: [
      { name: 'Discover', text: 'We learn how your business works and agree what to build.' },
      { name: 'Design and build', text: 'You see real screens early and try each part as it is ready.' },
      { name: 'Launch and grow', text: 'We put it live, look after it and improve it with you.' },
    ],
  },
  film: { title: 'Us, in 30 seconds.', play: 'Play the film' },
  quotes: {
    title: 'What clients say.',
    items: [
      { text: 'Creative Networks transformed our digital presence. Their attention to detail and commitment to excellence is unmatched. The team delivered beyond our expectations.', name: 'Samer Nino', role: 'Infinity Sports' },
      { text: 'Working with Creative Networks has been a game-changer. They understood our vision and brought it to life with innovative solutions and flawless execution.', name: 'Sam Daghlas', role: 'SD13' },
    ],
  },
  contact: {
    title: "What's your next move?",
    text: 'Tell us what you need. We will reply with questions, ideas and a clear next step.',
    whatsapp: 'Message us on WhatsApp',
    name: 'Name', phone: 'Phone number', email: 'Email', message: 'What do you want to build? (optional)',
    send: 'Send message', sending: 'Sending...',
    ok: 'Your message is on its way. We will get back to you soon.',
    fail: 'Your message was not sent. Please try again, or message us on WhatsApp.',
  },
  footer: { place: 'Amman, Jordan', line: 'Websites, apps and business systems, from the Middle East to Europe.', rights: 'All rights reserved.' },
}

export type Project = { name: string; label: string; text: string; result: string; image: string; link?: string }
export type Copy = typeof en

const ar: Copy = {
  meta: {
    title: 'Creative Networks | مواقع وتطبيقات وأنظمة من الشرق الأوسط إلى أوروبا',
    description: 'تصمم Creative Networks وتبني المواقع وتطبيقات الجوال وأنظمة الأعمال المتكاملة للشركات في كل القطاعات، من الشرق الأوسط إلى أوروبا.',
  },
  nav: { work: 'أعمالنا', sectors: 'القطاعات', services: 'الخدمات', contact: 'تواصل معنا', cta: 'ابدأ مشروعك', other: 'English', whatsapp: 'راسلنا على واتساب', open: 'افتح القائمة', close: 'أغلق القائمة', main: 'الرئيسية' },
  hero: {
    eyebrow: 'استوديو رقمي من الشرق الأوسط إلى أوروبا',
    lines: ['خطوتك', 'الرقمية', 'تصنع الفرق.'],
    text: 'مواقع وتطبيقات وأنظمة أعمال متكاملة، للشركات في كل القطاعات.',
    primary: 'ابدأ مشروعك',
    secondary: 'شاهد أعمالنا',
    stats: [
      { value: '+7', label: 'سنوات خبرة' },
      { value: '+50', label: 'مشروعًا منجزًا' },
      { value: '+30', label: 'عميلًا' },
    ],
  },
  reach: {
    title: 'منطقتان. فريق واحد.',
    text: 'مقرنا في عمّان، بين السوقين اللذين نبني لهما. منتجك يتحدث العربية والإنجليزية من اليوم الأول، ويبدو محليًا في المنطقتين.',
    points: [
      { title: 'الشرق الأوسط', text: 'تصميم يبدأ بالعربية، مناسب للجوال ولطريقة الناس هنا في الشراء والحجز والتواصل.' },
      { title: 'أوروبا', text: 'أكثر من لغة في منتج واحد، مع مراعاة الخصوصية منذ البداية.' },
    ],
    map: 'خريطة أوروبا والشرق الأوسط مع خطوط من عمّان إلى مدن أخرى',
    cities: { amman: 'عمّان', dubai: 'دبي', riyadh: 'الرياض', istanbul: 'إسطنبول', milan: 'ميلانو', berlin: 'برلين', london: 'لندن', madrid: 'مدريد' },
  },
  work: {
    title: 'أعمال تراها بنفسك.',
    demo: 'الشاشات تعرض بيانات تجريبية',
    stadhub: {
      label: 'منتج من تطويرنا',
      title: 'StadHub يدير الأكاديمية الرياضية كاملة.',
      text: 'التسجيل والمدفوعات والحضور والمدربون وأولياء الأمور في مكان واحد، مع مساعد ذكي مدمج. صممناه وبنيناه ونواصل تطويره.',
      points: ['صوّر قائمة ورقية والذكاء الاصطناعي يدخلها عنك', 'تطبيق للمدربين وآخر لأولياء الأمور', 'بالعربية والإنجليزية والإيطالية والألمانية'],
      film: 'شاهد فيلم StadHub', guide: 'شاهد الجولة الكاملة (4 دقائق)', pdf: 'اقرأ التعريف (PDF)',
      demo: 'اطلب عرضًا تجريبيًا',
      dashAlt: 'لوحة StadHub وتظهر الطلاب والإيرادات والرسوم والحضور',
      phoneAlt: 'تطبيق أولياء الأمور في StadHub ويظهر التدريب القادم والحضور',
    },
    infinity: {
      label: 'موقع وتطبيق ونظام لمنشأة رياضية',
      title: 'Infinity Sports',
      text: 'تطبيق واحد للاعبين وأولياء الأمور والمدربين، مرتبط بالنظام الذي يدير المنشأة: الحجوزات والمدفوعات والفواتير والموظفون.',
      result: 'وقت تتبّع المدفوعات انخفض إلى النصف',
      website: 'والموقع الجديد: كل ملعب مرسوم على الشاشة، وحجز مباشر، بالعربية والإنجليزية.',
      film: 'شاهد فيلم الموقع', visit: 'افتح infinitysportsjo.com',
      alts: ['تطبيق Infinity Sports، الشاشة الرئيسية للعائلة', 'تطبيق Infinity Sports، ملخص الحصة بالوضع الداكن', 'تطبيق Infinity Sports، جدول المدرب لليوم'],
    },
    more: 'مشاريع أخرى',
    items: [
      { name: 'Sahati Link', label: 'تطبيق رعاية صحية', text: 'يحجز المريض ويراسل طبيبه ويراه عبر فيديو آمن.', result: 'مواعيد فائتة أقل بنسبة 35٪', image: 'project-healthcare' },
      { name: 'Nexora Market', label: 'منصة تجارة إلكترونية', text: 'متجر سريع بمخزون مباشر ودفع بسيط.', result: 'تحميل أسرع بنسبة 40٪', image: 'project-commerce' },
      { name: 'Skyline Enterprises', label: 'نظام CRM بالذكاء الاصطناعي', text: 'يرتب العملاء المحتملين ويصيغ الرسائل ويلخص المستندات لفريق المبيعات.', result: 'صفقات مكتملة أكثر بنسبة 38٪', image: 'service-systems' },
      { name: 'EduNova Academy', label: 'تعليم إلكتروني', text: 'دروس فيديو وواجبات واختبارات مراقبة عبر الإنترنت.', result: 'أكثر من 4,000 طالب في الشهر الأول', image: 'project-education' },
      { name: 'PlayUp', label: 'موقع وتطبيق رياضي', text: 'ابحث عن مباراة واحجز ملعبًا وانضم إلى البطولات في عمّان.', result: 'موقع وتطبيق جوال', image: 'project-playup', link: 'https://play-up.fit' },
      { name: 'SD13', label: 'منصة أكاديمية', text: 'موقع سريع وخلفه نظام إدارة متكامل.', result: 'تسجيل إلكتروني أكثر بنسبة 45٪', image: 'project-sd13', link: 'https://www.sd13sportsacademy.com' },
      { name: 'PulseMetrics', label: 'تحليلات التواصل الاجتماعي', text: 'الوصول والتفاعل ونتائج المحتوى في لوحة واحدة مباشرة.', result: 'وقت التقارير أقل بنسبة 70٪', image: 'project-analytics' },
      { name: 'FlexMotion Fitness', label: 'موقع وتطبيق نادٍ رياضي', text: 'حجز الحصص والاشتراكات وخطط التمرين الشخصية.', result: 'حجوزات أكثر بنسبة 52٪', image: 'project-fitness' },
    ],
  },
  sectors: {
    title: 'كل القطاعات. بطريقة عملك.',
    items: [
      { name: 'الرياضة واللياقة', text: 'أكاديميات وأندية وحجوزات واشتراكات' },
      { name: 'الرعاية الصحية', text: 'مواعيد ورسائل المرضى وزيارات بالفيديو' },
      { name: 'التجزئة والتجارة الإلكترونية', text: 'متاجر ومخزون ودفع' },
      { name: 'التعليم', text: 'دورات واختبارات وبوابات للطلاب' },
      { name: 'العقارات', text: 'عروض واستفسارات وبوابات للمستأجرين' },
      { name: 'المطاعم والفنادق', text: 'طلبات وحجوزات وبرامج ولاء' },
      { name: 'الخدمات اللوجستية', text: 'تتبّع وسائقون وتوزيع' },
      { name: 'الخدمات المهنية', text: 'إدارة عملاء ومستندات وتقارير' },
    ],
    other: { name: 'قطاع آخر؟', text: 'أخبرنا كيف تعمل ونبني حول طريقتك.' },
  },
  services: {
    title: 'ماذا نبني؟',
    items: [
      { name: 'المواقع', text: 'مواقع شركات ومتاجر وبوابات عملاء، سريعة وخطوتها التالية واضحة.', tech: 'Next.js, React, WordPress' },
      { name: 'تطبيقات الجوال', text: 'تطبيقات آيفون وأندرويد للحجوزات والمجتمعات والعمل اليومي.', tech: 'Flutter, React Native, Swift, Kotlin' },
      { name: 'أنظمة الأعمال', text: 'التشغيل والمالية والإدارة في مكان واحد آمن، مع تقارير يستفيد منها فريقك.', tech: 'Node.js, PostgreSQL, AWS' },
    ],
    stepsTitle: 'كيف نعمل',
    steps: [
      { name: 'نفهم', text: 'نتعرف على طريقة عملك ونتفق على ما سنبنيه.' },
      { name: 'نصمم ونبني', text: 'ترى شاشات حقيقية مبكرًا وتجرّب كل جزء عندما يجهز.' },
      { name: 'نطلق ونطوّر', text: 'ننشر المنتج ونعتني به ونحسّنه معك.' },
    ],
  },
  film: { title: 'نحن في 30 ثانية.', play: 'شغّل الفيلم' },
  quotes: {
    title: 'ماذا يقول عملاؤنا.',
    items: [
      { text: 'غيّرت Creative Networks حضورنا الرقمي. اهتمامهم بالتفاصيل والتزامهم بالجودة واضح في كل خطوة، وقدّم الفريق أكثر مما توقعنا.', name: 'Samer Nino', role: 'Infinity Sports' },
      { text: 'كان العمل مع Creative Networks نقطة تحول. فهموا رؤيتنا وحولوها إلى واقع بحلول مبتكرة وتنفيذ متقن.', name: 'Sam Daghlas', role: 'SD13' },
    ],
  },
  contact: {
    title: 'ما خطوتك القادمة؟',
    text: 'أخبرنا بما تحتاج، ونرد عليك بأسئلة وأفكار وخطوة تالية واضحة.',
    whatsapp: 'راسلنا على واتساب',
    name: 'الاسم', phone: 'رقم الهاتف', email: 'البريد الإلكتروني', message: 'ماذا تريد أن تبني؟ (اختياري)',
    send: 'أرسل الرسالة', sending: 'جاري الإرسال...',
    ok: 'وصلتنا رسالتك، وسنتواصل معك قريبًا.',
    fail: 'لم تُرسل رسالتك. حاول مرة أخرى أو راسلنا على واتساب.',
  },
  footer: { place: 'عمّان، الأردن', line: 'مواقع وتطبيقات وأنظمة أعمال، من الشرق الأوسط إلى أوروبا.', rights: 'جميع الحقوق محفوظة.' },
}

export const site: Record<Lang, Copy> = { en, ar }
