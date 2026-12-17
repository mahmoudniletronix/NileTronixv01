import { SolutionItem, SolutionsSectionCopy } from '../models/solution.model';

export const SOLUTIONS_SECTION_COPY: SolutionsSectionCopy = {
  eyebrow: {
    en: 'OUR SOLUTIONS',
    ar: 'حلولنا',
  },
  headline: {
    en: 'Complete Operational Solutions.',
    ar: 'حلول تشغيلية متكاملة.',
  },
  supportingText: {
    en: 'Technology built around the way your business operates.',
    ar: 'تكنولوجيا مُصممة لتتوافق مع أسلوب تشغيل أعمالك.',
  },
  exploreCta: {
    en: 'Explore Solution',
    ar: 'استكشف الحل',
  },
  prevScreenshot: {
    en: 'Previous screen',
    ar: 'الشاشة السابقة',
  },
  nextScreenshot: {
    en: 'Next screen',
    ar: 'الشاشة التالية',
  },
  openFullscreen: {
    en: 'View full-size screen',
    ar: 'عرض الشاشة بالحجم الكامل',
  },
  closeFullscreen: {
    en: 'Close full-size viewer',
    ar: 'إغلاق العرض الكامل',
  },
  capabilitiesHeading: {
    en: 'Core capabilities',
    ar: 'القدرات الأساسية',
  },
  tablistLabel: {
    en: 'Niletronix enterprise solutions',
    ar: 'حلول نايلترونيكس المؤسسية',
  },
  galleryLabel: {
    en: 'Product interface gallery',
    ar: 'معرض واجهات النظام',
  },
  placeholderNotice: {
    en: 'Solution detail page placeholder — full technical specifications and deployment documentation will be added in the next phase.',
    ar: 'صفحة مبدئية لتفاصيل الحل — سيتم إضافة المواصفات الفنية الكاملة وتفاصيل التشغيل في المرحلة القادمة.',
  },
  backToSolutions: {
    en: 'Back to Our Solutions',
    ar: 'العودة إلى حلولنا',
  },
};

export const SOLUTIONS_CATALOG: readonly SolutionItem[] = [
  {
    slug: 'queue-management',
    route: '/solutions/queue-management',
    productCode: { en: 'Q-Control', ar: 'Q-Control' },
    navLabel: {
      en: 'Queue Management',
      ar: 'إدارة الانتظار',
    },
    title: {
      en: 'Q-Control Queue Management & Customer Calling System',
      ar: 'نظام إدارة الانتظار واستدعاء العملاء Q-Control',
    },
    valueStatement: {
      en: 'Queue management and customer & patient calling system for hospitals and banks in Egypt: ticket kiosks, calling displays with voice announcements, multi-branch control and HIS integration.',
      ar: 'نظام إدارة الانتظار واستدعاء العملاء واستدعاء المرضى للمستشفيات والبنوك في مصر: كيوسك تذاكر، وشاشات استدعاء ونداء صوتي لكل شباك أو عيادة، وإدارة مركزية للفروع وتكامل مع HIS.',
    },
    capabilities: [
      {
        en: 'Real-time main hall and individual service-window digital calling displays',
        ar: 'شاشات نداء رقمية لحظية للصالة الرئيسية ولكل شباك أو عيادة خدمة',
      },
      {
        en: 'Multi-branch, service category, and counter terminal administration',
        ar: 'إدارة مركزية للفروع وفئات الخدمات ونقاط تقديم الخدمة',
      },
      {
        en: 'Role-based operational console with Arabic and English interface support',
        ar: 'لوحة تحكم تشغيلية بصلاحيات متعددة ودعم كامل للغتين العربية والإنجليزية',
      },
    ],
    specs: [
      {
        label: { en: 'Deployment Model', ar: 'نموذج التشغيل' },
        value: {
          en: 'On-Premises / Hybrid Multi-Branch',
          ar: 'محلي داخل المنشأة / هجين متعدد الفروع',
        },
      },
      {
        label: { en: 'Client Interfaces', ar: 'واجهات التشغيل' },
        value: {
          en: 'Touch Kiosks, LCD & LED Signage, Teller Terminals',
          ar: 'أجهزة كيوسك لمس، شاشات LCD وLED، وحدات شباك',
        },
      },
      {
        label: { en: 'Localization', ar: 'دعم اللغات' },
        value: {
          en: 'Native Arabic (RTL) & English + Voice Calling',
          ar: 'عربي (RTL) وإنجليزي أصيل + نداء صوتي',
        },
      },
      {
        label: { en: 'Integration', ar: 'التكامل البرمجي' },
        value: {
          en: 'REST APIs, HIS / Core Banking & CRM Webhooks',
          ar: 'واجهات REST API والتكامل مع أنظمة المستشفيات والبنوك',
        },
      },
    ],
    architectureSteps: [
      {
        phase: { en: '01 · Arrival & Ticketing', ar: '01 · الاستقبال وإصدار التذاكر' },
        title: {
          en: 'Self-Service Intake & Priority Routing',
          ar: 'استقبال ذاتي وتوجيه ذكي للأولويات',
        },
        detail: {
          en: 'Visitors select services on floor kiosks or pre-book digitally, automatically routing VIP, priority, and standard tickets to the right queue.',
          ar: 'يختار الزائر الخدمة من كيوسك الخدمة الذاتية ليتم توجيه التذكرة تلقائياً إلى المسار المناسب وفق قواعد الأولوية.',
        },
      },
      {
        phase: { en: '02 · Service Execution', ar: '02 · الاستدعاء وتقديم الخدمة' },
        title: {
          en: 'Synchronized Audio-Visual Calling',
          ar: 'نداء صوتي ومرئي متزامن عبر الشاشات',
        },
        detail: {
          en: 'Counter staff call, transfer, or hold tickets via hardware keypads or web terminals while hallway LCD/LED displays update instantaneously.',
          ar: 'يتحكم موظف الشباك في الاستدعاء والتحويل عبر وحدة التحكم أو البوابة بينما تتحدث شاشات الصالة والنداء الصوتي لحظياً.',
        },
      },
      {
        phase: { en: '03 · Operational Governance', ar: '03 · المراقبة وتحليل الأداء' },
        title: {
          en: 'Live SLA & Branch Performance Analytics',
          ar: 'متابعة لحظية لأوقات الانتظار ومستوى الخدمة',
        },
        detail: {
          en: 'Supervisors monitor wait-time thresholds, counter utilization, and peak demand trends across every floor and branch from one portal.',
          ar: 'يراقب المشرفون متوسط أوقات الانتظار وكفاءة الشبابيك وساعات الذروة عبر جميع الأقسام والفروع من لوحة واحدة.',
        },
      },
    ],
    hardwareEcosystem: [
      {
        code: 'Q-KIOSK AIO',
        name: { en: 'Curved Floor Ticketing Kiosk', ar: 'كيوسك إصدار تذاكر أرضي منحني' },
        role: {
          en: '21.5" capacitive touch + 80mm thermal ticket printer',
          ar: 'شاشة لمس 21.5 بوصة + طابعة تذاكر حرارية 80 مم',
        },
      },
      {
        code: 'LCD-DUAL',
        name: { en: 'Ceiling Dual-Zone LCD Display', ar: 'شاشة LCD سقفية ثنائية العرض' },
        role: {
          en: 'Waiting hall ticket calling & media signage',
          ar: 'عرض أرقام الانتظار والرسائل الإرشادية في الصالات',
        },
      },
      {
        code: 'QCT-101',
        name: { en: 'Counter Calling Terminal', ar: 'وحدة استدعاء للشباك QCT-101' },
        role: {
          en: 'Dedicated tactile keypad for rapid teller control',
          ar: 'لوحة مفاتيح عملية للتحكم السريع في التذاكر',
        },
      },
      {
        code: 'LED-4D',
        name: { en: '4-Digit LED Counter Display', ar: 'شاشة LED رقمية فوق الشباك' },
        role: {
          en: 'High-visibility counter number & directional arrow',
          ar: 'إظهار واضح لرقم التذكرة واتجاه الشباك',
        },
      },
    ],
    sectors: [
      { en: 'Hospitals & Medical Centers', ar: 'المستشفيات والمراكز الطبية' },
      { en: 'Banking & Financial Branches', ar: 'البنوك والفروع المصرفية' },
      { en: 'Government Service Centers', ar: 'مراكز الخدمات الحكومية' },
      { en: 'Telecom & Customer Hubs', ar: 'مراكز الاتصالات وخدمة العملاء' },
    ],
    faq: [
      {
        question: {
          en: 'What is the Niletronix QSYS queue system?',
          ar: 'ما هو نظام الكيو QSYS من نايلترونيكس؟',
        },
        answer: {
          en: 'QSYS is the Q-Control queue system by Niletronix, a complete queue system in Egypt that combines a self-service ticket kiosk, calling display screens with voice announcements and counter terminals, all managed from one central dashboard.',
          ar: 'نظام الكيو QSYS هو نظام Q-Control من نايلترونيكس، وهو نظام انتظار متكامل في مصر يجمع بين كيوسك حجز تذاكر للخدمة الذاتية، وشاشات استدعاء بالصوت، وجهاز طابور عند كل شباك، مع إدارة مركزية من لوحة تحكم واحدة.',
        },
      },
      {
        question: {
          en: 'Do you provide a hospital queue system and a patient calling system for clinics?',
          ar: 'هل يوجد نظام انتظار للمستشفيات ونظام استدعاء المرضى للعيادات؟',
        },
        answer: {
          en: 'Yes. Q-Control runs as a hospital queue system and a patient calling system for clinics, with doctor and clinic routing, integration with the hospital information system (HIS) and an optional link to the NCare nurse call system.',
          ar: 'نعم، يعمل Q-Control كنظام انتظار للمستشفيات ونظام استدعاء المرضى للعيادات، مع توجيه المريض للطبيب والعيادة المناسبة، والربط مع نظام معلومات المستشفى HIS، وإمكانية الربط مع نظام استدعاء التمريض NCare.',
        },
      },
      {
        question: {
          en: 'Is there a queue management and customer calling system for banks?',
          ar: 'هل يوجد نظام طوابير ونظام استدعاء العملاء للبنوك؟',
        },
        answer: {
          en: 'Yes. Banks use Q-Control as a queue management and customer calling system for branches: customers take a ticket from the queue kiosk, wait for their number on the calling display screens and are served by service type, with multi-branch reports for management.',
          ar: 'نعم، تستخدم البنوك Q-Control كنظام طوابير ونظام استدعاء العملاء للفروع: العميل يسحب تذكرة من الكيوسك، وينتظر رقمه على شاشات الاستدعاء، ويُخدم حسب نوع الخدمة، مع تقارير لكل الفروع للإدارة.',
        },
      },
      {
        question: {
          en: 'What is the difference between a numbering system and a full queue (Q) system?',
          ar: 'ما الفرق بين أي نظام دور تقليدي ونظام الكيو المتكامل؟',
        },
        answer: {
          en: 'A basic numbering system only prints a number. A full queue system adds the kiosk, smart routing between services, voice calling, waiting-time statistics and customer feedback, so the whole waiting area is managed and measured.',
          ar: 'أي نظام دور تقليدي يطبع رقماً فقط، أما نظام الكيو الكامل فيضيف الكيوسك، والتوجيه الذكي بين الخدمات، والاستدعاء الصوتي، وإحصائيات وقت الانتظار، وقياس رضا العملاء، فتتم إدارة صالة الانتظار كلها وقياس أدائها.',
        },
      },
    ],
    screenshots: [
      {
        id: 'q-main-display',
        src: 'solutions/queue-management/display-v2.webp',
        width: 1440,
        height: 900,
        addressBar: 'q-control / display / main',
        alt: {
          en: 'Q-Control main waiting hall digital queue display showing active ticket numbers and clinic assignments.',
          ar: 'شاشة النداء الرئيسية لنظام Q-Control تعرض أرقام التذاكر النشطة وتوزيع العيادات والشبابيك.',
        },
        caption: {
          en: 'Hall Display — live ticket routing across clinics and service counters.',
          ar: 'شاشة الصالة — عرض لحظي لأرقام التذاكر وتوجيهها إلى العيادات والشبابيك.',
        },
      },
      {
        id: 'q-window-display',
        src: 'solutions/queue-management/window-display-v2.webp',
        width: 1440,
        height: 900,
        addressBar: 'q-control / display / window',
        alt: {
          en: 'Q-Control dedicated service window calling screen displaying current ticket number and active service status.',
          ar: 'شاشة شباك الخدمة في نظام Q-Control تعرض رقم التذكرة الحالي وحالة تقديم الخدمة.',
        },
        caption: {
          en: 'Window Display — clear active-ticket indicator mounted above each clinic or counter.',
          ar: 'شاشة الشباك — عرض واضح لرقم التذكرة الجاري خدمتها فوق كل عيادة أو شباك.',
        },
      },
      {
        id: 'q-portal',
        src: 'solutions/queue-management/portal.webp',
        width: 1440,
        height: 900,
        addressBar: 'q-control / auth / login',
        alt: {
          en: 'Q-Control central management portal sign-in interface with bilingual switcher.',
          ar: 'واجهة الدخول إلى لوحة التحكم المركزية لنظام Q-Control مع دعم تبديل اللغة.',
        },
        caption: {
          en: 'Admin Console — unified access for branch supervisors and system administrators.',
          ar: 'لوحة التحكم — وصول موحّد لمشرفي الفروع ومديري النظام.',
        },
      },
    ],
  },
  {
    slug: 'parking-management',
    route: '/solutions/parking-management',
    productCode: { en: 'NPark', ar: 'NPark' },
    navLabel: {
      en: 'Parking Management',
      ar: 'إدارة المواقف',
    },
    title: {
      en: 'NPark Smart Parking Management',
      ar: 'نظام إدارة مواقف السيارات NPark',
    },
    valueStatement: {
      en: 'End-to-end vehicle entry, exit, ticketing, and tariff control engineered for high-volume commercial and hospital parking facilities.',
      ar: 'إدارة متكاملة لدخول وخروج المركبات، وإصدار التذاكر، والتعريفات للمواقف التجارية والمستشفيات.',
    },
    capabilities: [
      {
        en: 'Dedicated entrance and exit gate cashier workflows with integrated ticket printing',
        ar: 'مسارات عمل مخصصة لبوابات الدخول والخروج مع طباعة التذاكر آلياً',
      },
      {
        en: 'Configurable parking tariffs, visitor passes, and role-based shift management',
        ar: 'إعداد مرن لتعريفات الوقوف وتصاريح الزوار وإدارة الورديات حسب الصلاحيات',
      },
      {
        en: 'Operational overview and real-time revenue and occupancy reporting',
        ar: 'لوحة متابعة تشغيلية وتقارير لحظية للإشغال والإيرادات',
      },
    ],
    specs: [
      {
        label: { en: 'Deployment Model', ar: 'نموذج التشغيل' },
        value: {
          en: 'High-Availability Local Server + Gate Edge',
          ar: 'خادم محلي عالي الاعتمادية + متحكمات بوابات',
        },
      },
      {
        label: { en: 'Access Modes', ar: 'وسائل الدخول' },
        value: {
          en: 'Barcode Tickets, RFID Subscriptions & LPR',
          ar: 'تذاكر باركود، اشتراكات RFID، وقراءة لوحات',
        },
      },
      {
        label: { en: 'Revenue Control', ar: 'إدارة التحصيل' },
        value: {
          en: 'Tiered Tariffs, Grace Periods & Shift Audits',
          ar: 'تعريفات مرنة، فترات سماح، وإقفال ورديات',
        },
      },
      {
        label: { en: 'Security', ar: 'الأمان والصلاحيات' },
        value: {
          en: 'Role-Based Access for Cashiers & Supervisors',
          ar: 'صلاحيات متعددة للمحصلين والمشرفين والإدارة',
        },
      },
    ],
    architectureSteps: [
      {
        phase: { en: '01 · Gate Entry', ar: '01 · بوابة الدخول' },
        title: {
          en: 'Automated Ticket & Plate Capture',
          ar: 'إصدار تذكرة وتوثيق المركبة تلقائياً',
        },
        detail: {
          en: 'Vehicle loop detectors trigger barcode ticket dispensing or RFID/ANPR verification before opening the entry barrier.',
          ar: 'تستشعر حساسات المركبة الوصول وتُصدر تذكرة باركود أو تتحقق من الاشتراك واللوحة قبل فتح الحاجز تلقائياً.',
        },
      },
      {
        phase: { en: '02 · Tariff & Settlement', ar: '02 · الاحتساب والتحصيل' },
        title: {
          en: 'Dynamic Tariff Calculation & Cashier POS',
          ar: 'احتساب آلي للتعريفة ونقاط تحصيل مراقبة',
        },
        detail: {
          en: 'Calculates stay duration, validations, and subscription rules with instant receipt printing and tamper-resistant shift logs.',
          ar: 'يحسب مدة الوقوف والخصومات والاشتراكات بدقة مع طباعة إيصالات فورية وسجلات ورديات محمية من التلاعب.',
        },
      },
      {
        phase: { en: '03 · Occupancy & Audit', ar: '03 · الإشغال والتدقيق' },
        title: {
          en: 'Live Capacity & Revenue Reconciliation',
          ar: 'مراقبة لحظية للإشغال ومطابقة الإيرادات',
        },
        detail: {
          en: 'Centralized dashboard tracks real-time bay occupancy, barrier health, manual overrides, and daily financial summaries.',
          ar: 'لوحة مركزية تتابع نسبة الإشغال اللحظية وحالة البوابات والفتح اليدوي والتقارير المالية اليومية.',
        },
      },
    ],
    hardwareEcosystem: [
      {
        code: 'NP-GATE',
        name: { en: 'High-Speed Parking Barrier', ar: 'حاجز سيارات أوتوماتيكي سريع' },
        role: {
          en: 'Continuous-duty motor with safety loop & photocell',
          ar: 'محرك للخدمة الشاقة مع حساس أمان ومانع إغلاق',
        },
      },
      {
        code: 'NP-DISP',
        name: { en: 'Entry Ticket Dispenser', ar: 'عمود إصدار تذاكر الدخول' },
        role: {
          en: 'Weatherproof enclosure with barcode & intercom',
          ar: 'هيكل خارجي مقاوم للعوامل الجوية مع إنتركوم',
        },
      },
      {
        code: 'NP-LPR',
        name: { en: 'ANPR / LPR Camera Unit', ar: 'كاميرا قراءة لوحات المركبات' },
        role: {
          en: 'Automated plate recognition for subscribers & audit',
          ar: 'تعرف تلقائي على اللوحات للمشتركين والتوثيق',
        },
      },
      {
        code: 'NP-POS',
        name: { en: 'Cashier & Exit Validation Unit', ar: 'محطة التحصيل والتحقق عند الخروج' },
        role: {
          en: 'Barcode scanner, thermal receipt printer & barrier relay',
          ar: 'قارئ باركود وطابعة إيصالات وربط مباشر بالبوابة',
        },
      },
    ],
    sectors: [
      { en: 'Shopping Malls & Commercial Hubs', ar: 'المولات والمجمعات التجارية' },
      { en: 'Hospitals & Medical Campuses', ar: 'المستشفيات والمدن الطبية' },
      { en: 'Business Parks & Corporate Towers', ar: 'الأبراج الإدارية ومجمعات الأعمال' },
      { en: 'Airports & Public Garages', ar: 'المطارات والجراجات العامة' },
    ],
    faq: [
      {
        question: {
          en: 'What does the NPark smart parking system include?',
          ar: 'ماذا يشمل نظام الجراج الذكي NPark؟',
        },
        answer: {
          en: 'NPark is a smart parking system for hospitals, malls and commercial buildings: parking barrier gates at entry and exit, ticket dispensers and pay stations, license plate recognition, subscriber cards and real-time occupancy reports.',
          ar: 'NPark هو نظام جراج ذكي للمستشفيات والمولات والمباني التجارية، ويشمل بوابات مواقف عند الدخول والخروج، وماكينات إصدار التذاكر والدفع، والتعرف على لوحات السيارات، وكروت المشتركين، وتقارير الإشغال لحظة بلحظة.',
        },
      },
      {
        question: {
          en: 'Can NPark work with existing parking barrier gates?',
          ar: 'هل يمكن تشغيل NPark مع بوابات المواقف الموجودة؟',
        },
        answer: {
          en: 'In most sites, yes. Our team surveys the existing parking barrier gates and loop detectors and connects them to NPark, or supplies new gates where needed.',
          ar: 'في أغلب المواقع نعم، يقوم فريقنا بمعاينة بوابات المواقف والحساسات الموجودة وربطها بنظام NPark، أو توريد بوابات جديدة عند الحاجة.',
        },
      },
    ],
    screenshots: [
      {
        id: 'npark-portal',
        src: 'solutions/parking-management/overview.webp',
        width: 1440,
        height: 900,
        addressBar: 'npark / portal',
        alt: {
          en: 'NPark parking management platform portal highlighting vehicle entry/exit, parking control, and live reporting.',
          ar: 'بوابة منصة NPark لإدارة مواقف السيارات وتنظيم الدخول والخروج والتقارير اللحظية.',
        },
        caption: {
          en: 'NPark Management Portal — role-protected gateway for gate cashiers, supervisors, and administrators.',
          ar: 'بوابة إدارة NPark — نقطة دخول آمنة لمشغلي البوابات والمشرفين ومديري المواقف.',
        },
      },
    ],
  },
  {
    slug: 'customer-feedback',
    route: '/solutions/customer-feedback',
    productCode: { en: 'Feedback & Surveys', ar: 'استبيانات العملاء' },
    navLabel: {
      en: 'Customer Feedback',
      ar: 'استبيانات ورضا العملاء',
    },
    title: {
      en: 'Customer Feedback & Survey Platform',
      ar: 'منصة قياس رضا العملاء والاستبيانات',
    },
    valueStatement: {
      en: 'Enterprise survey authoring, anonymous point-of-service collection, and multi-branch satisfaction analytics for service organizations.',
      ar: 'تصميم الاستبيانات المؤسسية، وجمع آراء المستفيدين الفوري، وتحليل مؤشرات الرضا عبر الفروع والأقسام.',
    },
    capabilities: [
      {
        en: 'Hierarchical conditional survey builder supporting global and branch-specific templates',
        ar: 'منشئ استبيانات هرمي بشروط ذكية يدعم النماذج العامة ونماذج الفروع',
      },
      {
        en: 'Unified executive and branch dashboards tracking satisfaction scores and critical complaints',
        ar: 'لوحات تحكم موحّدة للإدارة العليا والفروع لمتابعة نسب الرضا والشكاوى الحرجة',
      },
      {
        en: 'Bilingual PDF and Excel analytical report export across custom date ranges and departments',
        ar: 'تصدير تقارير تحليلية بصيغتي PDF وExcel باللغتين حسب الفترات والأقسام',
      },
    ],
    specs: [
      {
        label: { en: 'Survey Channels', ar: 'قنوات جمع الآراء' },
        value: {
          en: 'Counter Tablets, QR Posters, Web & Anonymous Links',
          ar: 'أجهزة تابلت، رموز QR، وروابط ويب مجهولة',
        },
      },
      {
        label: { en: 'Question Engine', ar: 'محرك الاستبيانات' },
        value: {
          en: 'CSAT, NPS, Star Ratings, Multiple Choice & Free Text',
          ar: 'مؤشرات CSAT وNPS، تقييم نجوم، واختيارات متعددة',
        },
      },
      {
        label: { en: 'Hierarchy Scope', ar: 'نطاق التغطية' },
        value: {
          en: 'Enterprise, Region, Branch, Department & Staff',
          ar: 'المؤسسة، المنطقة، الفرع، القسم، والموظف',
        },
      },
      {
        label: { en: 'Reporting', ar: 'التقارير والتصدير' },
        value: {
          en: 'Live Dashboards + Bilingual PDF & Excel Exports',
          ar: 'لوحات لحظية + تصدير PDF وExcel باللغتين',
        },
      },
    ],
    architectureSteps: [
      {
        phase: { en: '01 · Survey Design', ar: '01 · تصميم الاستبيان' },
        title: { en: 'Dynamic Bilingual Form Builder', ar: 'منشئ استبيانات مرن باللغتين' },
        detail: {
          en: 'Operations teams compose structured questionnaires with custom rating scales and assign them to specific branches or touchpoints.',
          ar: 'يصمم فريق الجودة استبيانات مخصصة بمقاييس تقييم متعددة ويوزعها على فروع أو نقاط خدمة محددة.',
        },
      },
      {
        phase: { en: '02 · Point-of-Service Capture', ar: '02 · جمع التقييم لحظة الخدمة' },
        title: {
          en: 'Frictionless Kiosk, Tablet & QR Feedback',
          ar: 'تقييم فوري عبر الكيوسك أو التابلت أو QR',
        },
        detail: {
          en: 'Customers complete 15-second surveys right at the counter or via QR code—optionally linked to their Q-Control service ticket.',
          ar: 'يقيّم العميل تجربته في ثوانٍ عند الشباك أو عبر رمز QR مع إمكانية الربط المباشر بتذكرة الانتظار.',
        },
      },
      {
        phase: { en: '03 · Actionable Intelligence', ar: '03 · التحليل واتخاذ القرار' },
        title: {
          en: 'Branch Benchmarking & Executive Exports',
          ar: 'مقارنة الفروع وتقارير الإدارة التنفيذية',
        },
        detail: {
          en: 'Instant CSAT/NPS scorecards surface underperforming touchpoints and export clean management reports in PDF and Excel.',
          ar: 'تعرض لوحات CSAT وNPS نقاط التحسين فوراً مع تصدير تقارير احترافية جاهزة لاجتماعات الإدارة.',
        },
      },
    ],
    hardwareEcosystem: [
      {
        code: 'FB-TAB',
        name: { en: 'Counter Feedback Tablet Stand', ar: 'حامل تابلت تقييم العملاء على الشباك' },
        role: {
          en: 'Tamper-proof desk mount with continuous power',
          ar: 'تثبيت آمن على المكتب مع تغذية كهربائية مستمرة',
        },
      },
      {
        code: 'Q-KIOSK',
        name: { en: 'Integrated Kiosk Survey Mode', ar: 'وضع الاستبيان المدمج بأجهزة الكيوسك' },
        role: {
          en: 'Shared floor kiosk deployment in waiting areas',
          ar: 'تشغيل مباشر على أجهزة كيوسك الخدمة في صالات الانتظار',
        },
      },
      {
        code: 'QR-POINT',
        name: { en: 'Counter & Receipt QR Touchpoints', ar: 'نقاط مسح QR على الشبابيك والتذاكر' },
        role: {
          en: 'Zero-hardware mobile feedback linked to branch ID',
          ar: 'تقييم عبر هاتف العميل مرتبط تلقائياً بالفرع والقسم',
        },
      },
    ],
    sectors: [
      { en: 'Healthcare & Outpatient Clinics', ar: 'المستشفيات والعيادات الخارجية' },
      { en: 'Retail Banking & Insurance', ar: 'البنوك وشركات التأمين' },
      { en: 'Hospitality & Service Chains', ar: 'الفنادق وسلاسل الخدمات' },
      { en: 'Public Sector Citizen Centers', ar: 'مراكز خدمات المواطنين' },
    ],
    faq: [
      {
        question: {
          en: 'What is NSurvey?',
          ar: 'ما هو نظام NSurvey؟',
        },
        answer: {
          en: 'NSurvey is the Niletronix customer satisfaction survey system. Customers rate the service on a tablet or kiosk at the counter, and management sees satisfaction results per branch, service and employee.',
          ar: 'NSurvey هو نظام قياس رضا العملاء من نايلترونيكس، حيث يقيّم العميل الخدمة على تابلت أو كيوسك عند الشباك، وتتابع الإدارة نتائج الرضا لكل فرع وخدمة وموظف.',
        },
      },
      {
        question: {
          en: 'Can the survey system connect to the queue system?',
          ar: 'هل يمكن ربط نظام قياس رضا العملاء بنظام الكيو؟',
        },
        answer: {
          en: 'Yes. When NSurvey is linked to the Q-Control queue system, each rating is tied to the ticket, the counter and the waiting time, so you can see how waiting affects customer satisfaction.',
          ar: 'نعم، عند ربط NSurvey بنظام الكيو Q-Control يرتبط كل تقييم بالتذكرة والشباك ووقت الانتظار، فتعرف تأثير الانتظار على رضا العملاء.',
        },
      },
    ],
    screenshots: [
      {
        id: 'cf-system-dashboard',
        src: 'solutions/customer-feedback/overview.webp',
        width: 1440,
        height: 900,
        addressBar: 'feedback / super-admin / system-dashboard',
        alt: {
          en: 'Customer Feedback executive system dashboard showing satisfaction trends, branch performance, and department activity.',
          ar: 'لوحة النظام الرئيسية لمنصة استبيان العملاء تعرض اتجاهات الرضا وأداء الفروع ونشاط الأقسام.',
        },
        caption: {
          en: 'Executive — cross-branch satisfaction trends, response quality, and department activity.',
          ar: 'لوحة النظام — متابعة اتجاهات الرضا وجودة الردود وأداء الفروع والأقسام.',
        },
      },
      {
        id: 'cf-branch-dashboard',
        src: 'solutions/customer-feedback/branch-dashboard.webp',
        width: 1440,
        height: 900,
        addressBar: 'feedback / branch-admin / dashboard',
        alt: {
          en: 'Unified branch survey dashboard showing protected and anonymous survey response breakdowns and complaint counters.',
          ar: 'لوحة الاستبيانات الموحّدة لإدارة الفرع تعرض توزيع الردود ومؤشرات الشكاوى والرضا.',
        },
        caption: {
          en: 'Branch View — combined analytics for operator-assisted and anonymous public surveys.',
          ar: 'لوحة الفرع — تحليلات مجمّعة لنماذج المشغلين والاستبيانات العامة.',
        },
      },
      {
        id: 'cf-survey-builder',
        src: 'solutions/customer-feedback/survey-builder.webp',
        width: 1440,
        height: 900,
        addressBar: 'feedback / templates / conditional-hierarchy',
        alt: {
          en: 'Conditional survey hierarchy builder mapping follow-up questions to specific satisfaction rating choices.',
          ar: 'منشئ هيكل الأسئلة الشرطية لربط الأسئلة الفرعية بدرجات تقييم محددة.',
        },
        caption: {
          en: 'Survey Builder — branch follow-up questions automatically based on respondent ratings.',
          ar: 'منشئ الاستبيان — توجيه الأسئلة الفرعية تلقائياً بناءً على تقييم المستفيد.',
        },
      },
      {
        id: 'cf-reports',
        src: 'solutions/customer-feedback/analytics.webp',
        width: 1440,
        height: 900,
        addressBar: 'feedback / reports / pdf-excel',
        alt: {
          en: 'PDF and Excel survey reporting screen with date range, threshold, and report language filters.',
          ar: 'شاشة تصدير تقارير PDF وExcel مع فلاتر الفترة الزمنية واللغة وحدود التقييم.',
        },
        caption: {
          en: 'Reports — configurable PDF and Excel exports with bilingual layout control.',
          ar: 'التقارير — تقارير PDF وExcel قابلة للتخصيص باللغتين العربية والإنجليزية.',
        },
      },
      {
        id: 'cf-anonymous-survey',
        src: 'solutions/customer-feedback/anonymous-survey.webp',
        width: 1024,
        height: 508,
        addressBar: 'feedback / public / anonymous-survey',
        alt: {
          en: 'Niletronix standalone anonymous patient feedback and complaints survey interface.',
          ar: 'واجهة استبيان الشكاوى والمقترحات المستقل لقياس رضا العملاء من نايلترونيكس.',
        },
        caption: {
          en: 'Public Survey — streamlined multi-step bilingual feedback collection powered by Niletronix.',
          ar: 'استبيان عام — جمع آراء ومقترحات العملاء بخطوات بسيطة ثنائية اللغة.',
        },
      },
      {
        id: 'cf-branches',
        src: 'solutions/customer-feedback/branches.webp',
        width: 1440,
        height: 900,
        addressBar: 'feedback / super-admin / branches',
        alt: {
          en: 'Multi-branch administration interface managing facility codes, branch managers, and departments.',
          ar: 'واجهة إدارة الفروع والأقسام ومديري الفروع في منصة استبيان العملاء.',
        },
        caption: {
          en: 'Branches — centralized onboarding for facilities, managers, and departments.',
          ar: 'الفروع — تهيئة مركزية للمنشآت ومديري الفروع والأقسام التشغيلية.',
        },
      },
    ],
  },
  {
    slug: 'traffic-management',
    route: '/solutions/traffic-management',
    productCode: { en: 'Traffic Control', ar: 'إدارة المرور' },
    navLabel: {
      en: 'Traffic Management',
      ar: 'إدارة المرور والإشارات',
    },
    title: {
      en: 'Traffic Signal & Corridor Control',
      ar: 'أنظمة التحكم في الإشارات والمرور',
    },
    valueStatement: {
      en: 'Software interfaces for traffic signal controllers, intersection timing templates, and corridor synchronization.',
      ar: 'واجهات برمجية للتحكم في إشارات المرور، وتوقيتات التقاطعات، ومزامنة المسارات المرورية.',
    },
    capabilities: [
      {
        en: 'Dedicated bilingual traffic controller panel for signal configuration and timing control',
        ar: 'لوحة تحكم ثنائية اللغة لإعدادات وحدة التحكم وضبط توقيتات الإشارات المرورية',
      },
      {
        en: 'Intersection signal box monitoring, greenway corridor maps, and point configuration modules',
        ar: 'وحدات مراقبة صناديق الإشارات وخرائط المسار الأخضر وتهيئة نقاط التقاطع',
      },
      {
        en: 'Real-time signal state communication architecture built on SignalR and .NET services',
        ar: 'بنية اتصال لحظية لحالة الإشارات تعتمد على SignalR وخدمات .NET',
      },
    ],
    specs: [
      {
        label: { en: 'Telemetry Stack', ar: 'بنية الاتصال اللحظي' },
        value: {
          en: '.NET Services + SignalR Real-Time State Sync',
          ar: 'خدمات .NET مع مزامنة لحظية عبر SignalR',
        },
      },
      {
        label: { en: 'Control Scope', ar: 'نطاق التحكم' },
        value: {
          en: 'Single Intersections to Multi-Junction Corridors',
          ar: 'من تقاطع مفرد حتى محاور مرورية متكاملة',
        },
      },
      {
        label: { en: 'Operation Modes', ar: 'أوضاع التشغيل' },
        value: {
          en: 'Scheduled Plans, Manual Override & Flashing Safety',
          ar: 'خطط زمنية، تحكم يدوي فوري، ووضع الأمان الوميضي',
        },
      },
      {
        label: { en: 'Diagnostics', ar: 'التشخيص والمراقبة' },
        value: {
          en: 'Live Signal Phase, Lamp Health & Heartbeat Logs',
          ar: 'مراقبة المراحل وحالة الإشارات وسجلات الاتصال',
        },
      },
    ],
    architectureSteps: [
      {
        phase: { en: '01 · Field Controller', ar: '01 · متحكم التقاطع الميداني' },
        title: {
          en: 'Industrial Cabinet & Signal Phase Execution',
          ar: 'كابينة تحكم صناعية وتنفيذ دقيق للمراحل',
        },
        detail: {
          en: 'Field controllers drive traffic light phases with hardware conflict monitoring and fail-safe yellow-flash protection.',
          ar: 'تدير المتحكمات الميدانية مراحل الإشارات مع حماية عتادية ضد التعارض ووضع أمان تلقائي.',
        },
      },
      {
        phase: { en: '02 · Corridor Telemetry', ar: '02 · الربط اللحظي بالمحاور' },
        title: {
          en: 'Low-Latency SignalR Status Streaming',
          ar: 'بث لحظي لحالة التقاطعات عبر SignalR',
        },
        detail: {
          en: 'Every junction streams live countdown timers, phase states, and connectivity heartbeats to the central operations map.',
          ar: 'يرسل كل تقاطع العد التنازلي وحالة الإشارة ونبض الاتصال لحظياً إلى خريطة غرفة العمليات المركزية.',
        },
      },
      {
        phase: { en: '03 · Central Command', ar: '03 · غرفة التحكم المركزية' },
        title: {
          en: 'Geographic Map Control & Emergency Override',
          ar: 'تحكم جغرافي وتدخل فوري لحالات الطوارئ',
        },
        detail: {
          en: 'Traffic operators switch timing plans for rush hours or trigger green-wave overrides directly from the interactive map.',
          ar: 'يبدّل مشغلو المرور خطط التوقيت في ساعات الذروة أو يفعّلون الأولوية الفورية مباشرة من الخريطة التفاعلية.',
        },
      },
    ],
    hardwareEcosystem: [
      {
        code: 'TC-CAB',
        name: {
          en: 'Industrial Traffic Controller Cabinet',
          ar: 'كابينة متحكم إشارات مرور صناعية',
        },
        role: {
          en: 'IP65 outdoor enclosure with conflict monitor & UPS',
          ar: 'كابينة خارجية IP65 مع مراقب تعارض وبطارية احتياطية',
        },
      },
      {
        code: 'TC-LED',
        name: { en: 'High-Luminance LED Signal Heads', ar: 'رؤوس إشارات مرور LED عالية السطوع' },
        role: {
          en: 'Long-life optical modules with countdown timers',
          ar: 'وحدات ضوئية طويلة العمر مع عداد تنازلي رقمي',
        },
      },
      {
        code: 'TC-GW',
        name: { en: 'Field Telemetry Gateway', ar: 'بوابة اتصال ومراقبة ميدانية' },
        role: {
          en: 'Fiber / 4G industrial link to central control server',
          ar: 'ربط صناعي عبر الألياف الضوئية أو 4G بغرفة التحكم',
        },
      },
    ],
    sectors: [
      {
        en: 'Smart Cities & New Urban Communities',
        ar: 'المدن الذكية والمجتمعات العمرانية الجديدة',
      },
      { en: 'Municipal Traffic Authorities', ar: 'إدارات المرور والبلديات' },
      { en: 'Industrial Zones & Logistics Hubs', ar: 'المناطق الصناعية والمراكز اللوجستية' },
      { en: 'Large University & Airport Campuses', ar: 'الحرم الجامعي ومحيط المطارات' },
    ],
    screenshots: [
      {
        id: 'traffic-dashboard-map',
        src: 'solutions/projects/traffic-signal.webp',
        width: 1440,
        height: 900,
        addressBar: 'traffic-signals / map-view / green-way',
        alt: {
          en: 'Niletronix Traffic Signals Dashboard showing interactive intersection map view and greenway corridor control.',
          ar: 'لوحة تحكم إشارات المرور من نايلترونيكس تعرض خريطة التقاطعات التفاعلية والمسار الأخضر.',
        },
        caption: {
          en: 'Corridor Map — interactive intersection monitoring, marker placement, and corridor synchronization.',
          ar: 'خريطة الإشارات — مراقبة التقاطعات التفاعلية ومزامنة المسارات المرورية.',
        },
      },
      {
        id: 'traffic-controller',
        src: 'solutions/traffic-management/controller.webp',
        width: 1440,
        height: 900,
        addressBar: 'traffic-controller / panel',
        alt: {
          en: 'Niletronix Traffic Controller bilingual control panel access interface.',
          ar: 'واجهة الدخول إلى لوحة التحكم في إشارات المرور ثنائية اللغة من نايلترونيكس.',
        },
        caption: {
          en: 'Controller Panel — bilingual configuration gateway for field signal controllers.',
          ar: 'وحدة التحكم — واجهة إعداد ثنائية اللغة لوحدات التحكم الميدانية.',
        },
      },
    ],
  },
  {
    slug: 'security-low-current',
    route: '/solutions/security-low-current',
    productCode: { en: 'AI Vision & Security', ar: 'الرؤية الذكية والأمن' },
    navLabel: {
      en: 'Security & Low Current',
      ar: 'الأمن والتيار الخفيف',
    },
    title: {
      en: 'AI Vision, Security & Low Current Systems',
      ar: 'أنظمة الرؤية الحاسوبية والأمن والتيار الخفيف',
    },
    valueStatement: {
      en: 'Intelligent camera analytics, multi-floor zone mapping, and automated operational alerting for secure enterprise facilities.',
      ar: 'تحليلات ذكية للكاميرات، وخرائط مناطق الطوابق، وتنبيهات تشغيلية آلية لتأمين المنشآت المؤسسية.',
    },
    capabilities: [
      {
        en: 'Multi-site camera catalog, floor-plan polygon zone editor, and spatial occupancy heatmaps',
        ar: 'إدارة الكاميرات والمواقع، ومحرر مضلعات المناطق على مخططات الطوابق والخرائط الحرارية',
      },
      {
        en: 'Configurable security alert rules, incident investigation workspace, and live monitoring',
        ar: 'قواعد تنبيهات أمنية قابلة للتخصيص، ومساحة متابعة للحوادث والمراقبة الحية',
      },
      {
        en: 'Real-time system health telemetry monitoring server readiness, database status, and MQTT streams',
        ar: 'متابعة لحظية لسلامة النظام وجاهزية الخوادم وقواعد البيانات وتدفقات MQTT',
      },
    ],
    specs: [
      {
        label: { en: 'Analytics Engine', ar: 'محرك التحليل الذكي' },
        value: {
          en: 'Real-Time Computer Vision (People, Flow & Dwell)',
          ar: 'رؤية حاسوبية لحظية (عدّ، اتجاه حركة، وزمن بقاء)',
        },
      },
      {
        label: { en: 'Telemetry Pipeline', ar: 'بنية البيانات اللحظية' },
        value: {
          en: 'RTSP Camera Streams + MQTT Event Bus',
          ar: 'بث كاميرات RTSP مع ناقل أحداث لحظي MQTT',
        },
      },
      {
        label: { en: 'Facility Mapping', ar: 'تخطيط المنشأة' },
        value: {
          en: 'Multi-Floor Zones, Entry/Exit Lines & Thresholds',
          ar: 'مناطق متعددة الطوابق وخطوط عبور وحدود تنبيه',
        },
      },
      {
        label: { en: 'System Health', ar: 'مراقبة الجاهزية' },
        value: {
          en: '24/7 Server, Camera, Database & Broker Diagnostics',
          ar: 'مراقبة مستمرة للخوادم والكاميرات وقواعد البيانات',
        },
      },
    ],
    architectureSteps: [
      {
        phase: { en: '01 · Video Ingestion', ar: '01 · استقبال البث المرئي' },
        title: {
          en: 'IP Camera & Zone Geometry Calibration',
          ar: 'ربط كاميرات IP ومعايرة المناطق والخطوط',
        },
        detail: {
          en: 'Connects to existing or new IP/CCTV cameras, defining counting lines, restricted zones, and directional rules per floor.',
          ar: 'يرتبط بكاميرات المراقبة القائمة أو الجديدة مع تحديد خطوط العد والمناطق المحظورة واتجاهات الحركة لكل طابق.',
        },
      },
      {
        phase: { en: '02 · Edge / Server Inference', ar: '02 · التحليل بالذكاء الاصطناعي' },
        title: {
          en: 'Real-Time Detection & MQTT Alerting',
          ar: 'رصد لحظي وإطلاق تنبيهات عبر MQTT',
        },
        detail: {
          en: 'Vision pipelines compute live occupancy, dwell time distributions, and wrong-way violations with sub-second alerting.',
          ar: 'يحسب محرك الرؤية الإشغال اللحظي وتوزيع أوقات البقاء ومخالفات السير العكسي مع تنبيهات فورية.',
        },
      },
      {
        phase: { en: '03 · Unified Command', ar: '03 · غرفة المراقبة والتحليلات' },
        title: {
          en: 'Multi-Floor Live Wall & Health Telemetry',
          ar: 'جدار مراقبة متعدد الطوابق وتشخيص المنظومة',
        },
        detail: {
          en: 'Security and operations teams monitor live feeds, threshold breaches, traffic trends, and infrastructure uptime in one console.',
          ar: 'يتابع فريق الأمن والعمليات البث المباشر والتنبيهات واتجاهات التدفق وجاهزية البنية التحتية من واجهة واحدة.',
        },
      },
    ],
    hardwareEcosystem: [
      {
        code: 'AI-GPU',
        name: { en: 'On-Premises AI Vision Server', ar: 'خادم تحليل رؤية ذكية محلي' },
        role: {
          en: 'Multi-stream GPU inference appliance for private data',
          ar: 'معالجة متعددة الكاميرات داخل المنشأة لخصوصية البيانات',
        },
      },
      {
        code: 'SEC-IPC',
        name: { en: 'Enterprise IP Surveillance Cameras', ar: 'كاميرات مراقبة شبكية مؤسسية' },
        role: {
          en: 'High-dynamic-range indoor/outdoor RTSP streams',
          ar: 'بث عالي الوضوح للمناطق الداخلية والخارجية',
        },
      },
      {
        code: 'LC-NET',
        name: { en: 'Low-Current & PoE Switching Core', ar: 'بنية التيار الخفيف وسويتشات PoE' },
        role: {
          en: 'Redundant fiber backbone, NVR storage & rack power',
          ar: 'شبكة ألياف ضوئية احتياطية وتخزين مركزي ومصادر طاقة',
        },
      },
    ],
    sectors: [
      { en: 'Enterprise Campuses & Headquarters', ar: 'المقار الرئيسية والمجمعات الإدارية' },
      { en: 'Shopping Malls & Retail Venues', ar: 'المولات والمراكز التجارية' },
      { en: 'Hospitals & Restricted Clinical Zones', ar: 'المستشفيات والمناطق الطبية الحساسة' },
      { en: 'Industrial Plants & Warehouses', ar: 'المصانع والمستودعات اللوجستية' },
    ],
    faq: [
      {
        question: {
          en: 'Do you install CCTV surveillance cameras?',
          ar: 'هل تقومون بتركيب كاميرات المراقبة؟',
        },
        answer: {
          en: 'Yes. Niletronix designs and installs CCTV surveillance cameras with AI video analytics, alongside access control, fire alarm and other low current systems for hospitals, banks and commercial buildings.',
          ar: 'نعم، تقوم نايلترونيكس بتصميم وتركيب كاميرات المراقبة مع التحليل الذكي للفيديو، بالإضافة إلى أنظمة التحكم في الدخول وإنذار الحريق وباقي أنظمة التيار الخفيف للمستشفيات والبنوك والمباني التجارية.',
        },
      },
    ],
    screenshots: [
      {
        id: 'vision-zone-analytics',
        src: 'solutions/security-low-current/zone-analytics.webp',
        width: 1440,
        height: 851,
        addressBar: 'ai-vision / zones / zone-01',
        alt: {
          en: 'Niletronix AI Vision zone analytics screen displaying flow comparison charts, movement distribution donut chart, and alert thresholds.',
          ar: 'شاشة تحليلات المنطقة في نظام نايلترونيكس للرؤية الحاسوبية تعرض مقارنة تدفق الحركة وتوزيع الحركات وحدود التنبيه.',
        },
        caption: {
          en: 'Zone Flow — real-time entry, exit, wrong-way breakdown, and configurable alert thresholds per zone.',
          ar: 'تدفق المناطق — مقارنة فورية لحركة الدخول والخروج وعكس السير وتوزيع الحركات وحدود التنبيه.',
        },
      },
      {
        id: 'vision-live-monitoring',
        src: 'solutions/security-low-current/live-monitoring.webp',
        width: 1440,
        height: 1006,
        addressBar: 'ai-vision / live-monitoring',
        alt: {
          en: 'Niletronix AI Vision live monitoring console showing camera performance, status distribution, and real-time zone observation table.',
          ar: 'لوحة المراقبة الحية في نظام نايلترونيكس لتحليلات الكاميرات تعرض أداء الكاميرات والموظفين وجدول مشاهدات المناطق.',
        },
        caption: {
          en: 'Live Monitor — real-time camera health, frame-rate telemetry, staff presence, and per-zone occupancy observations.',
          ar: 'المراقبة الحية — متابعة حالة الكاميرات ومعدل الإطارات وتواجد الموظفين ومشاهدات كل منطقة لحظياً.',
        },
      },
      {
        id: 'vision-traffic-flow',
        src: 'solutions/security-low-current/traffic-flow.webp',
        width: 1440,
        height: 717,
        addressBar: 'ai-vision / analytics / traffic',
        alt: {
          en: 'Niletronix AI Vision traffic analytics dashboard comparing zone entries, gate crossings, and departures.',
          ar: 'لوحة تحليلات حركة المرور في نظام نايلترونيكس تعرض إحصائيات القادمين والمغادرين والدخول والخروج عبر البوابات.',
        },
        caption: {
          en: 'Gate Traffic — comparative inbound and outbound visitor flow across monitored zones and gates.',
          ar: 'حركة البوابات — قياس مقارن لتدفق الزوار عبر البوابات والمناطق المرصودة.',
        },
      },
      {
        id: 'vision-dwell-distribution',
        src: 'solutions/security-low-current/dwell-distribution.webp',
        width: 1440,
        height: 922,
        addressBar: 'ai-vision / analytics / dwell-time',
        alt: {
          en: 'Niletronix AI Vision dwell time distribution view tracking average stay duration and long-stay thresholds.',
          ar: 'شاشة توزيع مدة البقاء في نظام نايلترونيكس لتحليلات الكاميرات تعرض متوسط مدة البقاء وتحليل البقاء الطويل.',
        },
        caption: {
          en: 'Dwell Time — visitor stay-duration analytics with configurable long-stay monitoring per zone.',
          ar: 'مدة البقاء — تحليل متوسط وأطول مدة بقاء للزوار مع رصد حالات البقاء الطويل في كل منطقة.',
        },
      },
      {
        id: 'vision-floors',
        src: 'solutions/security-low-current/floors.webp',
        width: 1440,
        height: 900,
        addressBar: 'ai-vision / floors',
        alt: {
          en: 'Niletronix AI Vision console showing floor polygon zone management and full camera analytics navigation.',
          ar: 'واجهة نظام نايلترونيكس لتحليلات الكاميرات وإدارة مضلعات المناطق والخرائط الحرارية للطوابق.',
        },
        caption: {
          en: 'Floor Plans — polygon zone mapping and heatmap administration per facility floor.',
          ar: 'الطوابق — تخطيط مضلعات المناطق والخرائط الحرارية لكل طابق.',
        },
      },
      {
        id: 'vision-alerts',
        src: 'solutions/security-low-current/alerts.webp',
        width: 1440,
        height: 900,
        addressBar: 'ai-vision / alerts',
        alt: {
          en: 'Niletronix AI Vision security alerts and alert rules management workspace.',
          ar: 'مساحة إدارة التنبيهات الأمنية وقواعد التنبيه في نظام نايلترونيكس لتحليلات الكاميرات.',
        },
        caption: {
          en: 'Alerts — centralized triage for automated camera-analytics events and alert policies.',
          ar: 'التنبيهات — متابعة مركزية لأحداث تحليلات الكاميرات وسياسات التنبيه.',
        },
      },
    ],
  },
];
