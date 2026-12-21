import { NewsArticle } from '../models/news-article.model';

export const NEWS_LIST_META = {
  en: {
    title: 'News & Guides — Queue Management Systems | Niletronix',
    description:
      'Practical guides and news from Niletronix on queue management systems, ticket kiosks, calling screens, hospital patient calling, and bank branch operations in Egypt.',
  },
  ar: {
    title: 'الأخبار والمقالات — أنظمة إدارة الطوابير | نايلترونيكس',
    description:
      'أدلة ومقالات عملية من نايلترونيكس حول أنظمة إدارة الطوابير، وكيوسك حجز التذاكر، وشاشات الاستدعاء، وأنظمة انتظار المستشفيات والبنوك في مصر.',
  },
} as const;

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    slug: 'what-is-queue-management-system',
    publishedAt: '2026-12-20',
    readingTimeMinutes: 4,
    category: {
      ar: 'دليل نظام الطوابير',
      en: 'Queue Management Guide',
    },
    seoTitle: {
      ar: 'ما هو نظام إدارة الطوابير؟ دليل نظام الانتظار والكيو | نايلترونيكس',
      en: 'What Is a Queue Management System? A Guide to Queuing Systems in Egypt | Niletronix',
    },
    seoDescription: {
      ar: 'تعرّف على نظام إدارة الطوابير (نظام الانتظار أو نظام الدور): كيف يعمل، ومكوناته، وفوائده للمستشفيات والبنوك والجهات الحكومية في مصر.',
      en: 'Learn what a queue management system is, how it works, its components, and how it helps hospitals, banks and government service centres in Egypt cut waiting times.',
    },
    title: {
      ar: 'ما هو نظام إدارة الطوابير؟ ولماذا تحتاجه منشأتك',
      en: 'What is a queue management system, and why does your organisation need one?',
    },
    excerpt: {
      ar: 'في أي منشأة تستقبل عدداً كبيراً من الزوار، مثل مستشفى أو بنك أو مركز خدمة حكومي، يمثّل الانتظار جزءاً أساسياً من تجربة العميل. تعرّف على كيف يعمل نظام الطوابير وفوائده لمنشأتك.',
      en: 'In any place that serves many visitors, such as a hospital, a bank branch or a government service centre, waiting is a big part of the customer experience. Learn how a queuing system solves it.',
    },
    cover: {
      ar: 'news/covers/what-is-queue-management-system-ar.jpg',
      en: 'news/covers/what-is-queue-management-system-en.jpg',
      alt: {
        ar: 'ما هو نظام إدارة الطوابير؟ ولماذا تحتاجه منشأتك — نايلترونيكس',
        en: 'What is a queue management system, and why does your organisation need one? — Niletronix',
      },
      width: 1200,
      height: 630,
    },
    intro: {
      ar: 'في أي منشأة تستقبل عدداً كبيراً من الزوار، مثل مستشفى أو بنك أو مركز خدمة حكومي، يمثّل الانتظار جزءاً أساسياً من تجربة العميل. الطابور العشوائي أمام الشباك يعني زحاماً وخلافات على الدور وضغطاً على الموظفين. هنا يأتي دور نظام إدارة الطوابير.',
      en: 'In any place that serves many visitors, such as a hospital, a bank branch or a government service centre, waiting is a big part of the customer experience. A crowded line at the counter means arguments over who is next and pressure on staff. A queue management system solves this.',
    },
    introImage: {
      src: 'news/images/reception-counters-cleopatra.webp',
      alt: {
        ar: 'شاشات استدعاء فوق شبابيك الاستقبال في مستشفيات كليوباترا',
        en: 'Counter calling displays above reception desks at Cleopatra Hospitals',
      },
      width: 1400,
      height: 788,
    },
    sections: [
      {
        id: 'what-is-qms',
        heading: {
          ar: 'ما هو نظام إدارة الطوابير؟',
          en: 'What is a queue management system?',
        },
        paragraphs: [
          {
            ar: 'نظام إدارة الطوابير، ويُعرف أيضاً بنظام الانتظار أو نظام الدور أو نظام الكيو (QSYS)، هو منظومة تنظّم دخول العملاء أو المرضى إلى الخدمة بالترتيب. بدلاً من الوقوف في صف، يسحب الزائر تذكرة برقم من كيوسك الخدمة الذاتية، ويجلس في صالة الانتظار حتى يظهر رقمه على شاشات الاستدعاء مع نداء صوتي يوجّهه إلى الشباك أو العيادة المحددة.',
            en: 'A queue management system, also called a queuing system, waiting system or QSYS, organises how customers or patients reach the service, in order. Instead of standing in line, the visitor takes a numbered ticket from a self-service kiosk and sits in the waiting area until the number appears on the calling screens, with a voice announcement directing them to the right counter or clinic.',
          },
        ],
      },
      {
        id: 'how-it-works',
        heading: {
          ar: 'كيف يعمل نظام الطوابير خطوة بخطوة؟',
          en: 'How does a queuing system work, step by step?',
        },
        bullets: [
          {
            lead: { ar: 'إصدار التذكرة:', en: 'Ticket:' },
            text: {
              ar: 'يختار الزائر نوع الخدمة من شاشة الكيوسك، فتُطبع له تذكرة برقمه.',
              en: 'the visitor chooses the service on the kiosk screen and gets a numbered ticket.',
            },
          },
          {
            lead: { ar: 'الانتظار:', en: 'Waiting:' },
            text: {
              ar: 'يجلس الزائر في الصالة ويتابع الأرقام على شاشات الاستدعاء.',
              en: 'the visitor sits in the waiting area and follows the numbers on the calling screens.',
            },
          },
          {
            lead: { ar: 'الاستدعاء:', en: 'Calling:' },
            text: {
              ar: 'يضغط الموظف «التالي» من جهاز الطابور، فيظهر الرقم على الشاشات مع نداء صوتي.',
              en: 'the staff member presses Next on the counter unit, and the number appears on the screens with a voice call.',
            },
          },
          {
            lead: { ar: 'تقديم الخدمة:', en: 'Service:' },
            text: {
              ar: 'يتجه الزائر إلى الشباك أو العيادة الظاهرة على الشاشة.',
              en: 'the visitor goes to the counter or clinic shown on the screen.',
            },
          },
          {
            lead: { ar: 'المتابعة:', en: 'Tracking:' },
            text: {
              ar: 'تسجّل لوحة التحكم وقت الانتظار ووقت الخدمة لكل تذكرة.',
              en: 'the dashboard records the waiting time and service time of every ticket.',
            },
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-gobus.webp',
            alt: {
              ar: 'كيوسك حجز تذاكر نظام الطوابير Q-Control في فرع جو باص',
              en: 'Q-Control ticket kiosk at a Go Bus branch',
            },
            width: 1200,
            height: 1600,
          },
        ],
      },
      {
        id: 'benefits',
        heading: {
          ar: 'فوائد نظام الانتظار للمنشأة',
          en: 'Benefits of a queuing system',
        },
        bullets: [
          {
            lead: { ar: 'صالة منظمة:', en: 'An organised waiting area:' },
            text: {
              ar: 'لا زحام أمام الشبابيك ولا خلاف على الدور.',
              en: 'no crowd at the counters and no disputes over turns.',
            },
          },
          {
            lead: { ar: 'وقت انتظار أقل:', en: 'Shorter waits:' },
            text: {
              ar: 'يوزّع النظام العملاء تلقائياً على الشبابيك المتاحة حسب نوع الخدمة والأولوية.',
              en: 'customers are routed automatically to available counters by service type and priority.',
            },
          },
          {
            lead: { ar: 'تجربة أفضل للعميل:', en: 'A better customer experience:' },
            text: {
              ar: 'نداء واضح بالصوت والصورة باللغتين العربية والإنجليزية.',
              en: 'clear visual and voice calls in Arabic and English.',
            },
          },
          {
            lead: { ar: 'قرارات مبنية على أرقام:', en: 'Decisions based on data:' },
            text: {
              ar: 'تقارير عن أوقات الانتظار وساعات الذروة وأداء كل موظف وكل فرع، مع إمكانية تحليلها على Power BI.',
              en: 'reports on waiting times, peak hours and the performance of each employee and branch, with analysis in Power BI.',
            },
          },
          {
            lead: { ar: 'صورة احترافية:', en: 'A professional image:' },
            text: {
              ar: 'أجهزة حديثة تعكس جودة الخدمة من أول لحظة.',
              en: 'modern equipment that reflects the quality of your service from the first moment.',
            },
          },
        ],
        images: [
          {
            src: 'news/images/calling-screen-gobus.webp',
            alt: {
              ar: 'شاشة استدعاء تعرض أرقام التذاكر مع إعلانات المنشأة',
              en: "Calling screen showing ticket numbers alongside the organisation's ads",
            },
            width: 1400,
            height: 1050,
          },
        ],
      },
      {
        id: 'online-booking',
        heading: {
          ar: 'احجز دورك أونلاين قبل الوصول',
          en: 'Book your turn online before you arrive',
        },
        paragraphs: [
          {
            ar: 'لم يعد على العميل أن يصل مبكراً ليضمن دوره. مع خاصية الحجز أونلاين يحجز العميل دوره من الموبايل قبل الوصول، سواء كان في بنك أو مستشفى أو أي منشأة خدمية، ويصل في موعده بدلاً من الانتظار الطويل في الصالة. ويدخل الحجز الأونلاين في نفس قائمة الانتظار مع تذاكر الكيوسك، فيُستدعى العميل على الشاشات بنفس الطريقة.',
            en: 'Customers no longer need to arrive early to secure their place. With online booking, they reserve their turn from their phone before arriving, whether at a bank, a hospital or any other service organisation, and come at their time instead of waiting in the hall. Online bookings join the same queue as kiosk tickets and are called on the screens in the same way.',
          },
        ],
      },
      {
        id: 'q-control-niletronix',
        heading: {
          ar: 'نظام Q-Control من نايلترونيكس',
          en: 'Q-Control by Niletronix',
        },
        paragraphs: [
          {
            ar: 'نظام Q-Control هو نظام إدارة طوابير مصري متكامل من نايلترونيكس، يعمل في المستشفيات والعيادات ومراكز الأشعة والمعامل والبنوك والجهات الحكومية. يجمع النظام كيوسك حجز التذاكر، وشاشات الاستدعاء، وجهاز الطابور عند كل شباك، ولوحة تحكم مركزية لكل الفروع، مع إمكانية الربط بأنظمة المستشفيات HIS.',
            en: 'Q-Control is an integrated, Egyptian-made queue management system from Niletronix, used in hospitals, clinics, radiology centres, laboratories, banks and government entities. It combines a ticket kiosk, calling screens, a counter unit at every desk and a central dashboard for all branches, and can integrate with hospital information systems (HIS).',
          },
        ],
        images: [
          {
            src: 'news/images/ceiling-display-308.webp',
            alt: {
              ar: 'شاشة رقم التذكرة فوق الشباك',
              en: 'Ticket number display above a service counter',
            },
            width: 1400,
            height: 1400,
          },
        ],
      },
    ],
    closingLine: {
      before: { ar: 'تعرّف على ', en: 'Learn more about ' },
      linkText: { ar: 'نظام Q-Control', en: 'Q-Control' },
      after: {
        ar: '، أو تواصل معنا على واتساب لطلب عرض تجريبي.',
        en: ', or contact us on WhatsApp to request a demo.',
      },
      route: '/solutions/queue-management',
    },
    whatsappMessage: {
      ar: 'مرحباً نايلترونيكس، قرأت مقال «ما هو نظام إدارة الطوابير» وأرغب في طلب عرض تجريبي لنظام Q-Control.',
      en: 'Hello Niletronix, I read your guide on queue management systems and would like to request a Q-Control demo.',
    },
  },
  {
    slug: 'queue-system-components',
    publishedAt: '2026-12-20',
    readingTimeMinutes: 5,
    category: {
      ar: 'مكونات المنظومة',
      en: 'System Components',
    },
    seoTitle: {
      ar: 'مكونات نظام الطوابير: كيوسك التذاكر وشاشات الاستدعاء وجهاز الطابور | نايلترونيكس',
      en: 'Queue System Components: Ticket Kiosk, Calling Screens and Counter Units | Niletronix',
    },
    seoDescription: {
      ar: 'دليل لمكونات نظام إدارة الطوابير: كيوسك حجز التذاكر، شاشات الاستدعاء، شاشة الشباك، جهاز الطابور، ولوحة التحكم المركزية، ودور كل منها.',
      en: 'A guide to the parts of a queue management system: ticket kiosk, calling screens, counter display, counter unit, central dashboard, online booking and Power BI reporting.',
    },
    title: {
      ar: 'مكونات نظام الطوابير: من الكيوسك إلى لوحة التحكم',
      en: 'Queue system components: from the kiosk to the dashboard',
    },
    excerpt: {
      ar: 'عند التفكير في تركيب نظام طوابير، من المهم أن تعرف ما الذي ستحصل عليه بالضبط. نظام الانتظار ليس جهازاً واحداً، بل منظومة من الأجهزة والبرمجيات تعمل معاً.',
      en: 'When you plan a queuing system, it helps to know exactly what you are getting. A queue system is not a single device but a set of hardware and software working together.',
    },
    cover: {
      ar: 'news/covers/queue-system-components-ar.jpg',
      en: 'news/covers/queue-system-components-en.jpg',
      alt: {
        ar: 'مكونات نظام الطوابير: من الكيوسك إلى لوحة التحكم — نايلترونيكس',
        en: 'Queue system components: from the kiosk to the dashboard — Niletronix',
      },
      width: 1200,
      height: 630,
    },
    intro: {
      ar: 'عند التفكير في تركيب نظام طوابير، من المهم أن تعرف ما الذي ستحصل عليه بالضبط. نظام الانتظار ليس جهازاً واحداً، بل منظومة من الأجهزة والبرمجيات تعمل معاً. في هذا المقال نشرح كل مكوّن ودوره.',
      en: 'When you plan a queuing system, it helps to know exactly what you are getting. A queue system is not a single device but a set of hardware and software working together. This article explains each part and its role.',
    },
    sections: [
      {
        id: 'ticket-kiosk',
        heading: {
          ar: '1. كيوسك حجز التذاكر',
          en: '1. Ticket kiosk',
        },
        paragraphs: [
          {
            ar: 'نقطة البداية لكل زائر. كيوسك خدمة ذاتية بشاشة لمس 21.5 بوصة وطابعة تذاكر حرارية 80 مم. يختار الزائر الخدمة أو العيادة من الشاشة بالعربي أو الإنجليزي، فيحصل على تذكرة برقمه. يمكن تخصيص شكل الشاشة والخدمات المعروضة لكل فرع.',
            en: 'The starting point for every visitor. A self-service kiosk with a 21.5-inch touch screen and an 80 mm thermal ticket printer. The visitor picks the service or clinic in Arabic or English and receives a numbered ticket. The screen design and the services shown can be customised for each branch.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-cleopatra-ticket.webp',
            alt: {
              ar: 'كيوسك حجز تذاكر بشاشة لمس وطابعة تذاكر حرارية',
              en: 'Touch-screen ticket kiosk with thermal ticket printer',
            },
            width: 1200,
            height: 1600,
          },
        ],
      },
      {
        id: 'calling-screens',
        heading: {
          ar: '2. شاشات الاستدعاء في الصالة',
          en: '2. Calling screens in the waiting area',
        },
        paragraphs: [
          {
            ar: 'شاشات LCD سقفية أو جدارية تعرض الأرقام التي يتم استدعاؤها والشباك أو العيادة المطلوبة، مع نداء صوتي متزامن بالعربي والإنجليزي. يمكن أن تعرض الشاشة أيضاً رسائل إرشادية أو إعلانات المنشأة أثناء الانتظار.',
            en: "Ceiling or wall-mounted LCD screens show the numbers being called and the counter or clinic to go to, with a synchronised voice call in Arabic and English. The screens can also show guidance messages or the organisation's own announcements while people wait.",
          },
        ],
        images: [
          {
            src: 'news/images/calling-screen-aman.webp',
            alt: {
              ar: 'شاشة استدعاء في الصالة تعرض رقم التذكرة والخدمة والشباك',
              en: 'Waiting-hall calling screen showing ticket, service and counter',
            },
            width: 1156,
            height: 868,
          },
        ],
      },
      {
        id: 'service-display',
        heading: {
          ar: '3. شاشة الشباك (Service Display)',
          en: '3. Counter display (Service Display)',
        },
        paragraphs: [
          {
            ar: 'شاشة رقمية LED فوق كل شباك أو على باب كل عيادة، تعرض رقم التذكرة التي تتم خدمتها الآن. يعرف الزائر أين يتجه دون أن يسأل أحداً.',
            en: 'An LED display above every counter or at every clinic door shows the ticket number being served now, so visitors know where to go without asking.',
          },
        ],
        images: [
          {
            src: 'news/images/service-display-counter-1.webp',
            alt: {
              ar: 'شاشة الشباك Service Display فوق شباك الخدمة',
              en: 'Service Display above a service counter',
            },
            width: 1400,
            height: 1400,
          },
        ],
      },
      {
        id: 'counter-unit',
        heading: {
          ar: '4. جهاز الطابور (وحدة الاستدعاء)',
          en: '4. Counter unit',
        },
        paragraphs: [
          {
            ar: 'لوحة مفاتيح عملية عند الموظف (مثل وحدة QCT-101) أو واجهة على كمبيوتره. منها يستدعي الموظف الرقم التالي، أو يعيد النداء، أو يحوّل العميل إلى شباك أو خدمة أخرى.',
            en: "A physical keypad at the employee's desk (such as the QCT-101) or a software panel on their computer. From it the employee calls the next number, repeats a call, or transfers the customer to another counter or service.",
          },
        ],
        images: [
          {
            src: 'news/images/counter-unit-qct-101.webp',
            alt: {
              ar: 'جهاز الطابور QCT-101 لاستدعاء العميل التالي',
              en: 'QCT-101 counter unit for calling the next customer',
            },
            width: 1280,
            height: 1280,
          },
        ],
      },
      {
        id: 'doctor-monitor',
        heading: {
          ar: '5. شاشة متابعة العيادات (Doctor Monitor)',
          en: '5. Doctor Monitor screen',
        },
        paragraphs: [
          {
            ar: 'في المستشفيات، يستخدم مدير الفرع هذه الشاشة لمتابعة حالة كل العيادات لحظياً، ويمكنه استدعاء المريض التالي لأي عيادة عند الحاجة.',
            en: 'In hospitals, the branch manager uses this screen to follow every clinic in real time and can call the next patient for any clinic when needed.',
          },
        ],
        images: [
          {
            src: 'news/images/clinic-screen-ivision.webp',
            alt: {
              ar: 'شاشة عيادة تعرض رقم العيادة ورقم المريض',
              en: 'Clinic screen showing clinic number and patient ticket',
            },
            width: 1400,
            height: 788,
          },
        ],
      },
      {
        id: 'central-dashboard',
        heading: {
          ar: '6. لوحة التحكم المركزية',
          en: '6. Central dashboard',
        },
        paragraphs: [
          {
            ar: 'برنامج إدارة يعمل من المتصفح بصلاحيات متعددة. من خلاله تُضاف الفروع والخدمات والشبابيك، وتُضبط قواعد الأولوية، وتُتابع أوقات الانتظار وتقارير الأداء لكل الفروع من مكان واحد.',
            en: 'Browser-based management software with multiple permission levels. It is where branches, services and counters are set up, priority rules are defined, and waiting times and performance reports for all branches are followed in one place.',
          },
        ],
        boldLeadParagraph: {
          lead: { ar: 'التقارير على Power BI:', en: 'Reporting in Power BI:' },
          text: {
            ar: 'يمكن ربط بيانات النظام بـ Microsoft Power BI، لتحصل الإدارة على لوحات معلومات تفاعلية وتقارير مخصصة عن أوقات الانتظار وأداء الشبابيك والفروع، بجانب تقاريرها الأخرى في نفس المكان.',
            en: "the system's data can be connected to Microsoft Power BI, giving management interactive dashboards and custom reports on waiting times and counter and branch performance, alongside its other reports.",
          },
        },
      },
      {
        id: 'online-booking-component',
        heading: {
          ar: '7. الحجز أونلاين',
          en: '7. Online booking',
        },
        paragraphs: [
          {
            ar: 'إلى جانب الكيوسك، يستطيع العميل حجز دوره أونلاين من الموبايل قبل أن يصل إلى المنشأة. يظهر الحجز في نفس قائمة الانتظار، ويُستدعى صاحبه على شاشات الصالة والشباك مثل أي تذكرة أخرى. الخاصية مناسبة للبنوك والمستشفيات والجهات الحكومية وأي مكان يستقبل عدداً كبيراً من الزوار.',
            en: 'Besides the kiosk, customers can book their turn online from their phone before they arrive. The booking joins the same queue and is called on the hall and counter screens like any other ticket. It suits banks, hospitals, government entities and any place that serves many visitors.',
          },
        ],
      },
      {
        id: 'how-parts-work-together',
        heading: {
          ar: 'كيف تعمل المكونات معاً؟',
          en: 'How the parts work together',
        },
        paragraphs: [
          {
            ar: 'يسحب الزائر التذكرة من الكيوسك، فيظهر رقمه في قائمة الانتظار. عندما يضغط الموظف «التالي» من جهاز الطابور، يظهر الرقم على شاشة الصالة وشاشة الشباك مع نداء صوتي، وتسجّل لوحة التحكم الوقت كاملاً.',
            en: 'The visitor takes a ticket at the kiosk or books online, and joins the queue. When the employee presses Next on the counter unit, the number appears on the hall screen and the counter display with a voice call, and the dashboard records every step.',
          },
        ],
        images: [
          {
            src: 'news/images/ticket-dispenser-ntx-r0108.webp',
            alt: {
              ar: 'جهاز إصدار تذاكر مكتبي بأزرار الخدمات',
              en: 'Desktop ticket dispenser with service buttons',
            },
            width: 1280,
            height: 1280,
          },
        ],
      },
    ],
    closingLine: {
      before: { ar: 'نظام ', en: '' },
      linkText: { ar: 'Q-Control من نايلترونيكس', en: 'Q-Control by Niletronix' },
      after: {
        ar: ' يوفّر كل هذه المكونات من جهة واحدة: التصميم والتوريد والتركيب والتشغيل والدعم الفني.',
        en: ' provides all of these parts from a single provider: design, supply, installation, commissioning and technical support.',
      },
      route: '/solutions/queue-management',
    },
    whatsappMessage: {
      ar: 'مرحباً نايلترونيكس، قرأت مقال «مكونات نظام الطوابير» وأرغب في معرفة تفاصيل الأجهزة والأسعار لنظام Q-Control.',
      en: 'Hello Niletronix, I read your guide on queue system components and would like details on Q-Control hardware and pricing.',
    },
  },
  {
    slug: 'hospital-queue-system',
    publishedAt: '2026-12-20',
    readingTimeMinutes: 5,
    category: {
      ar: 'المستشفيات والعيادات',
      en: 'Healthcare & Clinics',
    },
    seoTitle: {
      ar: 'نظام انتظار للمستشفيات ونظام استدعاء المرضى للعيادات | نايلترونيكس',
      en: 'Hospital Queue System and Patient Calling System for Clinics in Egypt | Niletronix',
    },
    seoDescription: {
      ar: 'كيف ينظّم نظام الانتظار رحلة المريض في المستشفى والعيادات ومراكز الأشعة والمعامل، مع الربط بنظام المستشفى HIS ونظام استدعاء التمريض NCare.',
      en: 'How a hospital queue system organises the patient journey in hospitals, clinics, radiology centres and labs, with HIS integration, online booking and the NCare nurse call system.',
    },
    title: {
      ar: 'نظام انتظار المستشفيات واستدعاء المرضى للعيادات',
      en: 'Hospital queue system and patient calling system for clinics',
    },
    excerpt: {
      ar: 'المستشفى من أكثر الأماكن التي يكون فيها الانتظار مرهقاً: مريض متعب، ومرافق قلق، وعيادات كثيرة. نظام انتظار المستشفيات يحوّل هذه الفوضى إلى رحلة واضحة.',
      en: 'A hospital is one of the most stressful places to wait: tired patients, worried companions, many clinics and different doctors’ schedules. A hospital queue system turns this into a clear journey.',
    },
    cover: {
      ar: 'news/covers/hospital-queue-system-ar.jpg',
      en: 'news/covers/hospital-queue-system-en.jpg',
      alt: {
        ar: 'نظام انتظار المستشفيات واستدعاء المرضى للعيادات — نايلترونيكس',
        en: 'Hospital queue system and patient calling system for clinics — Niletronix',
      },
      width: 1200,
      height: 630,
    },
    intro: {
      ar: 'المستشفى من أكثر الأماكن التي يكون فيها الانتظار مرهقاً: مريض متعب، ومرافق قلق، وعيادات كثيرة، ومواعيد أطباء مختلفة. نظام انتظار المستشفيات يحوّل هذه الفوضى إلى رحلة واضحة يعرف فيها المريض دوره ومكانه.',
      en: "A hospital is one of the most stressful places to wait: tired patients, worried companions, many clinics and different doctors' schedules. A hospital queue system turns this into a clear journey in which every patient knows their turn and where to go.",
    },
    introImage: {
      src: 'news/images/kiosk-cleopatra-tagamoa.webp',
      alt: {
        ar: 'كيوسك حجز تذاكر في مستشفى كليوباترا التجمع',
        en: 'Ticket kiosk at Cleopatra El-Tagamoa Hospital',
      },
      width: 1200,
      height: 1600,
    },
    sections: [
      {
        id: 'patient-calling-workflow',
        heading: {
          ar: 'كيف يعمل نظام استدعاء المرضى؟',
          en: 'How does a patient calling system work?',
        },
        bullets: [
          {
            text: {
              ar: 'يسحب المريض تذكرة للعيادة أو الطبيب من كيوسك الاستقبال.',
              en: 'The patient takes a ticket for the clinic or doctor from the reception kiosk.',
            },
          },
          {
            text: {
              ar: 'يظهر رقمه على شاشة الصالة وعلى شاشة باب العيادة.',
              en: 'The number appears on the waiting-area screen and on the clinic door display.',
            },
          },
          {
            text: {
              ar: 'عند الدور، يستدعيه الطبيب أو الممرضة بضغطة، فيُنادى صوتياً بالعربي والإنجليزي.',
              en: 'When it is their turn, the doctor or nurse calls them with one press, and the number is announced by voice in Arabic and English.',
            },
          },
          {
            text: {
              ar: 'تتابع إدارة الفرع كل العيادات لحظياً من شاشة Doctor Monitor، وتستدعي المريض التالي لأي عيادة عند الحاجة.',
              en: 'Branch management follows every clinic in real time on the Doctor Monitor screen and can call the next patient for any clinic when needed.',
            },
          },
        ],
        images: [
          {
            src: 'news/images/clinic-screen-nile-badrawi.webp',
            alt: {
              ar: 'شاشة عيادة في مستشفى النيل بدراوي',
              en: 'Clinic screen at Nile Badrawi Hospital',
            },
            width: 1156,
            height: 868,
          },
        ],
      },
      {
        id: 'his-integration',
        heading: {
          ar: 'الربط مع نظام معلومات المستشفى HIS',
          en: 'Integration with the hospital information system (HIS)',
        },
        paragraphs: [
          {
            ar: 'أهم ما يميّز نظام الانتظار في المستشفيات هو الربط مع نظام HIS. عند الربط تُربط تذكرة المريض بحجزه والعيادة المطلوبة تلقائياً، فلا يحتاج الموظف إلى إدخال البيانات مرتين. هذا التكامل يعمل حالياً في فروع مجموعة مستشفيات كليوباترا.',
            en: "The key feature of a hospital queue system is HIS integration. Each ticket is linked automatically to the patient's booking and clinic, so staff never enter the same data twice. This integration is already running across Cleopatra Hospitals Group branches.",
          },
        ],
        images: [
          {
            src: 'news/images/counter-displays-cleopatra.webp',
            alt: {
              ar: 'شاشات الشبابيك في مستشفى كليوباترا',
              en: 'Counter displays at a Cleopatra hospital',
            },
            width: 800,
            height: 450,
          },
        ],
      },
      {
        id: 'radiology-and-labs',
        heading: {
          ar: 'مراكز الأشعة والمعامل: رحلة على أكثر من مرحلة',
          en: 'Radiology centres and labs: a journey with several stages',
        },
        paragraphs: [
          {
            ar: 'في مراكز الأشعة والتحاليل يمر العميل بأكثر من خطوة: الاستقبال، ثم الدفع، ثم الأشعة أو سحب العينة. يدير النظام هذه المراحل وينقل العميل من مرحلة لأخرى بنفس التذكرة، دون أن يسحب تذكرة جديدة في كل مرحلة.',
            en: 'In radiology and lab centres, the patient goes through several steps: reception, then payment, then the scan or sample collection. The system manages these stages and moves the patient from one to the next on the same ticket, with no new ticket at each step.',
          },
        ],
        images: [
          {
            src: 'news/images/reception-screens-mrc.webp',
            alt: {
              ar: 'شاشات استقبال في مركز مصر للأشعة MRC',
              en: 'Reception calling screens at Misr Radiology Center (MRC)',
            },
            width: 1156,
            height: 868,
          },
          {
            src: 'news/images/kiosk-mrc-ticket.webp',
            alt: {
              ar: 'كيوسك تذاكر في مركز مصر للأشعة',
              en: 'Ticket kiosk at Misr Radiology Center',
            },
            width: 1400,
            height: 1605,
          },
        ],
      },
      {
        id: 'patient-online-booking',
        heading: {
          ar: 'حجز الدور أونلاين للمرضى',
          en: 'Online booking for patients',
        },
        paragraphs: [
          {
            ar: 'يستطيع المريض حجز دوره في العيادة أونلاين من الموبايل قبل الحضور، فيصل في موعده بدلاً من الانتظار ساعات في الصالة. هذا يقلل الزحام في مناطق الانتظار، ويريح المرضى وكبار السن والمرافقين.',
            en: 'Patients can book their turn at the clinic online from their phone before coming, and arrive at their time instead of waiting for hours. This reduces crowding in waiting areas and is easier on patients, the elderly and companions.',
          },
        ],
        images: [
          {
            src: 'news/images/clinic-screen-shifa.webp',
            alt: {
              ar: 'شاشة رقم العيادة ورقم الزيارة في مستشفى شفا',
              en: 'Clinic and visit number screen at Shifa Hospital',
            },
            width: 1156,
            height: 868,
          },
        ],
      },
      {
        id: 'ncare-integration',
        heading: {
          ar: 'منظومة واحدة مع استدعاء التمريض NCare',
          en: 'One system with NCare nurse call',
        },
        paragraphs: [
          {
            ar: 'يمكن ربط نظام الانتظار بنظام استدعاء التمريض NCare داخل الأقسام، لتصبح منظومة واحدة تخدم المستشفى من الاستقبال حتى غرف المرضى.',
            en: 'The queue system can be linked to the NCare nurse call system on the wards, creating one system for the hospital from reception to patient rooms.',
          },
        ],
      },
      {
        id: 'healthcare-clients',
        heading: {
          ar: 'مستشفيات ومراكز طبية تثق في نايلترونيكس',
          en: 'Hospitals and medical centres that trust Niletronix',
        },
        paragraphs: [
          {
            ar: 'مجموعة مستشفيات كليوباترا، مستشفى دار الفؤاد، مؤسسة بهية، مركز مصر للأشعة MRC، مصر سكان، مستشفى فريد حبيب، مجموعة التيسير الطبية، مستشفى الشفاء، البرج للأشعة والتحاليل، معامل ألفا، ووزارة الصحة.',
            en: 'Cleopatra Hospitals Group, Dar Al Fouad Hospital, Baheya Foundation, Misr Radiology Center (MRC), Misr Scan, Farid Habib Hospital, Al Taiseer Medical Group, Shifa Hospital, Al Borg Scan & Lab, Alfa Labs and the Ministry of Health.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-sky-hospital.webp',
            alt: {
              ar: 'كيوسك تذاكر في سكاي هوسبيتال - مجموعة كليوباترا',
              en: 'Ticket kiosk at Sky Hospital, Cleopatra Hospitals Group',
            },
            width: 960,
            height: 1280,
          },
        ],
      },
    ],
    closingLine: {
      before: { ar: 'تعرّف على ', en: 'Learn more about ' },
      linkText: { ar: 'نظام Q-Control للمستشفيات', en: 'Q-Control for hospitals' },
      after: {
        ar: '، أو اطلب زيارة فنية لدراسة احتياجات منشأتك.',
        en: ', or request a site visit to study your needs.',
      },
      route: '/solutions/queue-management',
    },
    whatsappMessage: {
      ar: 'مرحباً نايلترونيكس، قرأت مقال «نظام انتظار المستشفيات» وأرغب في طلب عرض تجريبي أو زيارة فنية لمنشأتنا الطبية.',
      en: 'Hello Niletronix, I read your article on hospital queue systems and would like to request a demo or site visit for our medical facility.',
    },
  },
  {
    slug: 'bank-queue-system',
    publishedAt: '2026-12-20',
    readingTimeMinutes: 5,
    category: {
      ar: 'البنوك والجهات الحكومية',
      en: 'Banking & Government',
    },
    seoTitle: {
      ar: 'نظام طوابير للبنوك ونظام استدعاء العملاء للفروع | نايلترونيكس',
      en: 'Bank Queue System and Customer Calling System for Branches | Niletronix',
    },
    seoDescription: {
      ar: 'كيف يساعد نظام إدارة الطوابير البنوك والجهات الحكومية ومراكز خدمة العملاء على تقليل الانتظار ومتابعة أداء كل الفروع من لوحة تحكم واحدة.',
      en: 'How a queue management system helps banks, government entities and customer service centres cut waiting times and follow every branch from one dashboard, with Power BI reporting.',
    },
    title: {
      ar: 'نظام طوابير للبنوك والجهات الحكومية ومراكز خدمة العملاء',
      en: 'Queue system for banks, government entities and customer service centres',
    },
    excerpt: {
      ar: 'العميل في فرع البنك أو في مركز خدمة حكومي يريد أن يعرف متى سيأتي دوره وأين يذهب، ومدير الفرع يحتاج أرقاماً دقيقة لمتابعة الأداء وتقليل الانتظار.',
      en: 'A customer at a bank branch or a government service centre wants to know when their turn will come and where to go, while branch managers need real-time visibility across every counter.',
    },
    cover: {
      ar: 'news/covers/bank-queue-system-ar.jpg',
      en: 'news/covers/bank-queue-system-en.jpg',
      alt: {
        ar: 'نظام طوابير للبنوك والجهات الحكومية ومراكز خدمة العملاء — نايلترونيكس',
        en: 'Queue system for banks, government entities and customer service centres — Niletronix',
      },
      width: 1200,
      height: 630,
    },
    intro: {
      ar: 'العميل في فرع البنك أو في مركز خدمة حكومي يريد شيئاً واحداً: أن يعرف متى سيأتي دوره وأين يذهب. ومدير الفرع يريد أن يعرف كم عميلاً ينتظر، وكم يستغرق كل شباك، ومتى يحتاج موظفاً إضافياً. نظام استدعاء العملاء يجيب عن السؤالين معاً.',
      en: 'A customer at a bank branch or a government service centre wants one thing: to know when their turn will come and where to go. The branch manager wants to know how many people are waiting, how long each counter takes, and when an extra employee is needed. A customer calling system answers both.',
    },
    introImage: {
      src: 'news/images/counter-display-arabic-labels.webp',
      alt: {
        ar: 'شاشة رقم العميل ورقم الشباك',
        en: 'Customer number and counter number display',
      },
      width: 1156,
      height: 868,
    },
    sections: [
      {
        id: 'bank-queue-workflow',
        heading: {
          ar: 'نظام طوابير للبنوك',
          en: 'Queue system for banks',
        },
        paragraphs: [
          {
            ar: 'في فرع البنك يختار العميل نوع الخدمة من الكيوسك، مثل خدمة العملاء أو الخزينة أو القروض، فيتم توجيهه تلقائياً إلى الشبابيك المخصصة لهذه الخدمة. يمكن ضبط قواعد أولوية لفئات معينة من العملاء. وعندما يضغط موظف الشباك «التالي»، يظهر الرقم على شاشات الصالة وفوق الشباك مع نداء صوتي.',
            en: 'At a bank branch, the customer picks the service at the kiosk, such as customer service, teller or loans, and is routed automatically to the counters assigned to it. Priority rules can be set for specific customer groups. When the teller presses Next, the number appears on the hall screens and above the counter with a voice call.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-anasia-ticket.webp',
            alt: {
              ar: 'كيوسك تذاكر يطبع رقم العميل',
              en: 'Ticket kiosk printing a customer number',
            },
            width: 1280,
            height: 1280,
          },
        ],
      },
      {
        id: 'multi-branch-monitoring',
        heading: {
          ar: 'متابعة كل الفروع من مكان واحد',
          en: 'Follow every branch from one place',
        },
        paragraphs: [
          {
            ar: 'تتابع الإدارة العامة أداء كل الفروع من لوحة تحكم مركزية:',
            en: 'Head office follows the performance of all branches from a central dashboard:',
          },
        ],
        bullets: [
          {
            text: {
              ar: 'عدد العملاء في كل فرع وكل خدمة.',
              en: 'Number of customers per branch and per service.',
            },
          },
          {
            text: {
              ar: 'متوسط وقت الانتظار ومتوسط وقت الخدمة.',
              en: 'Average waiting time and average service time.',
            },
          },
          {
            text: {
              ar: 'ساعات الذروة على مدار اليوم والأسبوع.',
              en: 'Peak hours across the day and the week.',
            },
          },
          {
            text: {
              ar: 'مقارنة أداء الشبابيك والموظفين والفروع.',
              en: 'Comparison of counters, employees and branches.',
            },
          },
        ],
        afterBulletsParagraphs: [
          {
            ar: 'بهذه الأرقام تقرر الإدارة متى تزيد عدد الشبابيك، وأي فرع يحتاج دعماً، بدلاً من الاعتماد على الانطباعات.',
            en: 'With these numbers, management decides when to add counters and which branch needs support, instead of relying on impressions.',
          },
          {
            ar: 'ولأن الإدارات العامة في البنوك تعتمد غالباً على Power BI، يمكن ربط بيانات نظام الطوابير به مباشرة، فتظهر مؤشرات الفروع والانتظار في لوحات المعلومات التي تستخدمها الإدارة بالفعل.',
            en: "Since bank head offices often work with Power BI, the queue system's data can be connected to it directly, so branch and waiting-time indicators appear in the dashboards management already uses.",
          },
        ],
        images: [
          {
            src: 'news/images/calling-screen-tmg.webp',
            alt: {
              ar: 'شاشة استدعاء في مركز خدمة عملاء',
              en: 'Calling screen in a customer service centre',
            },
            width: 1280,
            height: 720,
          },
        ],
      },
      {
        id: 'government-and-telecom',
        heading: {
          ar: 'الجهات الحكومية وشركات الاتصالات',
          en: 'Government entities and telecom companies',
        },
        paragraphs: [
          {
            ar: 'في مراكز الخدمات الحكومية وفروع شركات الاتصالات ينظّم النظام أعداداً كبيرة من الزوار يومياً، ويوزّعهم على الشبابيك حسب الخدمة المطلوبة. ومع شاشات الصالة يمكن عرض رسائل إرشادية عن المستندات المطلوبة أثناء الانتظار.',
            en: 'In government service centres and telecom branches, the system organises large numbers of visitors every day and distributes them across counters by service. The hall screens can also show guidance messages about the documents needed while visitors wait.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-government-services.webp',
            alt: {
              ar: 'كيوسك تذاكر في مركز خدمات حكومية متعدد الخدمات',
              en: 'Ticket kiosk at a multi-service government centre',
            },
            width: 1280,
            height: 1280,
          },
          {
            src: 'news/images/counter-displays-moh-row.webp',
            alt: {
              ar: 'شاشات شبابيك في منشأة تابعة لوزارة الصحة',
              en: 'Counter displays at a Ministry of Health facility',
            },
            width: 1400,
            height: 1050,
          },
        ],
      },
      {
        id: 'bank-online-booking',
        heading: {
          ar: 'حجز الدور أونلاين لعملاء البنوك',
          en: 'Online booking for bank customers',
        },
        paragraphs: [
          {
            ar: 'يستطيع عميل البنك حجز دوره أونلاين من الموبايل واختيار الخدمة قبل الوصول إلى الفرع، فيقل وقت انتظاره داخل الفرع وتتوزع الزيارات على مدار اليوم بدلاً من التكدس في ساعات الذروة.',
            en: 'Bank customers can book their turn online from their phone and choose the service before reaching the branch. This cuts their waiting time inside the branch and spreads visits across the day instead of crowding at peak hours.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-b-auto.webp',
            alt: {
              ar: 'كيوسك تذاكر في مركز خدمة سيارات',
              en: 'Ticket kiosk at a car service centre',
            },
            width: 1400,
            height: 1400,
          },
        ],
      },
      {
        id: 'nsurvey-satisfaction',
        heading: {
          ar: 'قياس رضا العملاء بعد الخدمة',
          en: 'Customer satisfaction after service',
        },
        paragraphs: [
          {
            ar: 'يمكن ربط نظام الطوابير بمنصة قياس رضا العملاء NSurvey، فيقيّم العميل الخدمة بعد انتهائها، ويرتبط التقييم بالشباك والموظف الذي قدّم الخدمة.',
            en: 'The queue system can be linked to the NSurvey customer satisfaction platform, so customers rate the service after it ends, and each rating is tied to the counter and employee who served them.',
          },
        ],
      },
      {
        id: 'enterprise-integration',
        heading: {
          ar: 'الربط مع أنظمة المنشأة',
          en: 'Integration with your systems',
        },
        paragraphs: [
          {
            ar: 'يوفر النظام واجهات REST API للربط مع الأنظمة الداخلية للبنك أو المنشأة.',
            en: "The system offers REST APIs for integration with the bank's or organisation's internal systems.",
          },
          {
            ar: 'من عملائنا: WE، والمجلس الثقافي البريطاني، وأمان، ووزارة الصحة.',
            en: 'Our clients include WE, the British Council, Aman and the Ministry of Health.',
          },
        ],
      },
    ],
    closingLine: {
      before: { ar: 'تعرّف على ', en: 'Learn more about ' },
      linkText: { ar: 'نظام Q-Control', en: 'Q-Control' },
      after: {
        ar: '، أو تواصل معنا لطلب عرض تجريبي لفروعك.',
        en: ', or contact us to request a demo for your branches.',
      },
      route: '/solutions/queue-management',
    },
    whatsappMessage: {
      ar: 'مرحباً نايلترونيكس، قرأت مقال «نظام طوابير للبنوك والجهات الحكومية» وأرغب في طلب عرض تجريبي لفروعنا.',
      en: 'Hello Niletronix, I read your article on bank and government queue systems and would like to request a demo for our branches.',
    },
  },
  {
    slug: 'how-to-choose-queue-system',
    publishedAt: '2026-12-20',
    readingTimeMinutes: 6,
    category: {
      ar: 'دليل الاختيار والمقارنة',
      en: 'Selection Guide',
    },
    seoTitle: {
      ar: 'كيف تختار نظام طوابير مناسب؟ 8 أسئلة قبل طلب عرض السعر | نايلترونيكس',
      en: 'How to Choose a Queue Management System: 8 Questions Before You Ask for a Quote | Niletronix',
    },
    seoDescription: {
      ar: 'قبل شراء نظام انتظار أو نظام دور، اعرف ما الذي يحدد السعر وما الذي يجب أن تسأل عنه المورّد: التكامل، اللغة العربية، التقارير، والدعم الفني.',
      en: 'Before buying a queuing system, learn what drives the price and what to ask the supplier: integration, Arabic support, reporting, online booking and local technical support.',
    },
    title: {
      ar: 'كيف تختار نظام الطوابير المناسب لمنشأتك؟',
      en: 'How to choose the right queue system for your organisation',
    },
    excerpt: {
      ar: 'أنظمة الطوابير في السوق كثيرة، من جهاز دور بسيط يطبع رقماً إلى منظومة متكاملة تدير عشرات الفروع. 8 أسئلة تساعدك على اختيار النظام المناسب ومقارنة العروض.',
      en: 'There are many queuing systems on the market, from a simple ticket dispenser to an integrated platform running dozens of branches. Eight questions to help you compare quotes properly.',
    },
    cover: {
      ar: 'news/covers/how-to-choose-queue-system-ar.jpg',
      en: 'news/covers/how-to-choose-queue-system-en.jpg',
      alt: {
        ar: 'كيف تختار نظام الطوابير المناسب لمنشأتك؟ — نايلترونيكس',
        en: 'How to choose the right queue system for your organisation — Niletronix',
      },
      width: 1200,
      height: 630,
    },
    intro: {
      ar: 'أنظمة الطوابير في السوق كثيرة، من جهاز دور بسيط يطبع رقماً إلى منظومة متكاملة تدير عشرات الفروع. هذه الأسئلة تساعدك على اختيار النظام المناسب ومقارنة العروض بشكل صحيح.',
      en: 'There are many queuing systems on the market, from a simple ticket dispenser that prints a number to an integrated platform running dozens of branches. These questions help you choose the right system and compare quotes properly.',
    },
    introImage: {
      src: 'news/images/reception-screens-al-mottaheda.webp',
      alt: {
        ar: 'شاشات استدعاء في استقبال عيادات المتحدة',
        en: 'Calling screens at Al Mottaheda Clinic reception',
      },
      width: 1400,
      height: 1050,
    },
    sections: [
      {
        id: 'q1-counters-branches',
        heading: {
          ar: '1. كم شباكاً أو عيادة وكم فرعاً؟',
          en: '1. How many counters, clinics and branches?',
        },
        paragraphs: [
          {
            ar: 'عدد نقاط الخدمة والفروع يحدد عدد الشاشات وأجهزة الطابور، وهو العامل الأكبر في السعر.',
            en: 'The number of service points and branches sets the number of screens and counter units, and is the biggest factor in the price.',
          },
        ],
      },
      {
        id: 'q2-integration',
        heading: {
          ar: '2. هل تحتاج تكاملاً مع أنظمتك؟',
          en: '2. Do you need integration with your systems?',
        },
        paragraphs: [
          {
            ar: 'في المستشفيات مهم أن يرتبط النظام بنظام HIS، وفي البنوك بالأنظمة الداخلية. اسأل المورّد: هل البرنامج من تطويره؟ وهل نفّذ هذا التكامل من قبل في منشأة مشابهة؟',
            en: 'In hospitals, the system should connect to the HIS; in banks, to internal systems. Ask the supplier: is the software their own? Have they delivered this integration before in a similar organisation?',
          },
        ],
      },
      {
        id: 'q3-arabic-support',
        heading: {
          ar: '3. هل يدعم اللغة العربية بالكامل؟',
          en: '3. Does it fully support Arabic?',
        },
        paragraphs: [
          {
            ar: 'الكيوسك والشاشات والنداء الصوتي ولوحة التحكم يجب أن تعمل بالعربي والإنجليزي، مع اتجاه كتابة عربي صحيح.',
            en: 'The kiosk, screens, voice calls and dashboard should all work in Arabic and English, with proper right-to-left Arabic.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-fresh.webp',
            alt: {
              ar: 'كيوسك تذاكر بالعربي والإنجليزي في مركز خدمة فريش',
              en: 'Arabic and English ticket kiosk at a Fresh service centre',
            },
            width: 1400,
            height: 1400,
          },
        ],
      },
      {
        id: 'q4-reporting',
        heading: {
          ar: '4. ما التقارير التي يوفرها؟',
          en: '4. What reports does it provide?',
        },
        paragraphs: [
          {
            ar: 'النظام الجيد لا يطبع أرقاماً فقط، بل يعطيك متوسط وقت الانتظار والخدمة، وساعات الذروة، وأداء كل موظف وفرع.',
            en: 'A good system does more than print numbers. It gives you average waiting and service times, peak hours, and the performance of each employee and branch.',
          },
          {
            ar: 'واسأل أيضاً: هل يمكن تصدير البيانات أو ربطها بأدوات تحليل مثل Power BI؟ نظام Q-Control يعمل مع Power BI، فتستطيع الإدارة بناء لوحات معلومات خاصة بها.',
            en: 'Also ask: can the data be exported or connected to analytics tools such as Power BI? Q-Control works with Power BI, so management can build its own dashboards.',
          },
        ],
      },
      {
        id: 'q5-central-management',
        heading: {
          ar: '5. هل يمكن إدارة الفروع مركزياً؟',
          en: '5. Can branches be managed centrally?',
        },
        paragraphs: [
          {
            ar: 'إذا كان لديك أكثر من فرع، تأكد أن الإدارة تستطيع متابعة كل الفروع ومقارنتها من لوحة تحكم واحدة.',
            en: 'If you have more than one branch, make sure management can follow and compare all branches from one dashboard.',
          },
        ],
        images: [
          {
            src: 'news/images/led-counter-displays-a401.webp',
            alt: {
              ar: 'شاشات LED فوق الشبابيك',
              en: 'LED counter displays above service desks',
            },
            width: 1280,
            height: 1280,
          },
        ],
      },
      {
        id: 'q6-local-support',
        heading: {
          ar: '6. هل يوجد دعم فني محلي؟',
          en: '6. Is there local technical support?',
        },
        paragraphs: [
          {
            ar: 'النظام يعمل كل يوم أمام عملائك، وأي عطل يظهر فوراً. وجود فريق دعم فني في مصر يعرف النظام جيداً أهم من فرق السعر البسيط.',
            en: 'The system runs every day in front of your customers, and any fault shows immediately. A support team in Egypt that knows the system well matters more than a small price difference.',
          },
        ],
      },
      {
        id: 'q7-sector-references',
        heading: {
          ar: '7. هل لدى المورّد عملاء حاليون في مجالك؟',
          en: '7. Does the supplier have current clients in your sector?',
        },
        paragraphs: [
          {
            ar: 'اطلب أسماء منشآت تستخدم النظام فعلاً. نايلترونيكس تعمل منذ أكثر من 12 عاماً، ومن عملائها مجموعة مستشفيات كليوباترا، ودار الفؤاد، وبهية، والبرج، وWE.',
            en: 'Ask for names of organisations already using the system. Niletronix has worked for more than 12 years, and its clients include Cleopatra Hospitals Group, Dar Al Fouad, Baheya, Al Borg and WE.',
          },
        ],
      },
      {
        id: 'q8-online-booking',
        heading: {
          ar: '8. هل يدعم النظام الحجز أونلاين؟',
          en: '8. Does the system support online booking?',
        },
        paragraphs: [
          {
            ar: 'كثير من العملاء اليوم يفضّلون حجز دورهم من الموبايل قبل الوصول. اسأل إن كان النظام يدعم الحجز أونلاين، وإن كانت الحجوزات تدخل في نفس قائمة الانتظار مع تذاكر الكيوسك. نظام Q-Control يدعم ذلك للبنوك والمستشفيات وأي منشأة خدمية.',
            en: 'Many customers now prefer to book their turn from their phone before arriving. Ask whether the system supports online booking, and whether bookings join the same queue as kiosk tickets. Q-Control supports this for banks, hospitals and any service organisation.',
          },
        ],
        images: [
          {
            src: 'news/images/kiosk-b-auto-ticket.webp',
            alt: {
              ar: 'كيوسك تذاكر يعرض رقم التذكرة بعد الحجز',
              en: 'Ticket kiosk showing the issued ticket number',
            },
            width: 1400,
            height: 1400,
          },
        ],
      },
      {
        id: 'faq',
        heading: {
          ar: 'أسئلة شائعة',
          en: 'Frequently asked questions',
        },
        faqItems: [
          {
            question: {
              ar: 'ما الفرق بين جهاز الدور العادي ونظام الكيو المتكامل؟',
              en: 'What is the difference between a simple ticket dispenser and an integrated queue system?',
            },
            answer: {
              ar: 'جهاز الدور العادي يطبع رقماً فقط. أما نظام الكيو المتكامل فيضيف التوجيه بين الخدمات، والنداء الصوتي، والتقارير، والربط مع أنظمة المنشأة.',
              en: "A simple dispenser only prints a number. An integrated queue system adds routing between services, voice calls, reporting and integration with your organisation's systems.",
            },
          },
          {
            question: {
              ar: 'كم سعر نظام الطوابير؟',
              en: 'How much does a queue management system cost?',
            },
            answer: {
              ar: 'يختلف السعر حسب عدد الشبابيك والشاشات والفروع والتكامل المطلوب. تواصل معنا على واتساب أو اطلب عرضاً تجريبياً، ويدرس فريقنا احتياجاتك ويرسل عرض السعر.',
              en: 'The price depends on the number of counters, screens and branches and the integration required. Contact us on WhatsApp or request a demo, and our team will study your needs and send a quote.',
            },
          },
          {
            question: {
              ar: 'هل تشمل نايلترونيكس التركيب والتدريب؟',
              en: 'Does Niletronix provide installation and training?',
            },
            answer: {
              ar: 'نعم، نقوم بمعاينة الموقع وتوريد الأجهزة والتركيب والتشغيل وتدريب الموظفين، مع دعم فني محلي بعد التشغيل.',
              en: 'Yes. We carry out the site survey, supply the equipment, install and commission the system and train your staff, with local technical support after go-live.',
            },
          },
        ],
      },
    ],
    closingLine: {
      before: { ar: 'تعرّف على ', en: 'Learn more about ' },
      linkText: { ar: 'نظام Q-Control', en: 'Q-Control' },
      after: {
        ar: '، أو تواصل معنا لطلب عرض سعر.',
        en: ', or contact us for a quote.',
      },
      route: '/solutions/queue-management',
    },
    whatsappMessage: {
      ar: 'مرحباً نايلترونيكس، قرأت دليل «كيف تختار نظام الطوابير» وأرغب في طلب عرض سعر وعرض تجريبي لنظام Q-Control.',
      en: 'Hello Niletronix, I read your buyer guide on choosing a queue management system and would like to request a quote and Q-Control demo.',
    },
  },
];

export const VALID_NEWS_SLUGS = new Set(NEWS_ARTICLES.map((article) => article.slug));

export function getSortedNewsArticles(): readonly NewsArticle[] {
  return [...NEWS_ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function findNewsArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function formatNewsDate(isoDate: string, lang: 'ar' | 'en'): string {
  const [yearStr, monthStr, dayStr] = isoDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  if (!year || !month || !day) {
    return isoDate;
  }

  const monthsAr = [
    'يناير',
    'فبراير',
    'مارس',
    'أبريل',
    'مايو',
    'يونيو',
    'يوليو',
    'أغسطس',
    'سبتمبر',
    'أكتوبر',
    'نوفمبر',
    'ديسمبر',
  ];
  const monthsEn = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const monthName = (lang === 'ar' ? monthsAr : monthsEn)[month - 1] ?? monthStr;
  return lang === 'ar' ? `${day} ${monthName} ${year}` : `${monthName} ${day}, ${year}`;
}
