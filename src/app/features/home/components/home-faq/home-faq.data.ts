export interface HomeFaqLocalized {
  readonly en: string;
  readonly ar: string;
}

export interface HomeFaqItem {
  readonly id: string;
  readonly number: string;
  readonly question: HomeFaqLocalized;
  readonly answer: HomeFaqLocalized;
}

export const HOME_FAQ_COPY = {
  eyebrow: {
    en: 'Frequently Asked Questions',
    ar: 'الأسئلة الشائعة',
  },
  title: {
    en: 'Key Answers on Niletronix Smart Systems',
    ar: 'إجابات واضحة حول أنظمة نايلترونيكس الذكية',
  },
  lead: {
    en: 'Quick technical overview covering queue management, patient and customer calling, nurse call, self-service kiosks, smart parking, and field deployments in Egypt.',
    ar: 'نظرة سريعة ومباشرة حول أنظمة إدارة الطوابير، واستدعاء العملاء والمرضى، واستدعاء التمريض، وأجهزة الخدمة الذاتية، والمواقف الذكية في مصر.',
  },
  exploreQueueCta: {
    en: 'Explore Q-Control Queue System',
    ar: 'استكشف نظام Q-Control للطوابير',
  },
} as const;

export const HOME_FAQ_ITEMS: readonly HomeFaqItem[] = [
  {
    id: 'qsys-overview',
    number: '01',
    question: {
      en: 'What is the Q-Control (QSYS) queue management system and how does it differ from a basic numbering system?',
      ar: 'ما هو نظام إدارة الطوابير Q-Control (QSYS) وكيف يختلف عن أي نظام دور تقليدي؟',
    },
    answer: {
      en: 'Q-Control (also known as the QSYS queue system) is an integrated queue management and customer calling platform combining a self-service ticket kiosk, counter calling terminals, digital calling display screens with voice announcements, and central branch analytics. Unlike a basic turn-numbering device, it routes visitors dynamically by service type and measures real-time waiting times.',
      ar: 'نظام Q-Control (المعروف أيضاً بنظام الكيو QSYS) هو نظام إدارة طوابير ونظام انتظار متكامل يجمع بين كيوسك حجز تذاكر للخدمة الذاتية (Kiosk)، وجهاز طابور عند كل شباك، وشاشات استدعاء صوتية ورقمية، ولوحة تحكم مركزية. بعكس أي نظام دور تقليدي يكتفي بطباعة رقم فقط، يوفر Q-Control توجيهاً ذكياً للخدمات وإحصائيات فورية لأوقات الانتظار.',
    },
  },
  {
    id: 'hospital-patient-nurse-call',
    number: '02',
    question: {
      en: 'Does Niletronix provide patient calling systems for clinics and nurse call systems for hospitals?',
      ar: 'هل توفر نايلترونيكس نظام استدعاء المرضى للعيادات ونظام استدعاء التمريض للمستشفيات؟',
    },
    answer: {
      en: 'Yes. Q-Control operates as a hospital queue and patient calling system for outpatient clinics, routing patients to doctors and examination rooms with HIS integration. Alongside it, Niletronix delivers the NCare nurse call system for inpatient rooms and ICUs with instant nursing-station alerts and response-time reporting.',
      ar: 'نعم. يعمل Q-Control كنظام استدعاء المرضى ونظام انتظار للمستشفيات والعيادات مع توزيع المرضى على الأطباء وغرف الكشف والربط مع أنظمة إدارة المستشفيات (HIS). كما تقدم نايلترونيكس نظام استدعاء التمريض NCare لغرف المرضى والعناية المركزة مع تنبيهات فورية لمحطات التمريض وتقارير زمن الاستجابة.',
    },
  },
  {
    id: 'banks-customer-calling',
    number: '03',
    question: {
      en: 'How does the customer calling system work for banks, telecom hubs, and government centers?',
      ar: 'كيف يعمل نظام استدعاء العملاء في البنوك ومراكز الخدمة والجهات الحكومية؟',
    },
    answer: {
      en: 'Visitors select their service on a self-service ticket kiosk and follow their turn on waiting-hall and counter calling display screens with bilingual Arabic/English voice announcements. The customer calling system gives branch managers live visibility to reduce waiting times and collect post-service customer feedback.',
      ar: 'يختار العميل الخدمة المطلوبة من كيوسك حجز تذاكر للخدمة الذاتية (Kiosk) ليستلم تذكرة فورية، ثم يتابع دوره عبر شاشات استدعاء الصالة وشاشات الشبابيك مع النداء الصوتي باللغتين العربية والإنجليزية. يتيح نظام استدعاء العملاء للإدارة مراقبة أداء الفروع وتقليل أوقات الانتظار وقياس رضا العملاء بعد انتهاء الخدمة.',
    },
  },
  {
    id: 'kiosk-field-hardware',
    number: '04',
    question: {
      en: 'Does Niletronix supply the field hardware including self-service kiosks and calling displays?',
      ar: 'هل تورّد نايلترونيكس الأجهزة الميدانية مثل كيوسك الخدمة الذاتية وجهاز الطابور وشاشات الاستدعاء؟',
    },
    answer: {
      en: 'Yes. Niletronix delivers turnkey software and field hardware together—including self-service ticketing kiosks, counter calling terminals, LED and digital hall displays—backed by on-site installation, commissioning, staff training, and maintenance SLAs across Egypt.',
      ar: 'نعم، تقدم نايلترونيكس حلاً متكاملاً يشمل البرمجيات والأجهزة الميدانية معاً: أجهزة كيوسك حجز تذاكر والخدمة الذاتية، وجهاز طابور ولوحات استدعاء الشبابيك، وشاشات استدعاء رقمية، بالإضافة إلى التركيب الميداني والتدريب وعقود الصيانة داخل مصر.',
    },
  },
  {
    id: 'parking-security-systems',
    number: '05',
    question: {
      en: 'What other smart systems does Niletronix deliver beyond queue management?',
      ar: 'ما هي الأنظمة الذكية الأخرى التي تقدمها نايلترونيكس بجانب إدارة الطوابير؟',
    },
    answer: {
      en: 'Beyond queue management and nurse call systems, Niletronix engineers the NPark smart parking platform (automated barrier gates, ticketing, tariffs, and guidance), AI video analytics and intelligent security, low-current infrastructure integration, customer feedback surveys, and traffic signal controllers.',
      ar: 'إلى جانب أنظمة إدارة الطوابير واستدعاء التمريض، تطور وتنفذ نايلترونيكس نظام المواقف الذكية NPark (بوابات الدخول الآلي، والتذاكر، والتعريفات، وتوجيه السيارات)، وأنظمة الأمن الذكي بالذكاء الاصطناعي وتحليلات الكاميرات، وتكامل أنظمة التيار الخفيف، ومنصات قياس رضا العملاء وإشارات المرور.',
    },
  },
  {
    id: 'demo-site-survey',
    number: '06',
    question: {
      en: 'How can our organization request a live demo or engineering site survey?',
      ar: 'كيف يمكن طلب عرض تجريبي أو معاينة ميدانية لمشروع جديد؟',
    },
    answer: {
      en: 'Reach out through the consultation form below, WhatsApp sales, or Info@niletronix.com. Our systems engineering team will schedule a live product demo and conduct a site survey to prepare tailored specifications, hardware schedules, and SLA proposals for your facility.',
      ar: 'يمكنك التواصل مباشرة عبر نموذج الاستشارة أسفل الصفحة أو عبر واتساب المبيعات أو البريد الإلكتروني Info@niletronix.com. يقوم فريقنا الهندسي بترتيب عرض تجريبي حي للأنظمة وإجراء معاينة ميدانية لتحديد المواصفات وجدول التوريد والتركيب المناسب لمنشأتك.',
    },
  },
];
