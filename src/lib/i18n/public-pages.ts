export type PublicLang = 'ar' | 'tr' | 'en';

export interface PublicPagesDict {
  dir: 'rtl' | 'ltr';
  layout: {
    brandName: string;
    nav: {
      home: string;
      pricing: string;
      about: string;
      contact: string;
    };
    login: string;
    startFree: string;
    openMenu: string;
    startTrialMobile: string;
    footerDesc: string;
    quickLinksTitle: string;
    pricingAndPlans: string;
    legalTitle: string;
    privacyPolicy: string;
    termsOfUse: string;
    copyright: (year: number) => string;
    footerTagline: string;
  };
  contactForm: {
    unexpectedError: string;
    successTitle: string;
    successPrefix: string;
    successBrand: string;
    successSuffix: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    factoryLabel: string;
    factoryPlaceholder: string;
    emailLabel: string;
    phoneLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    sendBtn: string;
  };
  auth: {
    backToSite: string;
    loginTitle: string;
    loginSub: string;
    googleLogin: string;
    orEmail: string;
    emailLabel: string;
    passwordLabel: string;
    loginBtn: string;
    loggingIn: string;
    noWorkspace: string;
    startFreeTrial: string;
    registerTitle: string;
    registerSub: string;
    googleContinue: string;
    orByEmail: string;
    factoryNameLabel: string;
    factoryNamePlaceholder: string;
    ownerNameLabel: string;
    ownerNamePlaceholder: string;
    phoneLabel: string;
    registerBtn: string;
    preparingWorkspace: string;
    haveAccount: string;
    loginLink: string;
  };
  track: {
    factoryFallback: string;
    liveTrackingSub: string;
    customerLabel: string;
    modelPrefix: string;
    deliveredBadge: string;
    firstFittingLabel: string;
    deliveryDateLabel: string;
    stepsTitle: string;
    steps: {
      pending: string;
      cutting: string;
      sewing: string;
      embellishment: string;
      final_qc: string;
      ready: string;
    };
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    trialTitle: string;
    trialBadge: string;
    trialDesc: string;
    trialPeriod: string;
    trialFeatures: string[];
    trialCta: string;
    proPopular: string;
    proTitle: string;
    proBadge: string;
    proDesc: string;
    proPeriod: string;
    proFeatures: string[];
    proCta: string;
    securityNote: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  about: {
    badge: string;
    title: string;
    subtitlePrefix: string;
    subtitleBrand: string;
    subtitleSuffix: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    visionTitle: string;
    visionSub: string;
    visionDesc: string;
    pillarsTitle: string;
    pillars: { title: string; description: string }[];
    ctaTitle: string;
    ctaDesc: string;
    ctaStart: string;
    ctaContact: string;
  };
  contact: {
    badge: string;
    title: string;
    subtitle: string;
    fastTitle: string;
    fastDesc: string;
    privacyTitle: string;
    privacyDesc: string;
  };
  privacy: {
    badge: string;
    title: string;
    introPrefix: string;
    introBrand: string;
    introSuffix: string;
    lastUpdated: string;
    sections: { title: string; points: string[] }[];
    contactTitle: string;
    contactDesc: string;
    contactBtn: string;
  };
  terms: {
    badge: string;
    title: string;
    introPrefix: string;
    introBrand: string;
    introSuffix: string;
    lastUpdated: string;
    sections: { title: string; points: string[] }[];
    footerNote: string;
    privacyLink: string;
    contactLink: string;
  };
}

export const publicPagesDictionary: Record<PublicLang, PublicPagesDict> = {
  ar: {
    dir: 'rtl',
    layout: {
      brandName: 'مَشغَل',
      nav: {
        home: 'الرئيسية',
        pricing: 'الأسعار',
        about: 'من نحن',
        contact: 'تواصل معنا',
      },
      login: 'تسجيل الدخول',
      startFree: 'ابدأ مجاناً',
      openMenu: 'فتح القائمة',
      startTrialMobile: 'ابدأ تجربتك المجانية (48 ساعة)',
      footerDesc:
        'نظام تشغيل سحابي متكامل لرقمنة وإدارة مصانع الخياطة ومشاغل الأزياء من لحظة أخذ المقاسات وحتى التسليم النهائي.',
      quickLinksTitle: 'روابط سريعة',
      pricingAndPlans: 'الأسعار والباقات',
      legalTitle: 'السياسات والقانون',
      privacyPolicy: 'سياسة الخصوصية',
      termsOfUse: 'شروط الاستخدام',
      copyright: (year) => `© ${year} مَشغَل OS (Atelier OS). جميع الحقوق محفوظة.`,
      footerTagline: 'مصمم خصيصاً لمشاغل الأزياء ومصانع الخياطة.',
    },
    contactForm: {
      unexpectedError: 'حدث خطأ غير متوقع.',
      successTitle: 'تم استلام رسالتك بنجاح',
      successPrefix: 'شكراً لتواصلك مع فريق ',
      successBrand: 'مَشغَل OS',
      successSuffix:
        '. وصلتنا رسالتك وسنتواصل معك في أقرب وقت عبر رقم الواتساب الذي أدخلته.',
      sendAnother: 'إرسال رسالة أخرى',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: أحمد محمد',
      factoryLabel: 'اسم المصنع أو المشغل',
      factoryPlaceholder: 'مثال: أتيليه النور للأزياء',
      emailLabel: 'البريد الإلكتروني (المسجّل في المصنع إن وُجد)',
      phoneLabel: 'رقم الهاتف / واتساب (مع رمز الدولة)',
      messageLabel: 'تفاصيل الرسالة أو المشكلة',
      messagePlaceholder:
        'اكتب استفسارك أو تفاصيل المشكلة التي تواجهك وسنرد عليك فوراً...',
      sending: 'جاري الإرسال...',
      sendBtn: 'إرسال الرسالة',
    },
    auth: {
      backToSite: 'العودة للموقع',
      loginTitle: 'تسجيل الدخول للمشغل',
      loginSub: 'مرحباً بعودتك إلى مساحة عملك',
      googleLogin: 'تسجيل الدخول بواسطة Google',
      orEmail: 'أو عبر البريد',
      emailLabel: 'البريد الإلكتروني',
      passwordLabel: 'كلمة المرور',
      loginBtn: 'دخول إلى المشغل',
      loggingIn: 'جاري تسجيل الدخول...',
      noWorkspace: 'ليس لديك مساحة عمل؟',
      startFreeTrial: 'ابدأ تجربتك المجانية',
      registerTitle: 'تأسيس مساحة عمل المصنع',
      registerSub: 'ابدأ تجربتك المجانية الكاملة لمدة 48 ساعة',
      googleContinue: 'المتابعة باستخدام Google',
      orByEmail: 'أو باستخدام البريد',
      factoryNameLabel: 'اسم المشغل / المصنع',
      factoryNamePlaceholder: 'مثال: أتيليه النخبة للأزياء',
      ownerNameLabel: 'اسم المالك',
      ownerNamePlaceholder: 'الاسم الكامل',
      phoneLabel: 'رقم الهاتف',
      registerBtn: 'إنشاء الحساب وبدء التجربة المجانية',
      preparingWorkspace: 'جاري تجهيز مساحة العمل...',
      haveAccount: 'لديك حساب مشغل بالفعل؟',
      loginLink: 'تسجيل الدخول',
    },
    track: {
      factoryFallback: 'المشغل',
      liveTrackingSub: 'متابعة حالة الطلب المباشرة',
      customerLabel: 'الزبونة',
      modelPrefix: 'الموديل:',
      deliveredBadge: 'تم التسليم',
      firstFittingLabel: 'موعد البروفا الأولى',
      deliveryDateLabel: 'موعد التسليم المتوقع',
      stepsTitle: 'مراحل تجهيز بدلتكِ',
      steps: {
        pending: 'تم استلام الطلب',
        cutting: 'قيد التفصيل والقص',
        sewing: 'قيد الخياطة',
        embellishment: 'قيد التزيين والتطريز',
        final_qc: 'الفحص النهائي',
        ready: 'جاهز للتسليم',
      },
    },
    pricing: {
      badge: 'جرّب النظام بالكامل لمدة 48 ساعة مجاناً',
      title: 'استثمار بسيط ينهي فوضى المصنع إلى الأبد',
      subtitle:
        'باقة واحدة شاملة بدون رسوم مخفية وبدون تعقيد. ابدأ بتجربة مجانية كاملة لمصنعك، ثم انتقل لباقة الاحتراف متى ما كنت جاهزاً.',
      trialTitle: 'التجربة المجانية',
      trialBadge: '48 ساعة',
      trialDesc: 'اختبر النظام مع فريقك على طلبات حقيقية قبل اتخاذ قرار الاشتراك.',
      trialPeriod: '/ لمدة 48 ساعة',
      trialFeatures: [
        'وصول كامل لجميع أقسام المنصة لمدة 48 ساعة',
        'تسجيل الطلبات و20 مقاساً احترافياً للفساتين والأزياء',
        'إدارة كروت البروفا ورفع صور الموديلات والتعديلات',
        'لوحات منفصلة للمُفصّل والخياط والمزيّن والتقويم الذكي',
        'صفحة تتبع خارجية للزبونة وصندوق رسائل مباشر',
        'بدون بطاقة بنكية لبدء التجربة',
      ],
      trialCta: 'ابدأ التجربة المجانية الآن',
      proPopular: 'الأكثر اختياراً للمصانع',
      proTitle: 'باقة الاحتراف (Pro)',
      proBadge: 'شاملة بالكامل',
      proDesc:
        'كل ما يحتاجه مصنعك لإدارة الإنتاج، الفريق، والزبونات باحترافية يومية.',
      proPeriod: '/ شهرياً',
      proFeatures: [
        'عدد غير محدود من الطلبات والمقاسات وكروت البروفا',
        'إضافة جميع موظفي المصنع (مبيعات، قص، خياطة، تزيين) بصلاحيات دقيقة',
        'مكتبة موديلات سحابية بنظام المجلدات لجميع العمال',
        'تخصيص الهوية البصرية واللوغو والألوان لصفحة تتبع الزبونة',
        'تتبع تلقائي لأسماء العمال في كل مرحلة + فحص نهائي (سون كونترول)',
        'لوحة إدارة وإحصائيات شهرية وأرشفة كاملة للطلبات',
        'عزل تام وحماية كاملة لبيانات المصنع والزبونات',
        'دعم فني مباشر وأولوية في التحديثات الجديدة',
      ],
      proCta: 'ادفع واشترك الآن',
      securityNote:
        'دفع إلكتروني آمن ومشفّر بالكامل. يمكنك التواصل معنا في أي وقت للمساعدة في إعداد مصنعك.',
      faqTitle: 'أسئلة شائعة حول الاشتراك',
      faqs: [
        {
          q: 'ماذا يحدث بعد انتهاء الـ 48 ساعة المجانية؟',
          a: 'تبقى جميع بيانات مصنعك وطلباتك ومقاسات زبوناتك محفوظة بأمان تام. تظهر لك شاشة تفعيل الاشتراك، وبمجرد الاشتراك يُفتح المصنع فوراً من حيث توقفت.',
        },
        {
          q: 'هل يحتاج العمال (الخياط أو المُفصّل) إلى بريد إلكتروني خاص بهم؟',
          a: 'لا، من لوحة الإدارة يمكنك إنشاء حساب لكل عامل خلال ثوانٍ، ويقوم النظام بتوليد بيانات الدخول تلقائياً لتسليمها له.',
        },
        {
          q: 'هل يمكن للمصانع الأخرى رؤية بياناتنا أو موديلاتنا؟',
          a: 'إطلاقاً. كل مصنع يعمل داخل مساحة عمل معزولة تماماً على مستوى قاعدة البيانات، ولا يمكن لأي جهة خارجية الوصول إلى صور الموديلات أو أرقام الزبونات.',
        },
      ],
    },
    about: {
      badge: 'وُلدت من واقع مشاغل الأزياء ومصانع الخياطة',
      title: 'نحوّل إدارة مصنع الخياطة من الورق والفوضى إلى نظام رقمي دقيق',
      subtitlePrefix: '',
      subtitleBrand: 'مَشغَل OS (Atelier OS)',
      subtitleSuffix:
        ' هي منصة سحابية متخصصة صُممت خصيصاً لمصانع الخياطة ومشاغل فساتين السهرة والأعراس، لتجمع المقاسات، البروفات، خطوط الإنتاج، وتواصل الزبونات في مكان واحد سهل وسريع.',
      storyTitle: 'لماذا بنينا مَشغَل OS؟',
      storyP1:
        'يعرف كل صاحب مشغل أو مصنع خياطة حجم الضغط في المواسم: ورقة مقاسات مفقودة، صورة تعديل بروفا ضائعة بين رسائل واتساب، أو زبونة تتصل يومياً للسؤال عن مرحلة فستانها.',
      storyP2:
        'الأنظمة العامة لإدارة المشاريع لم تُصمَّم للخياطين، لذلك بنينا نظاماً يتحدث لغة المشغل الحقيقية: 20 مقاساً دقيقاً، كروت بروفا بالصور، تتبعاً فورياً لاسم كل عامل أنجز مرحلته، ورابط تتبع أنيقاً يحمل شعار مصنعك للزبونة.',
      visionTitle: 'رؤيتنا',
      visionSub: 'تمكين المشاغل العربية والتركية والعالمية',
      visionDesc:
        'أن يصبح كل مشغل ومصنع أزياء قادراً على مضاعفة إنتاجه ورفع جودة التسليم دون زيادة التوتر أو الأخطاء، عبر أداة بسيطة يتقنها جميع العمال من اليوم الأول.',
      pillarsTitle: 'ركائز العمل داخل مَشغَل OS',
      pillars: [
        {
          title: 'سير عمل مخصص لكل قسم',
          description:
            'بدلاً من الفوضى في الدفاتر ومجموعات الدردشة، يحصل كل موظف (استقبال، مُفصّل، خياط، مزيّن) على شاشة واضحة تعرض مهامه فقط.',
        },
        {
          title: 'تقويم ذكي للبروفات والتسليم',
          description:
            'متابعة دقيقة لمواعيد القص، البروفا الأولى والثانية، والتسليم النهائي لمنع التأخير أو تداخل الطلبات في المواسم المزدحمة.',
        },
        {
          title: 'أرشيف سحابي للموديلات',
          description:
            'مكتبة منظمة بالمجلدات لحفظ صور الموديلات والوصول إليها فوراً من أي جهاز داخل المصنع دون ضياع الصور في الهواتف.',
        },
        {
          title: 'خصوصية وأمان كاملان',
          description:
            'عزل تام لبيانات كل مصنع، مع حجب أرقام هواتف الزبونات عن أقسام الإنتاج وحصرها بيد الإدارة والمبيعات فقط.',
        },
      ],
      ctaTitle: 'جاهز لتنظيم مصنعك اليوم؟',
      ctaDesc:
        'ابدأ تجربتك المجانية لمدة 48 ساعة واكتشف الفرق في سرعة ودقة العمل بين أقسامك.',
      ctaStart: 'ابدأ التجربة المجانية',
      ctaContact: 'تواصل معنا للاستفسار',
    },
    contact: {
      badge: 'الدعم الفني والمبيعات',
      title: 'تواصل معنا مباشرة',
      subtitle:
        'سواء كنت صاحب مصنع مسجلاً وتحتاج مساعدة فنية، أو لديك استفسار قبل البدء، اكتب لنا رسالتك وسنتواصل معك فوراً عبر واتساب.',
      fastTitle: 'استجابة سريعة',
      fastDesc:
        'تصل رسالتك مباشرة لفريق الدعم الفني، مع أولوية قصوى للمصانع المشتركة.',
      privacyTitle: 'خصوصية كاملة',
      privacyDesc: 'نستخدم رقم هاتفك وبريدك فقط للرد على استفسارك وحل مشكلتك.',
    },
    privacy: {
      badge: 'حماية البيانات والخصوصية',
      title: 'سياسة الخصوصية',
      introPrefix: 'في منصة ',
      introBrand: 'مَشغَل OS (Atelier OS)',
      introSuffix:
        '، ندرك أن موديلاتك وبيانات زبوناتك هي أثمن ما يملكه مصنعك. توضح هذه السياسة التزامنا الصارم بحماية خصوصيتك وأمان بياناتك.',
      lastUpdated: 'آخر تحديث: نوفمبر 2026',
      sections: [
        {
          title: '1. البيانات التي نقوم بجمعها',
          points: [
            'بيانات الحساب والمصنع: اسم المصنع، البريد الإلكتروني، رقم الهاتف، والشعار أو الهوية البصرية التي تقوم برفعها.',
            'بيانات التشغيل والطلبات: أسماء الزبونات، أرقام الهواتف، المقاسات، مواعيد البروفا والتسليم، وصور الموديلات والتعديلات التي يدخلها فريقك.',
            'بيانات الموظفين: أسماء العمال وأدوارهم الوظيفية داخل مساحة عمل المصنع (مبيعات، مُفصّل، خياط، مزيّن).',
          ],
        },
        {
          title: '2. عزل البيانات التام (Multi-Tenancy & RLS)',
          points: [
            'يتم تخزين بيانات كل مصنع في مساحة عمل معزولة تماماً على مستوى قاعدة البيانات باستخدام سياسات أمان الصفوف (Row Level Security).',
            'لا يمكن لأي مصنع آخر أو مستخدم غير مصرح له الوصول إلى طلباتك، مقاسات زبوناتك، أو مكتبة موديلاتك تحت أي ظرف.',
            'جميع الاتصالات بين متصفحك وخوادم المنصة مشفرة بالكامل عبر بروتوكول HTTPS.',
          ],
        },
        {
          title: '3. خصوصية بيانات الزبونات داخل المصنع',
          points: [
            'أرقام هواتف الزبونات محجوبة تلقائياً عن أقسام الإنتاج (المُفصّل، الخياط، المزيّن) ولا تظهر إلا لصاحب المصنع وموظفي المبيعات فقط.',
            'صفحة تتبع الزبونة الخارجية تعرض حالة تجهيز الطلب وموعد التسليم فقط، وتحجب تماماً المقاسات وأسماء العمال ورقم الهاتف.',
          ],
        },
        {
          title: '4. مشاركة البيانات مع أطراف ثالثة',
          points: [
            'نحن لا نبيع أو نؤجر أو نشارك بيانات مصنعك أو بيانات زبوناتك مع أي جهات إعلانية أو أطراف خارجية.',
            'نستخدم فقط مزودي بنية تحتية سحابية موثوقين (للاستضافة، قواعد البيانات، ومعالجة الدفع الإلكتروني الآمن) وفق أعلى معايير الأمان.',
          ],
        },
        {
          title: '5. ملكية البيانات وحقوقك',
          points: [
            'أنت المالك الحصري لجميع بيانات مصنعك، صور موديلاتك، وسجلات زبوناتك.',
            'يحق لصاحب المصنع تعديل أو حذف أي طلب أو صورة أو حساب موظف في أي وقت مباشرة من لوحة التحكم، كما يمكنك طلب حذف حساب المصنع بالكامل عبر التواصل معنا.',
          ],
        },
      ],
      contactTitle: 'هل لديك استفسار حول خصوصية بياناتك؟',
      contactDesc: 'تواصل مع فريقنا مباشرة وسنرد عليك في أسرع وقت.',
      contactBtn: 'تواصل معنا',
    },
    terms: {
      badge: 'الاتفاقية القانونية',
      title: 'شروط الاستخدام',
      introPrefix: 'توضح هذه الشروط القواعد المنظمة لاستخدام منصة ',
      introBrand: 'مَشغَل OS (Atelier OS)',
      introSuffix: ' والاشتراك في خدماتها السحابية.',
      lastUpdated: 'آخر تحديث: نوفمبر 2026',
      sections: [
        {
          title: '1. القبول والتسجيل',
          points: [
            'باستخدامك لمنصة مَشغَل OS أو إنشاء حساب مصنع جديد، فإنك توافق على الالتزام بهذه الشروط والأحكام.',
            'يتحمل صاحب المصنع (الأدمن) مسؤولية الحفاظ على سرية بيانات الدخول الخاصة به وبحسابات الموظفين التي ينشئها داخل مساحة عمله.',
          ],
        },
        {
          title: '2. التجربة المجانية والاشتراك المدفوع',
          points: [
            'يحصل كل مصنع جديد على فترة تجربة مجانية كاملة لمدة 48 ساعة لاختبار جميع ميزات النظام.',
            'بعد انتهاء الـ 48 ساعة، يتطلب الاستمرار في استخدام مساحة العمل الاشتراك في باقة الاحتراف (100$ شهرياً).',
            'في حال عدم التجديد، يتم قفل الوصول إلى مساحة العمل مؤقتاً مع الاحتفاظ ببياناتك وطلباتك محفوظة حتى إعادة التفعيل.',
          ],
        },
        {
          title: '3. الاستخدام المقبول والمحتوى',
          points: [
            'تُستخدم المنصة حصراً لأغراض إدارة مصانع الخياطة ومشاغل الأزياء وتتبع الطلبات والموديلات.',
            'يُحظر رفع أي محتوى غير قانوني أو محاولة اختراق النظام أو تعطيل خدمات المنصة أو الوصول إلى بيانات مصانع أخرى.',
          ],
        },
        {
          title: '4. توفر الخدمة والتحديثات',
          points: [
            'نلتزم بالعمل المستمر لضمان استقرار المنصة وتوافرها على مدار الساعة، مع إجراء تحديثات دورية لتحسين الأداء وإضافة ميزات جديدة.',
            'قد نقوم بتحديث شروط الاستخدام هذه من وقت لآخر، وسيتم نشر أي تعديل على هذه الصفحة مع تحديث تاريخها.',
          ],
        },
        {
          title: '5. حدود المسؤولية',
          points: [
            'تقدم المنصة أدوات تنظيمية وتقنية لمساعدة مصنعك، ولا تتحمل المنصة مسؤولية أي خلافات تجارية مباشرة بين المصنع وزبوناته أو أخطاء التنفيذ اليدوي في الخياطة.',
          ],
        },
      ],
      footerNote: 'للمزيد حول حماية بياناتك، يرجى مراجعة سياسة الخصوصية.',
      privacyLink: 'سياسة الخصوصية',
      contactLink: 'تواصل معنا',
    },
  },

  tr: {
    dir: 'ltr',
    layout: {
      brandName: 'Atelier',
      nav: {
        home: 'Ana Sayfa',
        pricing: 'Fiyatlar',
        about: 'Hakkımızda',
        contact: 'İletişim',
      },
      login: 'Giriş Yap',
      startFree: 'Ücretsiz Başla',
      openMenu: 'Menüyü aç',
      startTrialMobile: 'Ücretsiz Denemeyi Başlat (48 Saat)',
      footerDesc:
        'Ölçü alımından son teslime kadar terzi atölyelerini ve moda evlerini dijitalleştiren bulut tabanlı işletim sistemi.',
      quickLinksTitle: 'Hızlı Bağlantılar',
      pricingAndPlans: 'Fiyatlar ve Paketler',
      legalTitle: 'Yasal ve Politikalar',
      privacyPolicy: 'Gizlilik Politikası',
      termsOfUse: 'Kullanım Koşulları',
      copyright: (year) => `© ${year} Atelier OS. Tüm hakları saklıdır.`,
      footerTagline: 'Terzi atölyeleri ve moda evleri için özel olarak tasarlandı.',
    },
    contactForm: {
      unexpectedError: 'Beklenmeyen bir hata oluştu.',
      successTitle: 'Mesajınız Başarıyla Alındı',
      successPrefix: '',
      successBrand: 'Atelier OS',
      successSuffix:
        ' ekibiyle iletişime geçtiğiniz için teşekkürler. En kısa sürede WhatsApp üzerinden dönüş yapacağız.',
      sendAnother: 'Başka Bir Mesaj Gönder',
      nameLabel: 'Ad Soyad',
      namePlaceholder: 'Örn: Ahmet Yılmaz',
      factoryLabel: 'Atölye veya Moda Evi Adı',
      factoryPlaceholder: 'Örn: Nur Moda Evi',
      emailLabel: 'E-posta Adresi',
      phoneLabel: 'Telefon / WhatsApp (Ülke Koduyla)',
      messageLabel: 'Mesaj veya Sorun Detayları',
      messagePlaceholder:
        'Sorunuzu veya yaşadığınız sorunu yazın, size hemen dönüş yapalım...',
      sending: 'Gönderiliyor...',
      sendBtn: 'Mesajı Gönder',
    },
    auth: {
      backToSite: 'Siteye Dön',
      loginTitle: 'Atölye Girişi',
      loginSub: 'Çalışma alanınıza tekrar hoş geldiniz',
      googleLogin: 'Google ile Giriş Yap',
      orEmail: 'veya e-posta ile',
      emailLabel: 'E-posta Adresi',
      passwordLabel: 'Şifre',
      loginBtn: 'Atölyeye Giriş Yap',
      loggingIn: 'Giriş yapılıyor...',
      noWorkspace: 'Henüz çalışma alanınız yok mu?',
      startFreeTrial: 'Ücretsiz Denemeyi Başlat',
      registerTitle: 'Atölye Çalışma Alanı Oluştur',
      registerSub: '48 saatlik tam ücretsiz denemenizi başlatın',
      googleContinue: 'Google ile Devam Et',
      orByEmail: 'veya e-posta ile',
      factoryNameLabel: 'Atölye / Moda Evi Adı',
      factoryNamePlaceholder: 'Örn: Elit Moda Evi',
      ownerNameLabel: 'Yönetici Adı',
      ownerNamePlaceholder: 'Ad Soyad',
      phoneLabel: 'Telefon Numarası',
      registerBtn: 'Hesap Oluştur ve Ücretsiz Başla',
      preparingWorkspace: 'Çalışma alanı hazırlanıyor...',
      haveAccount: 'Zaten atölye hesabınız var mı?',
      loginLink: 'Giriş Yap',
    },
    track: {
      factoryFallback: 'Atölye',
      liveTrackingSub: 'Canlı Sipariş Durumu Takibi',
      customerLabel: 'Müşteri',
      modelPrefix: 'Model:',
      deliveredBadge: 'Teslim Edildi',
      firstFittingLabel: 'İlk Prova Tarihi',
      deliveryDateLabel: 'Tahmini Teslim Tarihi',
      stepsTitle: 'Siparişinizin Hazırlık Aşamaları',
      steps: {
        pending: 'Sipariş Alındı',
        cutting: 'Kesim Aşamasında',
        sewing: 'Dikim Aşamasında',
        embellishment: 'Süsleme ve İşleme',
        final_qc: 'Son Kontrol',
        ready: 'Teslime Hazır',
      },
    },
    pricing: {
      badge: 'Tüm sistemi 48 saat boyunca ücretsiz deneyin',
      title: 'Atölyedeki karmaşayı sonsuza dek bitiren akıllı yatırım',
      subtitle:
        'Gizli ücret yok, karmaşa yok. Atölyeniz için 48 saatlik tam ücretsiz deneme ile başlayın, hazır olduğunuzda Pro pakete geçin.',
      trialTitle: 'Ücretsiz Deneme',
      trialBadge: '48 Saat',
      trialDesc:
        'Abone olmadan önce ekibinizle gerçek siparişler üzerinde sistemi test edin.',
      trialPeriod: '/ 48 saat boyunca',
      trialFeatures: [
        '48 saat boyunca tüm platform bölümlerine tam erişim',
        'Sipariş kaydı ve gelinlik/abiye için 20 profesyonel ölçü',
        'Prova kartları, model ve tadilat fotoğraf yükleme',
        'Kesimci, terzi, süslemeci panelleri ve akıllı takvim',
        'Müşteri takip sayfası ve doğrudan mesaj kutusu',
        'Denemeye başlamak için kredi kartı gerekmez',
      ],
      trialCta: 'Ücretsiz Denemeyi Başlat',
      proPopular: 'Atölyelerin En Çok Tercihi',
      proTitle: 'Pro Paket',
      proBadge: 'Her Şey Dahil',
      proDesc:
        'Üretim, ekip ve müşteri yönetimini günlük profesyonellikle sürdürmek için gereken her şey.',
      proPeriod: '/ aylık',
      proFeatures: [
        'Sınırsız sipariş, ölçü kartı ve prova takibi',
        'Tüm atölye çalışanlarını (Satış, Kesim, Terzi, Süsleme) rol yetkileriyle ekleme',
        'Tüm çalışanlar için klasör tabanlı bulut Model Kütüphanesi',
        'Müşteri takip sayfası için logo ve renk özelleştirme',
        'Her aşamada otomatik çalışan kaydı + Son Kontrol (Final QC)',
        'Yönetim paneli, aylık istatistikler ve tam sipariş arşivi',
        'Atölye ve müşteri verileri için tam izolasyon ve güvenlik',
        'Doğrudan teknik destek ve yeni güncellemelerde öncelik',
      ],
      proCta: 'Şimdi Öde ve Abone Ol',
      securityNote:
        'Tamamen şifreli ve güvenli ödeme. Atölyenizi kurarken destek almak için dilediğiniz zaman bize ulaşabilirsiniz.',
      faqTitle: 'Abonelik Hakkında Sık Sorulan Sorular',
      faqs: [
        {
          q: '48 saatlik ücretsiz deneme bitince ne olur?',
          a: 'Tüm atölye verileriniz, siparişleriniz ve müşteri ölçüleriniz güvenle saklanır. Abonelik ekranı açılır ve ödeme yaptığınız anda kaldığınız yerden devam edersiniz.',
        },
        {
          q: 'Çalışanların (terzi veya kesimci) kendi e-posta adresine ihtiyacı var mı?',
          a: 'Hayır. Yönetim panelinden saniyeler içinde çalışan hesabı oluşturabilirsiniz; sistem giriş bilgilerini otomatik üretir.',
        },
        {
          q: 'Diğer atölyeler verilerimizi veya modellerimizi görebilir mi?',
          a: 'Kesinlikle hayır. Her atölye veritabanı düzeyinde tamamen izole edilmiş kendi çalışma alanında çalışır.',
        },
      ],
    },
    about: {
      badge: 'Moda evleri ve terzi atölyelerinin gerçeklerinden doğdu',
      title:
        'Terzi atölyesi yönetimini kağıt ve karmaşadan hassas dijital sisteme dönüştürüyoruz',
      subtitlePrefix: '',
      subtitleBrand: 'Atelier OS',
      subtitleSuffix:
        ', terzi atölyeleri, gelinlik ve abiye moda evleri için özel olarak tasarlanmış; ölçüleri, provaları, üretim hatlarını ve müşteri iletişimini tek yerde toplayan bulut platformudur.',
      storyTitle: 'Atelier OS’u Neden Kurduk?',
      storyP1:
        'Her atölye sahibi sezon yoğunluğunu bilir: kaybolan ölçü kağıtları, WhatsApp gruplarında kaybolan prova tadilat fotoğrafları ve elbisesinin durumunu sormak için her gün arayan müşteriler.',
      storyP2:
        'Genel proje yönetim araçları terziler için yapılmamıştır. Biz atölyenin gerçek dilini konuşan bir sistem kurduk: 20 hassas ölçü, fotoğraflı prova kartları, anlık çalışan takibi ve atölyenizin logosunu taşıyan şık müşteri takip linki.',
      visionTitle: 'Vizyonumuz',
      visionSub: 'Yerel ve global atölyeleri güçlendirmek',
      visionDesc:
        'Her moda evinin ve atölyenin ilk günden tüm çalışanların kolayca kullanabileceği bir araçla üretimini artırıp hata oranını sıfıra indirmesi.',
      pillarsTitle: 'Atelier OS Çalışma Temelleri',
      pillars: [
        {
          title: 'Her Bölüm İçin Özel İş Akışı',
          description:
            'Defter ve sohbet grupları yerine her çalışan (Satış, Kesim, Terzi, Süsleme) yalnızca kendi görevlerini gösteren net bir ekrana sahip olur.',
        },
        {
          title: 'Prova ve Teslim İçin Akıllı Takvim',
          description:
            'Yoğun sezonlarda gecikme ve çakışmaları önlemek için kesim, prova ve son teslim tarihlerinin hassas takibi.',
        },
        {
          title: 'Bulut Model Arşivi',
          description:
            'Telefonlarda kaybolmadan atölyedeki her cihazdan anında erişilebilen klasörlü model kütüphanesi.',
        },
        {
          title: 'Tam Gizlilik ve Güvenlik',
          description:
            'Her atölye için tam veri izolasyonu ve müşteri telefon numaralarının üretim bölümlerinden gizlenmesi.',
        },
      ],
      ctaTitle: 'Atölyenizi bugün düzenlemeye hazır mısınız?',
      ctaDesc:
        '48 saatlik ücretsiz denemenizi başlatın ve bölümleriniz arasındaki hız ve düzen farkını keşfedin.',
      ctaStart: 'Ücretsiz Denemeyi Başlat',
      ctaContact: 'Bilgi İçin İletişime Geçin',
    },
    contact: {
      badge: 'Teknik Destek ve Satış',
      title: 'Bizimle Doğrudan İletişime Geçin',
      subtitle:
        'İster kayıtlı bir atölye sahibi olun ister başlamadan önce sorunuz olsun, mesajınızı yazın; WhatsApp üzerinden size hemen dönüş yapalım.',
      fastTitle: 'Hızlı Yanıt',
      fastDesc:
        'Mesajınız doğrudan teknik destek ekibimize ulaşır, abone atölyelere öncelik tanınır.',
      privacyTitle: 'Tam Gizlilik',
      privacyDesc:
        'Telefon numaranız ve e-postanız yalnızca sorunuzu yanıtlamak için kullanılır.',
    },
    privacy: {
      badge: 'Veri Koruma ve Gizlilik',
      title: 'Gizlilik Politikası',
      introPrefix: '',
      introBrand: 'Atelier OS',
      introSuffix:
        ' olarak modellerinizin ve müşteri verilerinizin atölyenizin en değerli varlığı olduğunu biliyoruz. Bu politika verilerinizi koruma taahhüdümüzü açıklar.',
      lastUpdated: 'Son güncelleme: Kasım 2026',
      sections: [
        {
          title: '1. Topladığımız Veriler',
          points: [
            'Hesap ve Atölye Bilgileri: Atölye adı, e-posta, telefon numarası ve yüklediğiniz logo veya marka kimliği.',
            'Operasyon ve Sipariş Verileri: Müşteri adları, telefonları, ölçüler, prova/teslim tarihleri ve model/tadilat fotoğrafları.',
            'Çalışan Verileri: Atölye çalışma alanındaki personel adları ve rolleri (Satış, Kesim, Terzi, Süsleme).',
          ],
        },
        {
          title: '2. Tam Veri İzolasyonu (Multi-Tenancy & RLS)',
          points: [
            'Her atölyenin verileri veritabanı düzeyinde Satır Düzeyinde Güvenlik (RLS) ile tamamen izole edilir.',
            'Hiçbir başka atölye veya yetkisiz kullanıcı siparişlerinize, ölçülerinize veya model kütüphanenize erişemez.',
            'Tarayıcınız ile sunucularımız arasındaki tüm bağlantılar HTTPS ile tamamen şifrelenir.',
          ],
        },
        {
          title: '3. Atölye İçi Müşteri Gizliliği',
          points: [
            'Müşteri telefon numaraları üretim bölümlerinden (Kesim, Terzi, Süsleme) otomatik olarak gizlenir; yalnızca yönetici ve satış ekibi görebilir.',
            'Dış müşteri takip sayfası yalnızca sipariş aşamasını ve teslim tarihini gösterir; ölçüleri, çalışan adlarını ve telefonu gizler.',
          ],
        },
        {
          title: '4. Üçüncü Taraflarla Veri Paylaşımı',
          points: [
            'Atölye veya müşteri verilerinizi asla reklam şirketlerine veya üçüncü taraflara satmaz, kiralamaz veya paylaşmayız.',
            'Yalnızca en yüksek güvenlik standartlarına sahip güvenilir bulut altyapı ve ödeme sağlayıcılarıyla çalışırız.',
          ],
        },
        {
          title: '5. Veri Mülkiyeti ve Haklarınız',
          points: [
            'Atölyenizin tüm verilerinin, model fotoğraflarının ve müşteri kayıtlarının tek sahibi sizsiniz.',
            'Yönetici dilediği zaman sipariş, fotoğraf veya çalışan hesabını silebilir ya da atölye hesabının tamamen silinmesini talep edebilir.',
          ],
        },
      ],
      contactTitle: 'Veri gizliliğiniz hakkında sorunuz mu var?',
      contactDesc: 'Ekibimizle doğrudan iletişime geçin, en kısa sürede yanıtlayalım.',
      contactBtn: 'İletişime Geç',
    },
    terms: {
      badge: 'Yasal Sözleşme',
      title: 'Kullanım Koşulları',
      introPrefix: 'Bu koşullar, ',
      introBrand: 'Atelier OS',
      introSuffix: ' bulut platformunun kullanımını ve abonelik kurallarını düzenler.',
      lastUpdated: 'Son güncelleme: Kasım 2026',
      sections: [
        {
          title: '1. Kabul ve Kayıt',
          points: [
            'Atelier OS platformunu kullanarak veya yeni atölye hesabı oluşturarak bu kullanım koşullarını kabul etmiş sayılırsınız.',
            'Atölye yöneticisi, kendi hesabının ve oluşturduğu çalışan hesaplarının giriş bilgilerinin gizliliğinden sorumludur.',
          ],
        },
        {
          title: '2. Ücretsiz Deneme ve Ücretli Abonelik',
          points: [
            'Her yeni atölye, tüm özellikleri test etmek için 48 saatlik tam ücretsiz deneme süresi alır.',
            '48 saat sonunda çalışma alanını kullanmaya devam etmek için Pro Pakete ($100/ay) abone olunması gerekir.',
            'Yenileme yapılmazsa çalışma alanı erişimi geçici olarak kilitlenir; verileriniz yeniden aktifleştirilene kadar güvenle saklanır.',
          ],
        },
        {
          title: '3. Kabul Edilebilir Kullanım',
          points: [
            'Platform yalnızca terzi atölyesi, moda evi yönetimi ve sipariş/model takibi amacıyla kullanılır.',
            'Yasa dışı içerik yüklemek, sisteme müdahale etmeye çalışmak veya başka atölyelerin verilerine erişmeye çalışmak yasaktır.',
          ],
        },
        {
          title: '4. Hizmet Sürekliliği ve Güncellemeler',
          points: [
            'Platformun kesintisiz ve kararlı çalışması için sürekli çalışıyor, performans ve yeni özellik güncellemeleri sunuyoruz.',
            'Bu koşullar zaman zaman güncellenebilir; değişiklikler güncellenmiş tarihle bu sayfada yayınlanır.',
          ],
        },
        {
          title: '5. Sorumluluk Sınırı',
          points: [
            'Platform organizasyonel ve teknik araçlar sunar; atölye ile müşterileri arasındaki ticari anlaşmazlıklardan veya el işçiliği hatalarından sorumlu tutulamaz.',
          ],
        },
      ],
      footerNote:
        'Veri koruması hakkında daha fazla bilgi için Gizlilik Politikamızı inceleyin.',
      privacyLink: 'Gizlilik Politikası',
      contactLink: 'İletişim',
    },
  },

  en: {
    dir: 'ltr',
    layout: {
      brandName: 'Atelier',
      nav: {
        home: 'Home',
        pricing: 'Pricing',
        about: 'About Us',
        contact: 'Contact',
      },
      login: 'Log In',
      startFree: 'Start Free',
      openMenu: 'Open menu',
      startTrialMobile: 'Start Free Trial (48 Hours)',
      footerDesc:
        'An all-in-one cloud operating system built to digitize tailoring factories and fashion ateliers from measurements to final delivery.',
      quickLinksTitle: 'Quick Links',
      pricingAndPlans: 'Pricing & Plans',
      legalTitle: 'Legal & Policies',
      privacyPolicy: 'Privacy Policy',
      termsOfUse: 'Terms of Use',
      copyright: (year) => `© ${year} Atelier OS. All rights reserved.`,
      footerTagline: 'Purpose-built for fashion ateliers and tailoring factories.',
    },
    contactForm: {
      unexpectedError: 'An unexpected error occurred.',
      successTitle: 'Message Received Successfully',
      successPrefix: 'Thank you for contacting ',
      successBrand: 'Atelier OS',
      successSuffix:
        '. We have received your message and will reach out shortly via WhatsApp.',
      sendAnother: 'Send Another Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Sarah Smith',
      factoryLabel: 'Factory or Atelier Name',
      factoryPlaceholder: 'e.g. Noor Fashion Atelier',
      emailLabel: 'Email Address',
      phoneLabel: 'Phone / WhatsApp (with Country Code)',
      messageLabel: 'Message or Issue Details',
      messagePlaceholder:
        'Write your inquiry or details of your issue and we will reply promptly...',
      sending: 'Sending...',
      sendBtn: 'Send Message',
    },
    auth: {
      backToSite: 'Back to Site',
      loginTitle: 'Atelier Sign In',
      loginSub: 'Welcome back to your workspace',
      googleLogin: 'Sign in with Google',
      orEmail: 'or with email',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      loginBtn: 'Enter Workspace',
      loggingIn: 'Signing in...',
      noWorkspace: "Don't have a workspace yet?",
      startFreeTrial: 'Start Free Trial',
      registerTitle: 'Create Your Factory Workspace',
      registerSub: 'Start your full 48-hour free trial today',
      googleContinue: 'Continue with Google',
      orByEmail: 'or with email',
      factoryNameLabel: 'Atelier / Factory Name',
      factoryNamePlaceholder: 'e.g. Elite Fashion Atelier',
      ownerNameLabel: 'Owner Name',
      ownerNamePlaceholder: 'Full Name',
      phoneLabel: 'Phone Number',
      registerBtn: 'Create Account & Start Free Trial',
      preparingWorkspace: 'Preparing workspace...',
      haveAccount: 'Already have an atelier account?',
      loginLink: 'Log In',
    },
    track: {
      factoryFallback: 'Atelier',
      liveTrackingSub: 'Live Order Status Tracking',
      customerLabel: 'Customer',
      modelPrefix: 'Model:',
      deliveredBadge: 'Delivered',
      firstFittingLabel: 'First Fitting Date',
      deliveryDateLabel: 'Expected Delivery Date',
      stepsTitle: 'Your Dress Preparation Stages',
      steps: {
        pending: 'Order Received',
        cutting: 'Cutting in Progress',
        sewing: 'Sewing in Progress',
        embellishment: 'Embellishment & Detailing',
        final_qc: 'Final Quality Check',
        ready: 'Ready for Delivery',
      },
    },
    pricing: {
      badge: 'Try the entire platform free for 48 hours',
      title: 'A simple investment that ends atelier chaos forever',
      subtitle:
        'One all-inclusive plan with no hidden fees. Start with a full 48-hour free trial for your factory, then upgrade to Pro whenever you are ready.',
      trialTitle: 'Free Trial',
      trialBadge: '48 Hours',
      trialDesc: 'Test the platform with your team on real orders before subscribing.',
      trialPeriod: '/ for 48 hours',
      trialFeatures: [
        'Full access to every module for 48 hours',
        'Order intake with 20 professional tailoring measurements',
        'Fitting cards with model & alteration photo uploads',
        'Dedicated boards for Cutter, Tailor, Embellisher & Smart Calendar',
        'External customer tracking page & direct message inbox',
        'No credit card required to start',
      ],
      trialCta: 'Start Free Trial Now',
      proPopular: 'Most Popular for Ateliers',
      proTitle: 'Pro Plan',
      proBadge: 'All-Inclusive',
      proDesc:
        'Everything your factory needs to manage production, staff, and customers daily.',
      proPeriod: '/ month',
      proFeatures: [
        'Unlimited orders, measurement forms, and fitting cards',
        'Add all factory staff (Sales, Cutter, Tailor, Embellisher) with role permissions',
        'Folder-based cloud Model Library shared across all staff',
        'Custom logo, colors, and branding for your customer tracking page',
        'Automatic worker tracking per stage + Final QC authorization',
        'Admin dashboard, monthly statistics, and full order archiving',
        'Complete multi-tenant isolation & protection for factory data',
        'Direct technical support and priority access to new updates',
      ],
      proCta: 'Pay & Subscribe Now',
      securityNote:
        '100% encrypted and secure online payment. Contact us anytime for help setting up your factory.',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'What happens after the 48-hour free trial ends?',
          a: 'All your factory data, orders, and customer measurements remain safely stored. You will see the subscription screen, and once activated, you resume right where you left off.',
        },
        {
          q: 'Do workers (tailors or cutters) need their own email addresses?',
          a: 'No. From the Admin Panel you can create a worker account in seconds, and the system automatically generates login credentials to hand to them.',
        },
        {
          q: 'Can other factories see our data or models?',
          a: 'Never. Every factory operates in a completely isolated workspace enforced at the database level.',
        },
      ],
    },
    about: {
      badge: 'Built from the real workflows of fashion ateliers & tailoring factories',
      title:
        'Transforming tailoring factory management from paper chaos to digital precision',
      subtitlePrefix: '',
      subtitleBrand: 'Atelier OS',
      subtitleSuffix:
        ' is a specialized cloud platform built for tailoring factories and bridal/evening-wear ateliers—bringing measurements, fittings, production lines, and customer tracking into one fast workspace.',
      storyTitle: 'Why We Built Atelier OS',
      storyP1:
        'Every atelier owner knows peak-season pressure: lost measurement sheets, fitting alteration photos buried in WhatsApp chats, and customers calling daily to ask about their dress.',
      storyP2:
        'Generic project tools were not built for tailors. We built a system that speaks the real language of the workshop: 20 precise measurements, photo fitting cards, live worker accountability, and a branded tracking link for every customer.',
      visionTitle: 'Our Vision',
      visionSub: 'Empowering ateliers locally and globally',
      visionDesc:
        'Enabling every fashion atelier to double output and elevate delivery quality without added stress, using a simple tool every worker masters on day one.',
      pillarsTitle: 'Core Pillars of Atelier OS',
      pillars: [
        {
          title: 'Role-Specific Workflows',
          description:
            'Instead of notebooks and chat groups, every worker (Sales, Cutter, Tailor, Embellisher) gets a clean screen showing only their tasks.',
        },
        {
          title: 'Smart Fitting & Delivery Calendar',
          description:
            'Precise tracking of cutting, first/second fittings, and final delivery deadlines to prevent delays during busy seasons.',
        },
        {
          title: 'Cloud Model Archive',
          description:
            'A folder-organized library to store model photos and access them instantly from any device in the factory.',
        },
        {
          title: 'Complete Privacy & Security',
          description:
            'Full data isolation per factory, with customer phone numbers hidden from production departments and restricted to Admin & Sales.',
        },
      ],
      ctaTitle: 'Ready to organize your factory today?',
      ctaDesc:
        'Start your 48-hour free trial and experience the difference in speed and accuracy across your departments.',
      ctaStart: 'Start Free Trial',
      ctaContact: 'Contact Us',
    },
    contact: {
      badge: 'Technical Support & Sales',
      title: 'Contact Us Directly',
      subtitle:
        'Whether you are a registered factory owner needing support or have a question before starting, send us a message and we will reach out immediately via WhatsApp.',
      fastTitle: 'Fast Response',
      fastDesc:
        'Your message goes directly to our support team, with top priority for subscribed factories.',
      privacyTitle: 'Full Privacy',
      privacyDesc:
        'We use your phone and email solely to respond to your inquiry and assist you.',
    },
    privacy: {
      badge: 'Data Protection & Privacy',
      title: 'Privacy Policy',
      introPrefix: 'At ',
      introBrand: 'Atelier OS',
      introSuffix:
        ', we understand that your designs and customer data are your factory’s most valuable assets. This policy outlines our strict commitment to protecting your privacy.',
      lastUpdated: 'Last updated: November 2026',
      sections: [
        {
          title: '1. Data We Collect',
          points: [
            'Account & Factory Data: Factory name, email, phone number, and any logo or branding assets you upload.',
            'Operations & Order Data: Customer names, phone numbers, measurements, fitting/delivery dates, and model/alteration photos.',
            'Staff Data: Worker names and job roles within your factory workspace (Sales, Cutter, Tailor, Embellisher).',
          ],
        },
        {
          title: '2. Complete Data Isolation (Multi-Tenancy & RLS)',
          points: [
            'Each factory’s data is stored in a completely isolated workspace enforced at the database level via Row Level Security (RLS).',
            'No other factory or unauthorized user can ever access your orders, measurements, or model library.',
            'All connections between your browser and our servers are fully encrypted via HTTPS.',
          ],
        },
        {
          title: '3. Customer Privacy Inside the Factory',
          points: [
            'Customer phone numbers are automatically hidden from production roles (Cutter, Tailor, Embellisher) and visible only to Admin & Sales.',
            'The external customer tracking page displays only order status and delivery date, hiding measurements, worker names, and phone numbers.',
          ],
        },
        {
          title: '4. Third-Party Data Sharing',
          points: [
            'We never sell, rent, or share your factory or customer data with advertisers or external parties.',
            'We only rely on trusted cloud infrastructure and secure payment processors adhering to industry-standard security.',
          ],
        },
        {
          title: '5. Data Ownership & Your Rights',
          points: [
            'You are the exclusive owner of all your factory data, model photos, and customer records.',
            'Factory admins may edit or delete any order, photo, or worker account at any time, or request full factory account deletion by contacting us.',
          ],
        },
      ],
      contactTitle: 'Have a question about your data privacy?',
      contactDesc: 'Reach out to our team directly and we will respond promptly.',
      contactBtn: 'Contact Us',
    },
    terms: {
      badge: 'Legal Agreement',
      title: 'Terms of Use',
      introPrefix: 'These terms govern your access to and subscription for the ',
      introBrand: 'Atelier OS',
      introSuffix: ' cloud platform.',
      lastUpdated: 'Last updated: November 2026',
      sections: [
        {
          title: '1. Acceptance & Registration',
          points: [
            'By using Atelier OS or creating a factory account, you agree to comply with these Terms of Use.',
            'The factory owner (Admin) is responsible for maintaining the confidentiality of their login credentials and those of staff accounts created under their workspace.',
          ],
        },
        {
          title: '2. Free Trial & Paid Subscription',
          points: [
            'Every new factory receives a full 48-hour free trial to test all platform features.',
            'After 48 hours, continued access requires subscribing to the Pro Plan ($100/month).',
            'If not renewed, workspace access is temporarily locked while your data and orders remain safely preserved until reactivation.',
          ],
        },
        {
          title: '3. Acceptable Use',
          points: [
            'The platform is intended exclusively for managing tailoring factories, fashion ateliers, orders, and models.',
            'Uploading illegal content, attempting to breach security, or accessing another factory’s data is strictly prohibited.',
          ],
        },
        {
          title: '4. Service Availability & Updates',
          points: [
            'We continuously maintain platform stability and release regular performance and feature updates.',
            'We may update these terms periodically; changes will be posted on this page with an updated date.',
          ],
        },
        {
          title: '5. Limitation of Liability',
          points: [
            'Atelier OS provides organizational and technical tools and is not liable for commercial disputes between a factory and its customers or manual tailoring errors.',
          ],
        },
      ],
      footerNote:
        'For more details on how we protect your data, please review our Privacy Policy.',
      privacyLink: 'Privacy Policy',
      contactLink: 'Contact Us',
    },
  },
};

export function getPublicPagesDict(lang?: string | null): PublicPagesDict {
  if (lang === 'tr' || lang === 'en' || lang === 'ar') {
    return publicPagesDictionary[lang];
  }
  return publicPagesDictionary.ar;
}