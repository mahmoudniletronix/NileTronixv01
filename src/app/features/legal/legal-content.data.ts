export type LegalDocType = 'privacy' | 'terms';

export interface LocalizedText {
  readonly en: string;
  readonly ar: string;
}

export interface LegalFactItem {
  readonly label: LocalizedText;
  readonly value: LocalizedText;
  readonly isEmail?: boolean;
}

export interface LegalCommitmentItem {
  readonly number: string;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
}

export interface LegalMatrixColumn {
  readonly key: string;
  readonly label: LocalizedText;
}

export interface LegalMatrixRow {
  readonly id: string;
  readonly cells: readonly LocalizedText[];
}

export interface LegalGovernanceMatrix {
  readonly eyebrow: LocalizedText;
  readonly title: LocalizedText;
  readonly lead: LocalizedText;
  readonly columns: readonly LegalMatrixColumn[];
  readonly rows: readonly LegalMatrixRow[];
}

export interface LegalClause {
  readonly id: string;
  readonly number: string;
  readonly title: LocalizedText;
  readonly paragraphs: readonly LocalizedText[];
  readonly points?: readonly LocalizedText[];
}

export interface LegalDocumentData {
  readonly docType: LegalDocType;
  readonly docCode: string;
  readonly eyebrow: LocalizedText;
  readonly title: LocalizedText;
  readonly lead: LocalizedText;
  readonly facts: readonly LegalFactItem[];
  readonly commitmentsTitle: LocalizedText;
  readonly commitmentsLead: LocalizedText;
  readonly commitments: readonly LegalCommitmentItem[];
  readonly clauses: readonly LegalClause[];
  readonly matrix: LegalGovernanceMatrix;
  readonly closing: {
    readonly eyebrow: LocalizedText;
    readonly title: LocalizedText;
    readonly description: LocalizedText;
    readonly primaryCta: LocalizedText;
  };
  readonly companionRoute: '/privacy' | '/terms';
  readonly companionLabel: LocalizedText;
  readonly companionSubtitle: LocalizedText;
}

export const LEGAL_DOCUMENTS: Readonly<Record<LegalDocType, LegalDocumentData>> = {
  privacy: {
    docType: 'privacy',
    docCode: 'NT-GOV-01',
    eyebrow: {
      en: 'Legal & Governance',
      ar: 'الحوكمة والوثائق القانونية',
    },
    title: {
      en: 'Privacy Policy',
      ar: 'سياسة الخصوصية',
    },
    lead: {
      en: 'A straightforward overview of what inquiry information Niletronix receives through this website, how our engineering team uses it, and how you can update or delete it.',
      ar: 'نظرة واضحة ومباشرة على بيانات الاستفسارات التي تستلمها نايلترونيكس عبر هذا الموقع، وكيفية استخدامها هندسياً، وكيف يمكنك تعديلها أو حذفها في أي وقت.',
    },
    facts: [
      {
        label: { en: 'Legal Entity', ar: 'الجهة المالكة' },
        value: {
          en: 'Niletronix For Advanced Solutions',
          ar: 'نايلترونيكس للحلول المتقدمة',
        },
      },
      {
        label: { en: 'Scope', ar: 'نطاق التطبيق' },
        value: {
          en: 'Website Visitors & Inquiries',
          ar: 'زوار الموقع وطلبات الاستشارة',
        },
      },
      {
        label: { en: 'Commercial Sharing', ar: 'المشاركة التسويقية' },
        value: {
          en: 'Never sold or shared for ads',
          ar: 'لا تُباع ولا تُشارك لأغراض إعلانية',
        },
      },
      {
        label: { en: 'Enterprise NDAs', ar: 'اتفاقيات السرية للمشاريع' },
        value: {
          en: 'Executed per signed project contract',
          ar: 'تُبرم بشكل مستقل ضمن عقود المشاريع',
        },
      },
      {
        label: { en: 'Data Requests', ar: 'طلبات التعديل والحذف' },
        value: { en: 'Info@niletronix.com', ar: 'Info@niletronix.com' },
        isEmail: true,
      },
    ],
    commitmentsTitle: {
      en: 'Core Privacy Commitments',
      ar: 'الالتزامات الأساسية للخصوصية',
    },
    commitmentsLead: {
      en: 'Plain-language summary for procurement, IT, and facility teams.',
      ar: 'ملخص عملي ومباشر لفرق المشتريات وتكنولوجيا المعلومات وإدارة المنشآت.',
    },
    commitments: [
      {
        number: '01',
        title: {
          en: 'Voluntary Inquiry Data Only',
          ar: 'البيانات المقدمة طوعاً فقط',
        },
        summary: {
          en: 'We only collect personal contact and project details you voluntarily submit; website visits use aggregated performance analytics only.',
          ar: 'نستلم فقط بيانات التواصل وتفاصيل المشروع التي ترسلها طوعاً، بينما تقتصر زيارات الموقع على تحليلات أداء مجمّعة فقط.',
        },
      },
      {
        number: '02',
        title: {
          en: 'Strictly Engineering & Proposal Use',
          ar: 'استخدام هندسي وتعاقدي حصري',
        },
        summary: {
          en: 'Your details are used strictly to evaluate technical scope and prepare proposals — never sold or shared for marketing.',
          ar: 'تُستخدم بياناتك حصرياً لتقييم متطلباتك الفنية وإعداد العروض، ولا تُباع أو تُشارك لأي غرض إعلاني.',
        },
      },
      {
        number: '03',
        title: {
          en: 'Full Control & Prompt Removal',
          ar: 'تحكم كامل وحذف فوري عند الطلب',
        },
        summary: {
          en: 'Email Info@niletronix.com at any time to review, update, or permanently remove your organization’s inquiry records.',
          ar: 'يمكنك مراسلة Info@niletronix.com في أي وقت لمراجعة بيانات مؤسستك أو تعديلها أو حذفها نهائياً.',
        },
      },
    ],
    clauses: [
      {
        id: 'information-collected',
        number: '01',
        title: {
          en: 'Information You Voluntarily Provide',
          ar: 'البيانات التي تقدمها طوعاً',
        },
        paragraphs: [
          {
            en: 'When you submit a technical consultation inquiry or reach out via email or phone, we receive only the details you choose to share with us:',
            ar: 'عند تقديم طلب استشارة فنية عبر الموقع أو التواصل معنا بالبريد الإلكتروني أو الهاتف، نستلم فقط البيانات التي تختار مشاركتها معنا:',
          },
        ],
        points: [
          {
            en: 'Representative name, organization name, and business contact details (email and phone number).',
            ar: 'اسم ممثل الجهة، اسم المؤسسة، وبيانات التواصل الرسمية (البريد الإلكتروني ورقم الهاتف).',
          },
          {
            en: 'Target sector, facility requirements, and software or field hardware scope shared for technical evaluation.',
            ar: 'القطاع المستهدف، ومتطلبات المنشأة، ونطاق البرمجيات أو الأجهزة الميدانية اللازمة للتقييم الفني.',
          },
          {
            en: 'Follow-up correspondence exchanged with our systems engineering and commercial teams.',
            ar: 'المراسلات اللاحقة التي تتم مع فريق الهندسة وتكامل الأنظمة أو الفريق التجاري لدينا.',
          },
        ],
      },
      {
        id: 'purpose-of-use',
        number: '02',
        title: {
          en: 'How Consultation Information Is Used',
          ar: 'آلية استخدام بيانات الاستشارة',
        },
        paragraphs: [
          {
            en: 'Submitted details are used solely to review your request, coordinate engineering discussions or site surveys, and prepare tailored system architecture recommendations and commercial proposals.',
            ar: 'تُستخدم البيانات المقدمة حصرياً للرد على طلبكم، وتنسيق المناقشات الهندسية أو المعاينات الميدانية، وإعداد التوصيات والعروض الفنية المناسبة لطبيعة منشأتكم.',
          },
          {
            en: 'Access to inquiry records is restricted to authorized Niletronix engineering, pre-sales, and client coordination personnel involved in responding to your organization.',
            ar: 'يقتصر الاطلاع على سجلات الطلبات على المختصين في نايلترونيكس من فرق الهندسة وما قبل البيع وتنسيق العملاء المعنيين بالرد على مؤسستكم.',
          },
        ],
      },
      {
        id: 'confidentiality',
        number: '03',
        title: {
          en: 'Non-Disclosure & Third-Party Boundaries',
          ar: 'السرية وحدود المشاركة مع الأطراف الخارجية',
        },
        paragraphs: [
          {
            en: 'We never sell, lease, or distribute your contact details or project briefs to third parties for marketing or advertising. Website inquiries are routed directly to our official corporate inbox for prompt engineering follow-up.',
            ar: 'لا نبيع أو نؤجّر أو نشارك بيانات التواصل أو تفاصيل المشاريع مع أي أطراف خارجية لأغراض تسويقية أو إعلانية. تُوجَّه رسائل الموقع مباشرة إلى البريد الرسمي للشركة لمتابعتها هندسياً.',
          },
          {
            en: 'For enterprise deployments across hospitals, banks, and public-sector facilities, project-specific NDAs and on-premise data isolation policies are executed separately as part of signed contracts.',
            ar: 'في المشاريع المؤسسية بالمستشفيات والبنوك والجهات الحكومية، تُبرم اتفاقيات عدم الإفصاح الخاصة بكل مشروع وسياسات عزل البيانات داخل مقار العملاء بشكل مستقل ضمن العقود التنفيذية الموقعة.',
          },
        ],
      },
      {
        id: 'retention-and-control',
        number: '04',
        title: {
          en: 'Updating or Removing Inquiry Records',
          ar: 'تعديل أو حذف بيانات الاستفسار',
        },
        paragraphs: [
          {
            en: 'We retain inquiry records only as long as reasonably required to address your consultation request, continue ongoing technical evaluations, or fulfill contractual and legal obligations.',
            ar: 'نحتفظ ببيانات الاستفسارات للمدة اللازمة فقط للرد على طلبكم، أو متابعة التقييمات الهندسية الجارية، أو الوفاء بالالتزامات التعاقدية والقانونية ذات الصلة.',
          },
          {
            en: 'To review, update, correct, or remove any inquiry information submitted by your organization, write to Info@niletronix.com and our team will process your request promptly.',
            ar: 'لمراجعة أو تعديل أو حذف أي بيانات تواصل خاصة بمؤسستكم، يرجى مراسلتنا مباشرة على Info@niletronix.com وسيتولى فريقنا تنفيذ طلبكم في أقرب وقت.',
          },
        ],
      },
      {
        id: 'policy-updates',
        number: '05',
        title: {
          en: 'Website Analytics, External Links & Revisions',
          ar: 'تحليلات الموقع والروابط الخارجية والتحديثات',
        },
        paragraphs: [
          {
            en: 'This website uses Google Tag Manager and Google Analytics to measure aggregated visitor traffic and page performance so we can improve site reliability and user experience. Analytics data is never sold for advertising, and you can restrict or disable cookies at any time through your browser settings.',
            ar: 'يستخدم هذا الموقع أداتي Google Tag Manager وGoogle Analytics لقياس حركة الزيارات وأداء الصفحات بشكل مجمّع بهدف تحسين كفاءة الموقع وتجربة المستخدم. لا تُباع بيانات التحليلات لأغراض إعلانية، ويمكنك تقييد أو تعطيل ملفات تعريف الارتباط (Cookies) في أي وقت من خلال إعدادات المتصفح.',
          },
          {
            en: 'This website may also link to external services such as Google Maps or WhatsApp for your convenience. Any interaction on those platforms is governed by their own privacy policies.',
            ar: 'قد يتضمن الموقع أيضاً روابط مباشرة لخدمات خارجية مثل خرائط جوجل أو واتساب لتسهيل التواصل، ويخضع استخدام تلك المنصات لسياسات الخصوصية الخاصة بها.',
          },
          {
            en: 'Niletronix may periodically update this policy to reflect operational or regulatory changes. The current version is always published openly on this page in both English and Arabic.',
            ar: 'قد تقوم نايلترونيكس بتحديث هذه السياسة بشكل دوري لمواكبة التطورات التشغيلية أو التنظيمية، وتُنشر النسخة الأحدث دائماً على هذه الصفحة باللغتين العربية والإنجليزية.',
          },
        ],
      },
    ],
    matrix: {
      eyebrow: {
        en: 'Data Governance Reference',
        ar: 'المرجع المختصر لحوكمة البيانات',
      },
      title: {
        en: 'How Each Data Boundary Is Handled',
        ar: 'مصفوفة التعامل مع البيانات والصلاحيات',
      },
      lead: {
        en: 'Clear separation between website consultation records and isolated enterprise deployments.',
        ar: 'فصل واضح بين سجلات الاستشارات عبر الموقع وبين بيئات التشغيل المؤسسية المعزولة.',
      },
      columns: [
        { key: 'category', label: { en: 'Data Category', ar: 'فئة البيانات' } },
        { key: 'purpose', label: { en: 'Operational Purpose', ar: 'الغرض التشغيلي' } },
        { key: 'access', label: { en: 'Access Boundary', ar: 'حدود الاطلاع' } },
        { key: 'control', label: { en: 'Retention & Control', ar: 'الاحتفاظ والتحكم' } },
      ],
      rows: [
        {
          id: 'contact',
          cells: [
            { en: 'Contact & Organization Details', ar: 'بيانات التواصل والمؤسسة' },
            {
              en: 'Responding to technical inquiries and coordinating proposals',
              ar: 'الرد على الاستفسارات الفنية وتنسيق العروض',
            },
            {
              en: 'Authorized engineering & pre-sales personnel only',
              ar: 'فرق الهندسة وما قبل البيع المخوّلة فقط',
            },
            {
              en: 'Updated or deleted upon request via Info@niletronix.com',
              ar: 'تعديل أو حذف فوري عند الطلب عبر Info@niletronix.com',
            },
          ],
        },
        {
          id: 'scope',
          cells: [
            { en: 'Facility & System Scope Briefs', ar: 'متطلبات المنشأة ونطاق الأنظمة' },
            {
              en: 'System architecture recommendations and site survey planning',
              ar: 'إعداد التوصيات المعمارية وتنسيق المعاينات الميدانية',
            },
            {
              en: 'Direct corporate inbox — never shared for marketing',
              ar: 'البريد الرسمي للشركة — لا تُشارك لأي غرض تسويقي',
            },
            {
              en: 'Retained only while technical evaluation or contract applies',
              ar: 'تُحفظ للمدة اللازمة للتقييم الفني أو الالتزام التعاقدي فقط',
            },
          ],
        },
        {
          id: 'enterprise',
          cells: [
            {
              en: 'Enterprise Project Deployments',
              ar: 'مشاريع التنفيذ المؤسسية',
            },
            {
              en: 'Hospitals, banks, campuses, and public-sector infrastructure',
              ar: 'المستشفيات والبنوك والمجمعات والجهات الحكومية',
            },
            {
              en: 'Project-specific NDA and client-controlled environment',
              ar: 'اتفاقية عدم إفصاح مستقلة وبيئة تشغيل تحت سيطرة العميل',
            },
            {
              en: 'On-premise data isolation governed by signed contract',
              ar: 'عزل كامل للبيانات داخل مقر العميل وفق العقد الموقع',
            },
          ],
        },
        {
          id: 'analytics',
          cells: [
            { en: 'Website Analytics (GTM / Google Analytics)', ar: 'تحليلات الموقع (GTM / Google Analytics)' },
            {
              en: 'Aggregated traffic measurement and page performance insights',
              ar: 'قياس حركة الزيارات وأداء الصفحات بشكل مجمّع',
            },
            {
              en: 'Processed via Google Tag Manager & Analytics — never sold',
              ar: 'تُعالج عبر Google Tag Manager وAnalytics ولا تُباع أبداً',
            },
            {
              en: 'Controlled or disabled anytime via browser cookie settings',
              ar: 'يمكن تقييدها أو تعطيلها في أي وقت من إعدادات المتصفح',
            },
          ],
        },
        {
          id: 'external',
          cells: [
            { en: 'External Platforms (Maps / WhatsApp)', ar: 'المنصات الخارجية (خرائط جوجل / واتساب)' },
            {
              en: 'Optional directions or direct messaging initiated by visitor',
              ar: 'الوصول للمقر أو المراسلة المباشرة باختيار الزائر',
            },
            {
              en: 'Operated independently outside Niletronix web infrastructure',
              ar: 'تعمل بشكل مستقل خارج البنية الرقمية لموقع نايلترونيكس',
            },
            {
              en: 'Governed strictly by each external provider’s privacy policy',
              ar: 'تخضع حصرياً لسياسة الخصوصية الخاصة بكل منصة خارجية',
            },
          ],
        },
      ],
    },
    closing: {
      eyebrow: {
        en: 'Direct Data Control',
        ar: 'إدارة بيانات مؤسستك',
      },
      title: {
        en: 'Need to update or remove your inquiry details?',
        ar: 'هل ترغب في تعديل أو حذف بيانات التواصل الخاصة بمؤسستك؟',
      },
      description: {
        en: 'Reach our team directly via email or our consultation form for any privacy, NDA, or data-handling request.',
        ar: 'تواصل مباشرة مع فريقنا عبر البريد الإلكتروني أو نموذج التواصل لأي استفسار يتعلق ببياناتك أو اتفاقيات السرية.',
      },
      primaryCta: {
        en: 'Contact Our Team',
        ar: 'تواصل مع فريقنا',
      },
    },
    companionRoute: '/terms',
    companionLabel: {
      en: 'Terms of Service',
      ar: 'الشروط والأحكام',
    },
    companionSubtitle: {
      en: 'Website scope, signed project contracts, and intellectual property.',
      ar: 'نطاق الموقع، والعقود الفنية الموقعة، وحقوق الملكية الفكرية.',
    },
  },

  terms: {
    docType: 'terms',
    docCode: 'NT-GOV-02',
    eyebrow: {
      en: 'Legal & Governance',
      ar: 'الحوكمة والوثائق القانونية',
    },
    title: {
      en: 'Terms of Service',
      ar: 'الشروط والأحكام',
    },
    lead: {
      en: 'Clear boundaries between the technical overview published on this website and the formal engineering contracts that govern actual project deployments.',
      ar: 'إطار واضح يفصل بين المواد التعريفية المنشورة على هذا الموقع والعقود الهندسية الرسمية التي تحكم تنفيذ المشاريع الفعلية.',
    },
    facts: [
      {
        label: { en: 'Provider', ar: 'مزوّد الخدمة' },
        value: {
          en: 'Niletronix For Advanced Solutions',
          ar: 'نايلترونيكس للحلول المتقدمة',
        },
      },
      {
        label: { en: 'Site Purpose', ar: 'غرض الموقع' },
        value: {
          en: 'Technical Overview & Inquiries',
          ar: 'عرض الحلول واستقبال الاستشارات',
        },
      },
      {
        label: { en: 'Binding Terms', ar: 'المرجعية الملزمة' },
        value: {
          en: 'Signed Project Agreements Only',
          ar: 'العقود الفنية الموقعة فقط',
        },
      },
      {
        label: { en: 'Protected Marks', ar: 'العلامات والأنظمة' },
        value: {
          en: 'Q-Control, NPark, NCare & Assets',
          ar: 'Q-Control وNPark وNCare والأصول المرئية',
        },
      },
      {
        label: { en: 'Permissions', ar: 'التصاريح والاستفسارات' },
        value: { en: 'Info@niletronix.com', ar: 'Info@niletronix.com' },
        isEmail: true,
      },
    ],
    commitmentsTitle: {
      en: 'Key Contractual Boundaries',
      ar: 'الحدود التعاقدية الأساسية',
    },
    commitmentsLead: {
      en: 'What this website provides versus what executed engineering contracts govern.',
      ar: 'الفرق الواضح بين المواد التعريفية على الموقع وبين الالتزامات التعاقدية الموقعة.',
    },
    commitments: [
      {
        number: '01',
        title: {
          en: 'Illustrative Technical Overviews',
          ar: 'مواد تعريفية وتوضيحية للأنظمة',
        },
        summary: {
          en: 'Product screens, specifications, and 3D hardware previews on this site illustrate system architecture and capabilities.',
          ar: 'شاشات الأنظمة والمواصفات والنماذج ثلاثية الأبعاد على الموقع توضّح معمارية الحلول وقدراتها الهندسية.',
        },
      },
      {
        number: '02',
        title: {
          en: 'Signed Contracts Take Precedence',
          ar: 'الأولوية الكاملة للعقود الموقعة',
        },
        summary: {
          en: 'Final pricing, hardware specs, delivery timelines, warranties, and SLAs are governed solely by signed project contracts.',
          ar: 'تخضع الأسعار والمواصفات النهائية ومواعيد التوريد والضمان واتفاقيات SLA حصرياً للعقود الفنية الموقعة.',
        },
      },
      {
        number: '03',
        title: {
          en: 'Protected IP & Product Marks',
          ar: 'حماية الملكية الفكرية والعلامات',
        },
        summary: {
          en: 'All interfaces, product marks (Q-Control, NPark, NCare), 3D models, and visual assets require written permission before reuse.',
          ar: 'جميع الواجهات والعلامات التجارية (Q-Control وNPark وNCare) والنماذج المرئية تتطلب إذناً كتابياً مسبقاً لإعادة استخدامها.',
        },
      },
    ],
    clauses: [
      {
        id: 'informational-scope',
        number: '01',
        title: {
          en: 'Informational Scope of This Website',
          ar: 'النطاق التعريفي للموقع الإلكتروني',
        },
        paragraphs: [
          {
            en: 'This website presents an overview of software platforms, self-service kiosks, display terminals, field hardware, and low-current integration services delivered by Niletronix For Advanced Solutions.',
            ar: 'يوفر هذا الموقع نبذة تعريفية عن الأنظمة البرمجية، وأجهزة الكيوسك والخدمة الذاتية، وشاشات العرض، والأجهزة الميدانية، وخدمات تكامل أنظمة التيار الخفيف التي تقدمها نايلترونيكس للحلول المتقدمة.',
          },
          {
            en: 'Product photography, interface previews, and 3D hardware models illustrate system architecture and capabilities. Actual configurations are tailored to each facility and its engineering requirements.',
            ar: 'تُعرض صور المنتجات ومعاينات الواجهات والنماذج ثلاثية الأبعاد لتوضيح معمارية الحلول وقدراتها، ويتم تخصيص التجهيزات الفعلية وفقاً لطبيعة كل منشأة ومتطلباتها الهندسية.',
          },
        ],
      },
      {
        id: 'signed-project-agreements',
        number: '02',
        title: {
          en: 'Precedence of Signed Project Agreements',
          ar: 'أولوية العقود والاتفاقيات الفنية الموقعة',
        },
        paragraphs: [
          {
            en: 'Nothing published on this website constitutes a binding commercial offer, fixed pricing commitment, or standalone service-level guarantee. Executed contracts and approved technical proposals always take precedence:',
            ar: 'لا يُعد أي محتوى منشور على هذا الموقع عرضاً تجارياً ملزماً أو التزاماً سعرياً نهائياً. تخضع جميع الالتزامات حصرياً للعقود الموقعة والعروض الفنية المعتمدة:',
          },
        ],
        points: [
          {
            en: 'Final technical specifications and system integrations are confirmed during site survey and engineering sign-off.',
            ar: 'يتم اعتماد المواصفات الفنية النهائية ومتطلبات التكامل أثناء المعاينة الميدانية والاعتماد الهندسي.',
          },
          {
            en: 'Hardware lead times, installation milestones, and commissioning schedules are defined in the executed contract.',
            ar: 'تُحدد مدد توريد الأجهزة ومراحل التركيب والتشغيل التجريبي ضمن جدول التعاقد المعتمد.',
          },
          {
            en: 'Warranty coverage, spare parts, and preventive maintenance follow the agreed SLA schedule.',
            ar: 'تخضع تغطية الضمان وقطع الغيار والصيانة الوقائية لبنود اتفاقية مستوى الخدمة المتفق عليها.',
          },
        ],
      },
      {
        id: 'intellectual-property',
        number: '03',
        title: {
          en: 'Intellectual Property & Brand Ownership',
          ar: 'الملكية الفكرية والعلامات التجارية',
        },
        paragraphs: [
          {
            en: 'All software interfaces, product names (including Q-Control, NPark, and NCare), brand marks, 3D models, technical copy, and visual reference materials on this site belong to Niletronix For Advanced Solutions or their respective organizations.',
            ar: 'جميع واجهات الأنظمة البرمجية، وأسماء المنتجات (بما في ذلك Q-Control وNPark وNCare)، والعلامات التجارية، والنماذج ثلاثية الأبعاد، والمواد التعريفية المعروضة على هذا الموقع مملوكة لنايلترونيكس للحلول المتقدمة أو لشركائها المعنيين.',
          },
          {
            en: 'No content, visual asset, or brand element may be copied, republished, redistributed, or used commercially without prior written permission from Niletronix.',
            ar: 'لا يجوز نسخ أو إعادة نشر أو توزيع أو استخدام أي محتوى أو أصل مرئي أو علامة تجارية من هذا الموقع لأي غرض تجاري أو إعلامي دون إذن كتابي مسبق من نايلترونيكس.',
          },
        ],
      },
      {
        id: 'acceptable-use',
        number: '04',
        title: {
          en: 'Permitted Website Use & Integrity',
          ar: 'الاستخدام المسموح وسلامة الموقع',
        },
        paragraphs: [
          {
            en: 'Visitors agree to use this website solely for lawful informational and business evaluation purposes, and not to attempt unauthorized access, automated scraping, or disruption of site availability or inquiry forms.',
            ar: 'يوافق زوار الموقع على استخدامه للأغراض التعريفية والتجارية المشروعة فقط، وعدم محاولة الوصول غير المصرح به أو جمع البيانات آلياً أو تعطيل عمل الموقع أو نماذج التواصل.',
          },
        ],
      },
      {
        id: 'updates-and-contact',
        number: '05',
        title: {
          en: 'Modifications & Official Communications',
          ar: 'التحديثات والتواصل الرسمي',
        },
        paragraphs: [
          {
            en: 'Niletronix may revise website content, product listings, and these Terms of Service as our systems and offerings evolve. Continued use of the site after updates are published constitutes acceptance of the revised terms.',
            ar: 'تحتفظ نايلترونيكس بحق تحديث محتوى الموقع وقائمة المنتجات وهذه الشروط والأحكام مع تطور الأنظمة والخدمات، ويُعد استمرار استخدام الموقع بعد النشر موافقةً على النسخة المحدثة.',
          },
          {
            en: 'For written permissions, brand usage requests, or contractual clarifications, contact our team directly at Info@niletronix.com.',
            ar: 'للحصول على التصاريح الكتابية أو طلبات استخدام العلامة التجارية أو أي توضيحات تعاقدية، يرجى مراسلتنا رسمياً عبر Info@niletronix.com.',
          },
        ],
      },
    ],
    matrix: {
      eyebrow: {
        en: 'Contractual Scope Reference',
        ar: 'المرجع المختصر للنطاق التعاقدي',
      },
      title: {
        en: 'Website Overview vs. Signed Project Agreement',
        ar: 'الموقع التعريفي مقابل العقد الهندسي الموقع',
      },
      lead: {
        en: 'How informational materials published online transition into formal, binding engineering deliverables.',
        ar: 'كيف تنتقل المواد التعريفية المنشورة على الموقع إلى مواصفات والتزامات هندسية رسمية ملزمة.',
      },
      columns: [
        { key: 'area', label: { en: 'Scope Area', ar: 'مجال النطاق' } },
        { key: 'website', label: { en: 'Published on Website', ar: 'المنشور على الموقع' } },
        {
          key: 'contract',
          label: { en: 'Signed Project Agreement', ar: 'العقد الفني الموقع' },
        },
      ],
      rows: [
        {
          id: 'specs',
          cells: [
            { en: 'Technical Specs & 3D Previews', ar: 'المواصفات والنماذج ثلاثية الأبعاد' },
            {
              en: 'Illustrative architecture and hardware overview',
              ar: 'عرض توضيحي لمعمارية الأنظمة والأجهزة',
            },
            {
              en: 'Confirmed during site survey and engineering sign-off',
              ar: 'يُعتمد نهائياً أثناء المعاينة الميدانية والاعتماد الهندسي',
            },
          ],
        },
        {
          id: 'commercial',
          cells: [
            { en: 'Commercial & Pricing Terms', ar: 'الأسعار والشروط التجارية' },
            {
              en: 'Non-binding informational presentation only',
              ar: 'محتوى تعريفي لا يشكّل عرضاً سعرياً ملزماً',
            },
            {
              en: 'Governed strictly by approved commercial proposal & contract',
              ar: 'تخضع حصرياً للعرض التجاري المعتمد والعقد الموقع',
            },
          ],
        },
        {
          id: 'delivery',
          cells: [
            { en: 'Supply, Installation & Commissioning', ar: 'التوريد والتركيب والتشغيل' },
            {
              en: 'General description of turnkey integration capabilities',
              ar: 'وصف عام لقدرات التكامل والتنفيذ الميداني',
            },
            {
              en: 'Binding lead times, milestones, and commissioning schedule',
              ar: 'مدد توريد ومراحل تركيب وجدول تشغيل تجريبي ملزم',
            },
          ],
        },
        {
          id: 'sla',
          cells: [
            { en: 'Warranty, Spares & Maintenance', ar: 'الضمان وقطع الغيار والصيانة' },
            {
              en: 'Overview of enterprise lifecycle support approach',
              ar: 'نبذة عن منهجية الدعم الفني والاستمرارية',
            },
            {
              en: 'Defined warranty coverage, spare parts, and agreed SLA schedule',
              ar: 'تغطية ضمان وقطع غيار وصيانة وقائية وفق جدول SLA المتفق عليه',
            },
          ],
        },
      ],
    },
    closing: {
      eyebrow: {
        en: 'Engineering Consultation',
        ar: 'استشارة هندسية وتعاقدية',
      },
      title: {
        en: 'Ready to scope a formal technical proposal?',
        ar: 'هل ترغب في إعداد عرض فني وتعاقدي رسمي لمنشأتك؟',
      },
      description: {
        en: 'Connect with our engineering team to review specifications, hardware schedules, and SLAs tailored to your facility.',
        ar: 'تواصل مع فريقنا الهندسي لمراجعة المواصفات وجداول التوريد وشروط الضمان المناسبة لمنشأتك.',
      },
      primaryCta: {
        en: 'Request a Consultation',
        ar: 'اطلب استشارة فنية',
      },
    },
    companionRoute: '/privacy',
    companionLabel: {
      en: 'Privacy Policy',
      ar: 'سياسة الخصوصية',
    },
    companionSubtitle: {
      en: 'How consultation inquiries and contact details are handled.',
      ar: 'كيفية التعامل مع بيانات الاستشارات والتواصل وحمايتها.',
    },
  },
};
