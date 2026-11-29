export type WorkspaceLang = "ar" | "tr" | "en";

export interface WorkspaceDictionary {
  dir: "rtl" | "ltr";
  months: string[];
  nav: {
    orders: string;
    messages: string;
    cutter: string;
    tailor: string;
    embellishment: string;
    calendar: string;
    models: string;
    admin: string;
    logout: string;
  };
  roles: {
    admin: string;
    sales: string;
    cutter: string;
    tailor: string;
    embellisher: string;
  };
  statuses: {
    pending: string;
    cutting: string;
    cut_done: string;
    sewing: string;
    embellishment: string;
    final_qc: string;
    ready: string;
    delivered: string;
  };
  layout: {
    expiryBanner: (days: number) => string;
    renewSubscription: string;
    maintenanceTitle: string;
    maintenanceDesc: string;
    paywallTitle: string;
    paywallDesc: string;
    payNow: string;
    viewPlans: string;
  };
  common: {
    search: string;
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    confirmDelete: string;
    addNewOrder: string;
    allActive: string;
    inProgress: string;
    fittingRework: string;
    readyForDelivery: string;
    archive: string;
    unspecified: string;
  };
  workspacePage: {
    title: string;
    totalOrders: (count: number) => string;
    addNewOrder: string;
  };
  orderCard: {
    noModel: string;
    salesBy: string;
    fitting: string;
    delivery: string;
  };
  shareTracking: {
    whatsappBtn: string;
    copyLink: string;
    copied: string;
    preview: string;
    previewTitle: string;
    whatsappMessage: (customerName: string, url: string) => string;
  };
  branding: {
    uploadError: string;
    logoUploadError: string;
    bgUploadError: string;
    saveError: string;
    saveSuccess: string;
    identityTitle: string;
    identityDesc: string;
    factoryNameLabel: string;
    factoryNamePlaceholder: string;
    logoLabel: string;
    logoAlt: string;
    uploading: string;
    uploadLogo: string;
    deleteLogo: string;
    customerPageTitle: string;
    customerPageDesc: string;
    resetDefaults: string;
    primaryColorLabel: string;
    bgColorLabel: string;
    bgImageLabel: string;
    bgImageAlt: string;
    noImage: string;
    uploadBgImage: string;
    removeBgImage: string;
    saveBtn: string;
  };
  admin: {
    panelTitle: string;
    factoryFallback: string;
    backToSite: string;
    support: string;
    tabs: {
      stats: string;
      team: string;
      subscription: string;
      branding: string;
    };
    languageSectionTitle: string;
    languageSectionDesc: string;
    languageSaved: string;
    languageError: string;
    thisMonth: string;
    allMonths: string;
    periodLabel: string;
    statsCards: {
      totalInPeriod: string;
      deliveredInPeriod: string;
      inProgress: string;
      rework: string;
      ready: string;
      allTime: string;
    };
    stagesTitle: string;
    stages: {
      pending: string;
      cutting: string;
      sewing: string;
      embellishment: string;
    };
    team: {
      addTitle: string;
      fullName: string;
      fullNamePlaceholder: string;
      roleLabel: string;
      emailLabel: string;
      passwordLabel: string;
      qcCheckbox: string;
      creating: string;
      addBtn: string;
      listTitle: string;
      unnamed: string;
      qcBadge: string;
      emailShort: string;
      passShort: string;
      copied: string;
      copyLogin: string;
      copyFull: string;
      revokeQc: string;
      grantQc: string;
      createdMsg: (name: string) => string;
    };
    sub: {
      currentPlan: string;
      proPlan: string;
      trialPlan: string;
      activeBadge: string;
      trialBadge: string;
      manageBtn: string;
      upgradeBtn: string;
      startDate: string;
      endDate: string;
      remaining: string;
      dayUnit: string;
      expired: string;
      expiryWarn: (d: number) => string;
      renewNow: string;
      featuresTitle: string;
      features: string[];
      historyTitle: string;
      subCount: string;
      colPlan: string;
      colDate: string;
      colStatus: string;
      proShort: string;
      trialShort: string;
      statusActive: string;
      statusTrial: string;
    };
  };
  newOrderPage: { backToWorkspace: string; title: string };
  orderDetails: {
    back: string;
    unnamed: string;
    whatsapp: string;
    whatsappMsg: (name: string) => string;
    noFittings: string;
    workTeamTitle: string;
    staffLabels: {
      sales: string;
      cutter: string;
      tailor: string;
      embellisher: string;
      qc: string;
    };
  };
  fittingCard: {
    stages: { first: string; second: string; third: string; final: string };
    defaultStage: string;
    photosCount: (count: number) => string;
    stageLabel: string;
    dateLabel: string;
    notesLabel: string;
    editImagesLabel: string;
    uploadingImages: string;
    addNewImages: string;
    saveEdits: string;
    requiredNotesTitle: string;
    noNotes: string;
    noImages: string;
    editBtn: string;
    deleteBtn: string;
    confirmDeletePrompt: string;
    uploadFailed: (name: string) => string;
    uploadErrorGeneric: string;
  };
  productionActions: {
    startSewing: string;
    finishSewing: string;
    startEmbellishment: string;
    finishEmbellishment: string;
    passFinalQc: string;
    updating: string;
    sendRework: string;
    actionFailed: string;
  };
  newOrderForm: {
    uploadError: string;
    customerSectionTitle: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    phoneLabel: string;
    modelNameLabel: string;
    modelNamePlaceholder: string;
    firstFittingLabel: string;
    deliveryDateLabel: string;
    measurementsTitle: string;
    cm: string;
    bodyTypePlaceholder: string;
    cupSizePlaceholder: string;
    groups: {
      bodyChest: string;
      waistHips: string;
      shoulderTop: string;
      sleeves: string;
    };
    fields: Record<string, string>;
    imagesTitle: string;
    uploading: string;
    uploadPrompt: string;
    uploadMultiHint: string;
    notesTitle: string;
    notesPlaceholder: string;
    savingOrder: string;
    saveOrderBtn: string;
  };
  orderBasicAccordion: {
    title: string;
    noMeasurements: string;
    modelNameLabel: string;
    notesTitle: string;
    editNotes: string;
    addNote: string;
    notesPlaceholder: string;
    saveNotes: string;
    noNotes: string;
    modelImagesTitle: string;
    addImages: string;
    modelImageAlt: string;
    deliveryDateLabel: string;
    firstFittingLabel: string;
  };
  newFittingForm: {
    addedSuccess: string;
    addBtn: string;
    formTitle: string;
    closeForm: string;
    notesLabel: string;
    notesPlaceholder: string;
    imagesOptional: string;
    uploadPrompt: string;
    uploadMultiHint: string;
    saveBtn: string;
    unexpectedError: string;
  };
  archiveDelete: {
    title: string;
    deliveredBadge: string;
    archiveBtn: string;
    archiving: string;
    confirmArchiveBtn: string;
    deleteBtn: string;
    deleting: string;
    confirmDeleteBtn: string;
    archiveError: string;
    deleteError: string;
  };
  messagesInbox: {
    title: string;
    subtitle: string;
    markAllRead: string;
    newTab: string;
    allMessages: (count: number) => string;
    noNewMessages: string;
    emptyInbox: string;
    newBadge: string;
    modelPrefix: string;
    replyWhatsapp: string;
    openOrder: string;
    markRead: string;
    whatsappReplyText: (name: string) => string;
  };
  boards: {
    cutterTitle: string;
    cutterDesc: string;
    tailorTitle: string;
    tailorDesc: string;
    embellishmentTitle: string;
    embellishmentDesc: string;
  };
  calendarPage: {
    title: string;
    subtitle: string;
    deliveryEvent: string;
    firstFittingEvent: string;
    defaultFittingEvent: string;
    fittingStages: {
      first: string;
      second: string;
      final: string;
      extra: string;
    };
  };
  modelLibrary: {
    title: string;
    subtitle: string;
    createFolderBtn: string;
    searchPlaceholder: string;
    noFolders: string;
    noFoldersHint: string;
    photosCount: (count: number) => string;
    foldersBack: string;
    addPhotos: string;
    uploading: string;
    emptyFolder: string;
    emptyFolderHint: string;
    uploadErrorOne: string;
    uploadErrorGeneric: string;
    folderNameRequired: string;
    newNameRequired: string;
    renameOption: string;
    deleteOption: string;
    createModalTitle: string;
    modelNameLabel: string;
    modelNamePlaceholder: string;
    createBtn: string;
    renameModalTitle: string;
    newNameLabel: string;
    deleteModalTitle: string;
    deleteModalDesc: (name: string) => string;
    deletePermanentBtn: string;
  };
  factoryCalendar: {
    weekdays: string[];
    addToCuttingError: string;
    prevMonth: string;
    nextMonth: string;
    today: string;
    filterAll: string;
    filterPendingCut: string;
    filterDelivery: string;
    filterFitting: string;
    legendAvailable: string;
    legendBusy: string;
    moreEvents: (count: number) => string;
    dayAppointments: string;
    ordersCount: (count: number) => string;
    noEventsDay: string;
    addToCuttingBtn: string;
    takenInProgress: string;
  };
  productionBoards: {
    activeTasks: (count: number) => string;
    myHistory: (count: number) => string;
    searchPlaceholder: string;
    noTailorActive: string;
    noEmbellishmentActive: string;
    noHistory: string;
    qcAuthorized: string;
    cutByPrefix: string;
    sewnByPrefix: string;
    embellishedByPrefix: string;
    qcByPrefix: string;
    cutterCuttingTitle: string;
    cutterCuttingEmpty: string;
    cutterDoneTitle: string;
    cutterDoneEmpty: string;
    cutterUpdateError: string;
    cutterConfirmPrompt: string;
    cutterConfirmYes: string;
    cutterDoneBtn: string;
    cutterReturnTitle: string;
    cutterSentToLog: string;
    cutterLogSearchPlaceholder: string;
    cutterNoLogMatches: string;
  };
}

export const workspaceDictionary: Record<WorkspaceLang, WorkspaceDictionary> = {
  ar: {
    dir: "rtl",
    months: [
      "يناير",
      "فبراير",
      "مارس",
      "أبريل",
      "مايو",
      "يونيو",
      "يوليو",
      "أغسطس",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر",
    ],
    nav: {
      orders: "الطلبات",
      messages: "صندوق الرسائل",
      cutter: "لوحة المُفصّل",
      tailor: "لوحة الخياط",
      embellishment: "لوحة التزيين",
      calendar: "التقويم",
      models: "مكتبة الموديلات",
      admin: "لوحة الإدارة",
      logout: "تسجيل الخروج",
    },
    roles: {
      admin: "مدير / أدمن",
      sales: "مبيعات واستقبال",
      cutter: "مُفصّل (قص)",
      tailor: "خياط",
      embellisher: "مزيّن",
    },
    statuses: {
      pending: "لم يبدأ",
      cutting: "قيد القص",
      cut_done: "تم القص",
      sewing: "قيد الخياطة",
      embellishment: "قيد التزيين",
      final_qc: "سون كونترول",
      ready: "جاهز للتسليم",
      delivered: "تم التسليم",
    },
    layout: {
      expiryBanner: (days) =>
        `تنبيه: يتبقى ${days} ${days === 1 ? "يوم" : "أيام"} فقط على انتهاء اشتراك المصنع.`,
      renewSubscription: "تجديد الاشتراك",
      maintenanceTitle: "النظام قيد التحديث",
      maintenanceDesc:
        "النظام متوقف حالياً لإجراء بعض التحديثات أو الصيانة. يرجى مراجعة إدارة المصنع للمزيد من التفاصيل.",
      paywallTitle: "تفعيل الاشتراك مطلوب",
      paywallDesc:
        "عذراً، انتهت الفترة التجريبية لمصنعك. يرجى تفعيل اشتراكك لضمان استمرارية العمل وعدم توقف فريق الإنتاج.",
      payNow: "ادفع واشترك الآن",
      viewPlans: "عرض الباقات والاشتراكات",
    },
    common: {
      search: "بحث...",
      save: "حفظ",
      saving: "جاري الحفظ...",
      cancel: "إلغاء",
      delete: "حذف",
      confirmDelete: "تأكيد الحذف",
      addNewOrder: "+ إضافة طلب جديد",
      allActive: "الكل النشط",
      inProgress: "قيد العمل",
      fittingRework: "تعديل بروفا",
      readyForDelivery: "جاهز للتسليم",
      archive: "الأرشيف (تم التسليم)",
      unspecified: "غير محدد",
    },
    workspacePage: {
      title: "طلبات المشغل",
      totalOrders: (c) => `إجمالي الطلبات المسجلة: ${c}`,
      addNewOrder: "إضافة طلب جديد",
    },
    orderCard: {
      noModel: "بدون اسم موديل",
      salesBy: "المبيعات:",
      fitting: "بروفا:",
      delivery: "التسليم:",
    },
    shareTracking: {
      whatsappBtn: "إرسال رابط التتبع عبر واتساب",
      copyLink: "نسخ الرابط",
      copied: "تم النسخ",
      preview: "معاينة",
      previewTitle: "معاينة صفحة الزبونة",
      whatsappMessage: (n, u) =>
        `مرحباً ${n}، يمكنكِ متابعة حالة طلبكِ مباشرة عبر الرابط التالي:\n${u}`,
    },
    branding: {
      uploadError: "فشل رفع الصورة. تأكد من حجم الصورة وحاول مجدداً.",
      logoUploadError: "حدث خطأ أثناء رفع اللوغو.",
      bgUploadError: "حدث خطأ أثناء رفع الخلفية.",
      saveError: "تعذر حفظ التعديلات.",
      saveSuccess: "تم حفظ هوية المصنع وتخصيص صفحة الزبونة بنجاح.",
      identityTitle: "اسم المصنع واللوغو",
      identityDesc:
        "يظهر الاسم واللوغو في شريط التنقل لجميع العمال وفي صفحة تتبع الزبونة",
      factoryNameLabel: "اسم المصنع / المشغل",
      factoryNamePlaceholder: "مثال: أتيليه إرسان للأزياء",
      logoLabel: "شعار المصنع (اللوغو)",
      logoAlt: "شعار المصنع",
      uploading: "جاري الرفع...",
      uploadLogo: "رفع لوغو جديد",
      deleteLogo: "حذف اللوغو",
      customerPageTitle: "تخصيص صفحة تتبع الزبونة",
      customerPageDesc:
        "تُطبّق هذه الألوان والخلفية على رابط التتبع الخارجي الذي تراه الزبونة فقط",
      resetDefaults: "استعادة الافتراضي",
      primaryColorLabel: "اللون الأساسي (الأزرار والعناوين)",
      bgColorLabel: "لون خلفية الصفحة",
      bgImageLabel:
        "صورة خلفية لصفحة الزبونة (اختياري — تظهر بطبقة ناعمة خلف البطاقة)",
      bgImageAlt: "خلفية صفحة الزبونة",
      noImage: "بدون صورة",
      uploadBgImage: "رفع صورة خلفية",
      removeBgImage: "إزالة الخلفية",
      saveBtn: "حفظ إعدادات الهوية",
    },
    admin: {
      panelTitle: "لوحة الإدارة",
      factoryFallback: "المصنع",
      backToSite: "العودة إلى الموقع",
      support: "الدعم الفني",
      tabs: {
        stats: "الإحصائيات",
        team: "إدارة الفريق",
        subscription: "الاشتراك",
        branding: "الهوية واللغة",
      },
      languageSectionTitle: "لغة مساحة عمل المصنع",
      languageSectionDesc:
        "تتوحد اللغة المختارة هنا تلقائياً لجميع الموظفين داخل مصنعك.",
      languageSaved: "تم حفظ لغة المصنع الموحدة بنجاح.",
      languageError: "تعذر حفظ اللغة.",
      thisMonth: "(هذا الشهر)",
      allMonths: "جميع الأشهر (الإجمالي العام)",
      periodLabel: "عرض إحصائيات الفترة:",
      statsCards: {
        totalInPeriod: "الطلبات الواردة في الفترة",
        deliveredInPeriod: "تم تسليمها في الفترة",
        inProgress: "قيد العمل حالياً",
        rework: "في تعديل البروفا",
        ready: "جاهز للتسليم",
        allTime: "إجمالي طلبات المصنع (منذ البداية)",
      },
      stagesTitle: "توزيع طلبات الفترة على الأقسام",
      stages: {
        pending: "لم يبدأ",
        cutting: "القص",
        sewing: "الخياطة",
        embellishment: "التزيين والفحص",
      },
      team: {
        addTitle: "إضافة موظف أو أدمن جديد",
        fullName: "الاسم الحقيقي",
        fullNamePlaceholder: "مثال: أحمد نايف",
        roleLabel: "القسم / الدور الوظيفي",
        emailLabel: "إيميل الدخول (يتولد تلقائياً ويمكن تعديله)",
        passwordLabel: "كلمة المرور (6 أحرف أو أرقام على الأقل)",
        qcCheckbox: "منح صلاحية الفحص الأخير (سون كونترول) لهذا المزيّن",
        creating: "جاري الإنشاء...",
        addBtn: "+ إضافة للفريق",
        listTitle: "فريق العمل",
        unnamed: "بدون اسم",
        qcBadge: "صلاحية سون كونترول",
        emailShort: "الإيميل:",
        passShort: "كلمة المرور:",
        copied: "تم النسخ",
        copyLogin: "نسخ الدخول",
        copyFull: "نسخ بيانات الدخول",
        revokeQc: "إلغاء سون كونترول",
        grantQc: "تفعيل سون كونترول",
        createdMsg: (name) =>
          `تم إنشاء حساب (${name}) بنجاح! انسخ بيانات الدخول وأرسلها له:`,
      },
      sub: {
        currentPlan: "الباقة الحالية",
        proPlan: "باقة الاحتراف للمصانع (Pro Plan — 100$ / شهرياً)",
        trialPlan: "الفترة التجريبية المجانية (48 ساعة)",
        activeBadge: "نشط ومفعّل",
        trialBadge: "تجريبي",
        manageBtn: "إدارة / تجديد الباقة",
        upgradeBtn: "ترقية الآن",
        startDate: "تاريخ بداية الاشتراك",
        endDate: "تاريخ انتهاء الصلاحية",
        remaining: "المدة المتبقية",
        dayUnit: "يوم",
        expired: "منتهي",
        expiryWarn: (d) =>
          `تنبيه: يتبقى ${d} يوم فقط على انتهاء الاشتراك. يرجى التجديد لتجنب توقف العمل.`,
        renewNow: "تجديد الاشتراك الآن",
        featuresTitle: "امتيازات الباقة المفعّلة لمصنعك",
        features: [
          "مساحة عمل معزولة وآمنة بالكامل لبيانات مصنعك",
          "عدد غير محدود من الطلبات وملفات المقاسات وكروت البروفا",
          "إضافة فريق العمل بأدوار مستقلة (مبيعات، مُفصّل، خياط، مزيّن، أدمن)",
          "مكتبة موديلات سحابية (بديل Drive) مشتركة لجميع العمال",
          "رابط تتبع مباشر للزبونة عبر واتساب مع صندوق رسائل فوري",
          "تقويم ذكي لمواعيد القص والبروفات والتسليم",
        ],
        historyTitle: "سجل الاشتراكات في المنصة",
        subCount: "عدد مرات الاشتراك: 1",
        colPlan: "الباقة",
        colDate: "التاريخ",
        colStatus: "الحالة",
        proShort: "باقة الاحتراف (Pro)",
        trialShort: "تجربة مجانية",
        statusActive: "مفعّل",
        statusTrial: "نشط",
      },
    },
    newOrderPage: {
      backToWorkspace: "العودة لمساحة العمل",
      title: "إضافة طلب زبونة جديد",
    },
    orderDetails: {
      back: "العودة",
      unnamed: "بدون اسم",
      whatsapp: "واتساب",
      whatsappMsg: (name) => `مرحباً ${name}، نتواصل معك بخصوص طلبك في المشغل.`,
      noFittings: "لا توجد بروفات مسجلة لهذا الطلب حتى الآن.",
      workTeamTitle: "فريق العمل على الطلب",
      staffLabels: {
        sales: "المبيعات",
        cutter: "المُفصّل",
        tailor: "الخياط",
        embellisher: "التزيين",
        qc: "الفحص الأخير",
      },
    },
    fittingCard: {
      stages: {
        first: "البروفا الأولى",
        second: "البروفا الثانية",
        third: "البروفا الثالثة",
        final: "البروفا النهائية",
      },
      defaultStage: "بروفا",
      photosCount: (c) => `${c} صور`,
      stageLabel: "مرحلة البروفا",
      dateLabel: "تاريخ البروفا",
      notesLabel: "ملاحظات التعديل",
      editImagesLabel: "صور التعديلات",
      uploadingImages: "جاري رفع الصور...",
      addNewImages: "إضافة صور جديدة",
      saveEdits: "حفظ التعديلات",
      requiredNotesTitle: "ملاحظات التعديل المطلوبة",
      noNotes: "لا توجد ملاحظات مسجلة",
      noImages: "لا توجد صور مرفقة لهذه البروفا",
      editBtn: "تعديل البروفا / إضافة صور",
      deleteBtn: "حذف كارت البروفا",
      confirmDeletePrompt: "هل أنت متأكد من حذف هذه البروفا نهائياً؟",
      uploadFailed: (n) => `فشل رفع الصورة: ${n}`,
      uploadErrorGeneric: "حدث خطأ أثناء رفع الصور",
    },
    productionActions: {
      startSewing: "بدء الخياطة",
      finishSewing: "انتهاء الخياطة (إرسال للتزيين)",
      startEmbellishment: "بدء التزيين",
      finishEmbellishment: "انتهاء التزيين (إرسال للفحص الأخير)",
      passFinalQc: "تم الفحص الأخير (إنهاء الطلب)",
      updating: "جاري التحديث...",
      sendRework: "إرسال الطلب لتعديل البروفا (إلى قسم الخياطة)",
      actionFailed: "تعذر تنفيذ العملية.",
    },
    newOrderForm: {
      uploadError: "فشل رفع الصورة، تأكد من حجم الملف وحاول مجدداً.",
      customerSectionTitle: "بيانات الزبونة والطلب",
      customerNameLabel: "اسم الزبونة *",
      customerNamePlaceholder: "الاسم الكامل",
      phoneLabel: "رقم الهاتف (واتساب) *",
      modelNameLabel: "اسم الموديل *",
      modelNamePlaceholder: "مثال: فستان زفاف ملكي",
      firstFittingLabel: "تاريخ البروفا الأولى (اختياري)",
      deliveryDateLabel: "تاريخ التسليم النهائي *",
      measurementsTitle: "جدول المقاسات التفصيلي",
      cm: "سم",
      bodyTypePlaceholder: "عادي / ممتلئ",
      cupSizePlaceholder: "مثال: 80B",
      groups: {
        bodyChest: "القوام والصدر",
        waistHips: "الخصر والأرداف والطول",
        shoulderTop: "الكتف والجزء العلوي",
        sleeves: "الأكمام",
      },
      fields: {
        body_type: "بنية الجسم",
        chest: "محيط الصدر",
        under_chest: "تحت الصدر",
        cup_length: "طول الكاب",
        cup_size: "مقاس الكاب",
        waist: "محيط الخصر",
        hips: "محيط الأرداف",
        waist_set: "طقم الخصر",
        waist_to_floor: "الخصر للأرض",
        shoulder_to_floor: "الكتف للأرض",
        shoulder_to_bust: "الكتف لنقطة الصدر",
        shoulder_to_waist: "الكتف للخصر",
        shoulder_back: "عرض الكتف خلف",
        shoulder_front: "عرض الكتف أمام",
        neck_to_shoulder: "الرقبة للكتف",
        sleeve_length: "طول الكم",
        inner_sleeve_length: "الكم الداخلي",
        bicep: "محيط الذراع",
        elbow_width: "عرض الكوع",
        wrist_width: "عرض المعصم",
      },
      imagesTitle: "صور الموديل",
      uploading: "جاري رفع الصور...",
      uploadPrompt: "اضغط لرفع صور الموديل",
      uploadMultiHint: "يمكنك اختيار أكثر من صورة",
      notesTitle: "ملاحظات خاصة",
      notesPlaceholder:
        "اكتب أي تفاصيل إضافية حول القماش، التطريز، أو طلبات الزبونة الخاصة...",
      savingOrder: "جاري حفظ الطلب...",
      saveOrderBtn: "حفظ الطلب وإرساله للانتظار",
    },
    orderBasicAccordion: {
      title: "ملف الطلب الأساسي والمقاسات",
      noMeasurements: "لم يتم تسجيل مقاسات لهذا الطلب.",
      modelNameLabel: "اسم الموديل =",
      notesTitle: "ملاحظات الطلب",
      editNotes: "تعديل الملاحظات",
      addNote: "إضافة ملاحظة",
      notesPlaceholder: "اكتب ملاحظات الطلب هنا...",
      saveNotes: "حفظ الملاحظات",
      noNotes: "لا توجد ملاحظات مسجلة لهذا الطلب.",
      modelImagesTitle: "صور الموديل الخاص",
      addImages: "إضافة صور للموديل",
      modelImageAlt: "صورة الموديل الخاص",
      deliveryDateLabel: "تاريخ التسليم النهائي =",
      firstFittingLabel: "تاريخ البروفا الأولى =",
    },
    newFittingForm: {
      addedSuccess: "تمت إضافة كارت البروفا بنجاح",
      addBtn: "إضافة كارت بروفا جديدة",
      formTitle: "تسجيل بروفا جديدة",
      closeForm: "إغلاق النموذج",
      notesLabel: "ملاحظات التعديل المطلوبة للخياط",
      notesPlaceholder: "مثال: تضييق الخصر 2 سم، تقصير الذيل من الأمام...",
      imagesOptional: "صور التعديلات (اختياري)",
      uploadPrompt: "اضغط لاختيار صور التعديلات",
      uploadMultiHint: "يمكنك تحديد أكثر من صورة دفعة واحدة",
      saveBtn: "حفظ كارت البروفا",
      unexpectedError: "حدث خطأ غير متوقع أثناء الحفظ",
    },
    archiveDelete: {
      title: "إدارة الطلب (أرشفة / حذف)",
      deliveredBadge: "تم التسليم (مؤرشف)",
      archiveBtn: "تم التسليم (أرشفة)",
      archiving: "جاري الأرشفة...",
      confirmArchiveBtn: "تأكيد التسليم والأرشفة",
      deleteBtn: "حذف الطلب نهائياً",
      deleting: "جاري الحذف...",
      confirmDeleteBtn: "تأكيد الحذف النهائي",
      archiveError: "حدث خطأ أثناء الأرشفة.",
      deleteError: "حدث خطأ أثناء الحذف.",
    },
    messagesInbox: {
      title: "صندوق الرسائل",
      subtitle:
        "رسائل الزبونات الواردة من صفحة التتبع (مشتركة للأدمن وفريق المبيعات)",
      markAllRead: "تحديد الكل كمقروء",
      newTab: "جديدة",
      allMessages: (c) => `كل الرسائل (${c})`,
      noNewMessages: "لا توجد رسائل جديدة حالياً",
      emptyInbox: "صندوق الرسائل فارغ",
      newBadge: "جديدة",
      modelPrefix: "الموديل:",
      replyWhatsapp: "الرد عبر واتساب",
      openOrder: "فتح ملف الطلب",
      markRead: "تمت القراءة",
      whatsappReplyText: (name) =>
        `مرحباً ${name}، رداً على رسالتكِ بخصوص طلبكِ: `,
    },
    boards: {
      cutterTitle: "لوحة مهام المُفصّل",
      cutterDesc: "اضغط على اسم الزبونة لفتح المقاسات وصور البروفا للقراءة فقط",
      tailorTitle: "قسم الخياطة",
      tailorDesc:
        "الطلبات المقصوصة وتعديلات البروفا. اضغط على الكرت لفتح المقاسات وبدء أو إنهاء الخياطة.",
      embellishmentTitle: "قسم التزيين",
      embellishmentDesc:
        "الطلبات الواردة للتزيين والفحص الأخير وتعديلات البروفا.",
    },
    calendarPage: {
      title: "التقويم العام للمصنع",
      subtitle: "مواعيد التسليم وجلسات البروفا لجميع الطلبات",
      deliveryEvent: "موعد تسليم",
      firstFittingEvent: "بروفا أولى",
      defaultFittingEvent: "جلسة بروفا",
      fittingStages: {
        first: "بروفا أولى",
        second: "بروفا ثانية",
        final: "بروفا أخيرة",
        extra: "بروفا إضافية",
      },
    },
    modelLibrary: {
      title: "مكتبة الموديلات",
      subtitle: "اختر مجلد الموديل لعرض صوره",
      createFolderBtn: "إنشاء مجلد",
      searchPlaceholder: "ابحث باسم الموديل...",
      noFolders: "لا توجد مجلدات حالياً",
      noFoldersHint: 'اضغط على "إنشاء مجلد" للبدء',
      photosCount: (c) => `${c} صورة`,
      foldersBack: "المجلدات",
      addPhotos: "إضافة صور",
      uploading: "جاري رفع الصور...",
      emptyFolder: "هذا المجلد فارغ حالياً",
      emptyFolderHint: 'اضغط على "إضافة صور" لرفع الصور داخل المجلد',
      uploadErrorOne: "تعذر رفع إحدى الصور",
      uploadErrorGeneric: "حدث خطأ أثناء رفع الصور، يرجى المحاولة مرة أخرى",
      folderNameRequired: "يرجى كتابة اسم المجلد",
      newNameRequired: "يرجى كتابة الاسم الجديد",
      renameOption: "تعديل الاسم",
      deleteOption: "حذف",
      createModalTitle: "إنشاء مجلد جديد",
      modelNameLabel: "اسم الموديل *",
      modelNamePlaceholder: "اكتب اسم الموديل...",
      createBtn: "إنشاء",
      renameModalTitle: "تعديل اسم المجلد",
      newNameLabel: "الاسم الجديد *",
      deleteModalTitle: "حذف المجلد",
      deleteModalDesc: (name) =>
        `هل أنت متأكد من حذف مجلد "${name}" مع جميع صوره؟ لا يمكن التراجع عن هذا الإجراء.`,
      deletePermanentBtn: "حذف نهائي",
    },
    factoryCalendar: {
      weekdays: [
        "السبت",
        "الأحد",
        "الإثنين",
        "الثلاثاء",
        "الأربعاء",
        "الخميس",
        "الجمعة",
      ],
      addToCuttingError: "تعذر إضافة الطلب إلى لوحة القص",
      prevMonth: "الشهر السابق",
      nextMonth: "الشهر التالي",
      today: "اليوم",
      filterAll: "الكل",
      filterPendingCut: "بانتظار القص",
      filterDelivery: "التسليم",
      filterFitting: "البروفا",
      legendAvailable: "متاح للقص (لم يبدأ)",
      legendBusy: "مشغول / قيد الإنتاج أو منتهي",
      moreEvents: (c) => `+${c} أخرى`,
      dayAppointments: "مواعيد يوم",
      ordersCount: (c) => `${c} طلب`,
      noEventsDay: "لا توجد مواعيد في هذا اليوم",
      addToCuttingBtn: "إضافة للقص",
      takenInProgress: "مأخوذ / قيد التنفيذ",
    },
    productionBoards: {
      activeTasks: (c) => `المهام الحالية (${c})`,
      myHistory: (c) => `سجل أعمالي (${c})`,
      searchPlaceholder: "ابحث باسم الزبونة أو الموديل...",
      noTailorActive: "لا توجد طلبات مقصوصة متاحة للخياطة حالياً.",
      noEmbellishmentActive:
        "لا توجد طلبات بانتظار التزيين أو الفحص الأخير حالياً.",
      noHistory: "لا توجد بدلات في سجل أعمالك بعد.",
      qcAuthorized: "مخوّل للفحص الأخير",
      cutByPrefix: "قص:",
      sewnByPrefix: "خياطة:",
      embellishedByPrefix: "تزيين:",
      qcByPrefix: "فحص:",
      cutterCuttingTitle: "قيد القص (مهامي)",
      cutterCuttingEmpty:
        "لا توجد طلبات قيد القص — اختر طلبات من التقويم للبدء",
      cutterDoneTitle: "تم القص (السجل)",
      cutterDoneEmpty: "لا توجد طلبات مكتملة القص بعد",
      cutterUpdateError: "تعذر تحديث حالة الطلب",
      cutterConfirmPrompt:
        "تأكيد إرسال الطلب إلى سجل (تم القص)؟ لا يمكن التراجع بعد ذلك",
      cutterConfirmYes: "نعم، تم القص",
      cutterDoneBtn: "تم القص",
      cutterReturnTitle: "إزالة من مهامي وإرجاعه للتقويم",
      cutterSentToLog: "تم الإرسال إلى السجل (مكتمل)",
      cutterLogSearchPlaceholder: "ابحث في السجل باسم الزبونة أو الموديل...",
      cutterNoLogMatches: "لا توجد نتائج مطابقة للبحث في السجل",
    },
  },

  tr: {
    dir: "ltr",
    months: [
      "Ocak",
      "Şubat",
      "Mart",
      "Nisan",
      "Mayıs",
      "Haziran",
      "Temmuz",
      "Ağustos",
      "Eylül",
      "Ekim",
      "Kasım",
      "Aralık",
    ],
    nav: {
      orders: "Siparişler",
      messages: "Mesajlar",
      cutter: "Kesimhane",
      tailor: "Terzi Paneli",
      embellishment: "Süsleme",
      calendar: "Takvim",
      models: "Model Kütüphanesi",
      admin: "Yönetim Paneli",
      logout: "Çıkış Yap",
    },
    roles: {
      admin: "Yönetici",
      sales: "Satış & Karşılama",
      cutter: "Kesimci",
      tailor: "Terzi",
      embellisher: "Süslemeci",
    },
    statuses: {
      pending: "Başlamadı",
      cutting: "Kesimde",
      cut_done: "Kesim Bitti",
      sewing: "Dikimde",
      embellishment: "Süslemede",
      final_qc: "Son Kontrol",
      ready: "Teslime Hazır",
      delivered: "Teslim Edildi",
    },
    layout: {
      expiryBanner: (days) =>
        `Uyarı: Atölye aboneliğinizin bitmesine sadece ${days} gün kaldı.`,
      renewSubscription: "Aboneliği Yenile",
      maintenanceTitle: "Sistem Güncelleniyor",
      maintenanceDesc:
        "Sistem şu anda bakım ve güncelleme nedeniyle duraklatıldı. Lütfen atölye yönetimi ile iletişime geçin.",
      paywallTitle: "Abonelik Aktivasyonu Gerekli",
      paywallDesc:
        "Üzgünüz, atölyenizin deneme süresi sona erdi. Üretim ekibinin aksamaması için lütfen aboneliğinizi aktifleştirin.",
      payNow: "Şimdi Öde ve Abone Ol",
      viewPlans: "Paketleri ve Fiyatları Görüntüle",
    },
    common: {
      search: "Ara...",
      save: "Kaydet",
      saving: "Kaydediliyor...",
      cancel: "İptal",
      delete: "Sil",
      confirmDelete: "Silmeyi Onayla",
      addNewOrder: "+ Yeni Sipariş",
      allActive: "Tüm Aktifler",
      inProgress: "İşlemde",
      fittingRework: "Prova Tadilatı",
      readyForDelivery: "Teslime Hazır",
      archive: "Arşiv (Teslim Edildi)",
      unspecified: "Belirtilmedi",
    },
    workspacePage: {
      title: "Atölye Siparişleri",
      totalOrders: (c) => `Toplam Kayıtlı Sipariş: ${c}`,
      addNewOrder: "Yeni Sipariş Ekle",
    },
    orderCard: {
      noModel: "Model adı yok",
      salesBy: "Satış:",
      fitting: "Prova:",
      delivery: "Teslim:",
    },
    shareTracking: {
      whatsappBtn: "Takip Linkini WhatsApp ile Gönder",
      copyLink: "Linki Kopyala",
      copied: "Kopyalandı",
      preview: "Önizle",
      previewTitle: "Müşteri sayfasını önizle",
      whatsappMessage: (n, u) =>
        `Merhaba ${n}, siparişinizin durumunu aşağıdaki bağlantıdan canlı olarak takip edebilirsiniz:\n${u}`,
    },
    branding: {
      uploadError:
        "Görsel yüklenemedi. Dosya boyutunu kontrol edip tekrar deneyin.",
      logoUploadError: "Logo yüklenirken bir hata oluştu.",
      bgUploadError: "Arka plan yüklenirken bir hata oluştu.",
      saveError: "Değişiklikler kaydedilemedi.",
      saveSuccess:
        "Atölye kimliği ve müşteri sayfası ayarları başarıyla kaydedildi.",
      identityTitle: "Atölye Adı ve Logo",
      identityDesc:
        "Ad ve logo tüm çalışanların menüsünde ve müşteri takip sayfasında görünür",
      factoryNameLabel: "Atölye / Moda Evi Adı",
      factoryNamePlaceholder: "Örn: Ersan Moda Evi",
      logoLabel: "Atölye Logosu",
      logoAlt: "Atölye Logosu",
      uploading: "Yükleniyor...",
      uploadLogo: "Yeni Logo Yükle",
      deleteLogo: "Logoyu Sil",
      customerPageTitle: "Müşteri Takip Sayfası Özelleştirme",
      customerPageDesc:
        "Bu renkler ve arka plan yalnızca müşterinin gördüğü takip linkine uygulanır",
      resetDefaults: "Varsayılana Sıfırla",
      primaryColorLabel: "Ana Renk (Butonlar ve Başlıklar)",
      bgColorLabel: "Sayfa Arka Plan Rengi",
      bgImageLabel: "Müşteri Sayfası Arka Plan Görseli (isteğe bağlı)",
      bgImageAlt: "Müşteri sayfası arka planı",
      noImage: "Görsel yok",
      uploadBgImage: "Arka Plan Yükle",
      removeBgImage: "Arka Planı Kaldır",
      saveBtn: "Kimlik Ayarlarını Kaydet",
    },
    admin: {
      panelTitle: "Yönetim Paneli",
      factoryFallback: "Atölye",
      backToSite: "Çalışma Alanına Dön",
      support: "Teknik Destek",
      tabs: {
        stats: "İstatistikler",
        team: "Ekip Yönetimi",
        subscription: "Abonelik",
        branding: "Kimlik & Dil",
      },
      languageSectionTitle: "Atölye Çalışma Alanı Dili",
      languageSectionDesc:
        "Buradan seçilen dil atölyenizdeki tüm çalışanlar için otomatik olarak uygulanır.",
      languageSaved: "Atölye dili başarıyla kaydedildi.",
      languageError: "Dil kaydedilemedi.",
      thisMonth: "(Bu Ay)",
      allMonths: "Tüm Aylar (Genel Toplam)",
      periodLabel: "Dönem istatistiklerini göster:",
      statsCards: {
        totalInPeriod: "Dönemdeki Siparişler",
        deliveredInPeriod: "Teslim Edilenler",
        inProgress: "Devam Edenler",
        rework: "Prova Tadilatında",
        ready: "Teslime Hazır",
        allTime: "Toplam Sipariş (Başlangıçtan Beri)",
      },
      stagesTitle: "Dönem Siparişlerinin Bölümlere Dağılımı",
      stages: {
        pending: "Başlamadı",
        cutting: "Kesim",
        sewing: "Dikim",
        embellishment: "Süsleme & Kontrol",
      },
      team: {
        addTitle: "Yeni Çalışan veya Yönetici Ekle",
        fullName: "Ad Soyad",
        fullNamePlaceholder: "Örn: Ahmet Yılmaz",
        roleLabel: "Bölüm / Rol",
        emailLabel: "Giriş E-postası (otomatik oluşturulur, düzenlenebilir)",
        passwordLabel: "Şifre (en az 6 karakter)",
        qcCheckbox: "Bu süslemeciye Son Kontrol (Final QC) yetkisi ver",
        creating: "Oluşturuluyor...",
        addBtn: "+ Ekibe Ekle",
        listTitle: "Çalışma Ekibi",
        unnamed: "İsimsiz",
        qcBadge: "Son Kontrol Yetkili",
        emailShort: "E-posta:",
        passShort: "Şifre:",
        copied: "Kopyalandı",
        copyLogin: "Girişi Kopyala",
        copyFull: "Giriş Bilgilerini Kopyala",
        revokeQc: "Son Kontrolü Kaldır",
        grantQc: "Son Kontrol Ver",
        createdMsg: (name) =>
          `(${name}) hesabı başarıyla oluşturuldu! Giriş bilgilerini kopyalayıp iletin:`,
      },
      sub: {
        currentPlan: "Mevcut Paket",
        proPlan: "Atölye Pro Paketi ($100 / Aylık)",
        trialPlan: "Ücretsiz Deneme Süresi (48 Saat)",
        activeBadge: "Aktif",
        trialBadge: "Deneme",
        manageBtn: "Paketi Yönet / Yenile",
        upgradeBtn: "Şimdi Yükselt",
        startDate: "Başlangıç Tarihi",
        endDate: "Bitiş Tarihi",
        remaining: "Kalan Süre",
        dayUnit: "gün",
        expired: "Süresi Doldu",
        expiryWarn: (d) =>
          `Uyarı: Aboneliğinizin bitmesine sadece ${d} gün kaldı. İş akışının durmaması için yenileyin.`,
        renewNow: "Aboneliği Yenile",
        featuresTitle: "Atölyeniz İçin Aktif Paket Özellikleri",
        features: [
          "Atölye verileriniz için tamamen izole ve güvenli çalışma alanı",
          "Sınırsız sipariş, ölçü kartı ve prova takibi",
          "Bağımsız rollerle ekip yönetimi (Satış, Kesim, Terzi, Süsleme, Yönetici)",
          "Tüm çalışanların erişebildiği bulut Model Kütüphanesi",
          "WhatsApp üzerinden canlı müşteri takip bağlantısı ve mesaj kutusu",
          "Kesim, prova ve teslim tarihleri için akıllı takvim",
        ],
        historyTitle: "Abonelik Geçmişi",
        subCount: "Toplam Abonelik: 1",
        colPlan: "Paket",
        colDate: "Tarih",
        colStatus: "Durum",
        proShort: "Pro Paket",
        trialShort: "Ücretsiz Deneme",
        statusActive: "Aktif",
        statusTrial: "Deneme",
      },
    },
    newOrderPage: {
      backToWorkspace: "Çalışma Alanına Dön",
      title: "Yeni Müşteri Siparişi Ekle",
    },
    orderDetails: {
      back: "Geri",
      unnamed: "İsimsiz",
      whatsapp: "WhatsApp",
      whatsappMsg: (name) =>
        `Merhaba ${name}, atölyemizdeki siparişiniz hakkında sizinle iletişime geçiyoruz.`,
      noFittings: "Bu sipariş için henüz kayıtlı prova bulunmuyor.",
      workTeamTitle: "Sipariş Çalışma Ekibi",
      staffLabels: {
        sales: "Satış",
        cutter: "Kesimci",
        tailor: "Terzi",
        embellisher: "Süsleme",
        qc: "Son Kontrol",
      },
    },
    fittingCard: {
      stages: {
        first: "1. Prova",
        second: "2. Prova",
        third: "3. Prova",
        final: "Son Prova",
      },
      defaultStage: "Prova",
      photosCount: (c) => `${c} fotoğraf`,
      stageLabel: "Prova Aşaması",
      dateLabel: "Prova Tarihi",
      notesLabel: "Tadilat Notları",
      editImagesLabel: "Tadilat Fotoğrafları",
      uploadingImages: "Fotoğraflar yükleniyor...",
      addNewImages: "Yeni Fotoğraf Ekle",
      saveEdits: "Değişiklikleri Kaydet",
      requiredNotesTitle: "İstenen Tadilat Notları",
      noNotes: "Kayıtlı not yok",
      noImages: "Bu prova için ekli fotoğraf yok",
      editBtn: "Provayı Düzenle / Fotoğraf Ekle",
      deleteBtn: "Prova Kartını Sil",
      confirmDeletePrompt:
        "Bu provayı kalıcı olarak silmek istediğinizden emin misiniz?",
      uploadFailed: (n) => `Fotoğraf yüklenemedi: ${n}`,
      uploadErrorGeneric: "Fotoğraflar yüklenirken bir hata oluştu",
    },
    productionActions: {
      startSewing: "Dikime Başla",
      finishSewing: "Dikim Bitti (Süslemeye Gönder)",
      startEmbellishment: "Süslemeye Başla",
      finishEmbellishment: "Süsleme Bitti (Son Kontrole Gönder)",
      passFinalQc: "Son Kontrol Tamam (Siparişi Bitir)",
      updating: "Güncelleniyor...",
      sendRework: "Siparişi Prova Tadilatına Gönder (Dikim Bölümüne)",
      actionFailed: "İşlem gerçekleştirilemedi.",
    },
    newOrderForm: {
      uploadError:
        "Görsel yüklenemedi, dosya boyutunu kontrol edip tekrar deneyin.",
      customerSectionTitle: "Müşteri ve Sipariş Bilgileri",
      customerNameLabel: "Müşteri Adı *",
      customerNamePlaceholder: "Ad Soyad",
      phoneLabel: "Telefon Numarası (WhatsApp) *",
      modelNameLabel: "Model Adı *",
      modelNamePlaceholder: "Örn: Prenses Gelinlik",
      firstFittingLabel: "İlk Prova Tarihi (İsteğe bağlı)",
      deliveryDateLabel: "Son Teslim Tarihi *",
      measurementsTitle: "Detaylı Ölçü Tablosu",
      cm: "cm",
      bodyTypePlaceholder: "Normal / Büyük",
      cupSizePlaceholder: "Örn: 80B",
      groups: {
        bodyChest: "Vücut ve Göğüs",
        waistHips: "Bel, Basen ve Boy",
        shoulderTop: "Omuz ve Üst Beden",
        sleeves: "Kollar",
      },
      fields: {
        body_type: "Vücut Tipi",
        chest: "Göğüs Çevresi",
        under_chest: "Göğüs Altı",
        cup_length: "Kup Boyu",
        cup_size: "Kup Ölçüsü",
        waist: "Bel Çevresi",
        hips: "Basen Çevresi",
        waist_set: "Bel Takımı",
        waist_to_floor: "Belden Yere",
        shoulder_to_floor: "Omuzdan Yere",
        shoulder_to_bust: "Omuzdan Göğüse",
        shoulder_to_waist: "Omuzdan Bele",
        shoulder_back: "Arka Omuz Genişliği",
        shoulder_front: "Ön Omuz Genişliği",
        neck_to_shoulder: "Boyundan Omuza",
        sleeve_length: "Kol Boyu",
        inner_sleeve_length: "İç Kol Boyu",
        bicep: "Pazu Çevresi",
        elbow_width: "Dirsek Genişliği",
        wrist_width: "Bilek Genişliği",
      },
      imagesTitle: "Model Fotoğrafları",
      uploading: "Fotoğraflar yükleniyor...",
      uploadPrompt: "Model fotoğraflarını yüklemek için tıklayın",
      uploadMultiHint: "Birden fazla fotoğraf seçebilirsiniz",
      notesTitle: "Özel Notlar",
      notesPlaceholder:
        "Kumaş, işleme veya müşterinin özel istekleri hakkında detayları yazın...",
      savingOrder: "Sipariş kaydediliyor...",
      saveOrderBtn: "Siparişi Kaydet ve Beklemeye Gönder",
    },
    orderBasicAccordion: {
      title: "Temel Sipariş Dosyası ve Ölçüler",
      noMeasurements: "Bu sipariş için kayıtlı ölçü yok.",
      modelNameLabel: "Model Adı =",
      notesTitle: "Sipariş Notları",
      editNotes: "Notları Düzenle",
      addNote: "Not Ekle",
      notesPlaceholder: "Sipariş notlarını buraya yazın...",
      saveNotes: "Notları Kaydet",
      noNotes: "Bu sipariş için kayıtlı not yok.",
      modelImagesTitle: "Özel Model Fotoğrafları",
      addImages: "Model Fotoğrafı Ekle",
      modelImageAlt: "Özel model fotoğrafı",
      deliveryDateLabel: "Son Teslim Tarihi =",
      firstFittingLabel: "İlk Prova Tarihi =",
    },
    newFittingForm: {
      addedSuccess: "Prova kartı başarıyla eklendi",
      addBtn: "Yeni Prova Kartı Ekle",
      formTitle: "Yeni Prova Kaydı",
      closeForm: "Formu kapat",
      notesLabel: "Terzi İçin Gerekli Tadilat Notları",
      notesPlaceholder:
        "Örn: Belden 2 cm daraltılacak, ön etek boyu kısaltılacak...",
      imagesOptional: "Tadilat Fotoğrafları (İsteğe bağlı)",
      uploadPrompt: "Tadilat fotoğraflarını seçmek için tıklayın",
      uploadMultiHint: "Aynı anda birden fazla fotoğraf seçebilirsiniz",
      saveBtn: "Prova Kartını Kaydet",
      unexpectedError: "Kaydetme sırasında beklenmeyen bir hata oluştu",
    },
    archiveDelete: {
      title: "Sipariş Yönetimi (Arşiv / Sil)",
      deliveredBadge: "Teslim Edildi (Arşivlendi)",
      archiveBtn: "Teslim Edildi (Arşivle)",
      archiving: "Arşivleniyor...",
      confirmArchiveBtn: "Teslim ve Arşivlemeyi Onayla",
      deleteBtn: "Siparişi Kalıcı Olarak Sil",
      deleting: "Siliniyor...",
      confirmDeleteBtn: "Kalıcı Silmeyi Onayla",
      archiveError: "Arşivleme sırasında bir hata oluştu.",
      deleteError: "Silme sırasında bir hata oluştu.",
    },
    messagesInbox: {
      title: "Gelen Kutusu",
      subtitle:
        "Takip sayfasından gelen müşteri mesajları (Yönetici ve Satış ekibi için ortak)",
      markAllRead: "Tümünü Okundu İşaretle",
      newTab: "Yeni",
      allMessages: (c) => `Tüm Mesajlar (${c})`,
      noNewMessages: "Şu anda yeni mesaj yok",
      emptyInbox: "Gelen kutusu boş",
      newBadge: "Yeni",
      modelPrefix: "Model:",
      replyWhatsapp: "WhatsApp ile Yanıtla",
      openOrder: "Sipariş Dosyasını Aç",
      markRead: "Okundu İşaretle",
      whatsappReplyText: (name) =>
        `Merhaba ${name}, siparişinizle ilgili mesajınıza yanıt olarak: `,
    },
    boards: {
      cutterTitle: "Kesimhane Görev Paneli",
      cutterDesc:
        "Ölçüleri ve prova fotoğraflarını görüntülemek için müşteri adına tıklayın",
      tailorTitle: "Terzi Bölümü",
      tailorDesc:
        "Kesimi tamamlanan siparişler ve prova tadilatları. Detaylar ve işlem için karta tıklayın.",
      embellishmentTitle: "Süsleme Bölümü",
      embellishmentDesc:
        "Süsleme, son kontrol ve prova tadilatı için gelen siparişler.",
    },
    calendarPage: {
      title: "Genel Atölye Takvimi",
      subtitle: "Tüm siparişlerin teslim ve prova tarihleri",
      deliveryEvent: "Teslim Tarihi",
      firstFittingEvent: "1. Prova",
      defaultFittingEvent: "Prova Randevusu",
      fittingStages: {
        first: "1. Prova",
        second: "2. Prova",
        final: "Son Prova",
        extra: "Ek Prova",
      },
    },
    modelLibrary: {
      title: "Model Kütüphanesi",
      subtitle: "Fotoğraflarını görmek için bir model klasörü seçin",
      createFolderBtn: "Klasör Oluştur",
      searchPlaceholder: "Model adına göre ara...",
      noFolders: "Henüz klasör yok",
      noFoldersHint: 'Başlamak için "Klasör Oluştur" butonuna tıklayın',
      photosCount: (c) => `${c} fotoğraf`,
      foldersBack: "Klasörler",
      addPhotos: "Fotoğraf Ekle",
      uploading: "Fotoğraflar yükleniyor...",
      emptyFolder: "Bu klasör şu anda boş",
      emptyFolderHint:
        'Fotoğraf yüklemek için "Fotoğraf Ekle" butonuna tıklayın',
      uploadErrorOne: "Fotoğraflardan biri yüklenemedi",
      uploadErrorGeneric:
        "Fotoğraflar yüklenirken hata oluştu, lütfen tekrar deneyin",
      folderNameRequired: "Lütfen klasör adını yazın",
      newNameRequired: "Lütfen yeni adı yazın",
      renameOption: "Yeniden Adlandır",
      deleteOption: "Sil",
      createModalTitle: "Yeni Klasör Oluştur",
      modelNameLabel: "Model Adı *",
      modelNamePlaceholder: "Model adını yazın...",
      createBtn: "Oluştur",
      renameModalTitle: "Klasör Adını Düzenle",
      newNameLabel: "Yeni Ad *",
      deleteModalTitle: "Klasörü Sil",
      deleteModalDesc: (name) =>
        `"${name}" klasörünü tüm fotoğraflarıyla birlikte silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.`,
      deletePermanentBtn: "Kalıcı Olarak Sil",
    },
    factoryCalendar: {
      weekdays: ["Cmt", "Paz", "Pzt", "Sal", "Çar", "Per", "Cum"],
      addToCuttingError: "Sipariş kesim paneline eklenemedi",
      prevMonth: "Önceki Ay",
      nextMonth: "Sonraki Ay",
      today: "Bugün",
      filterAll: "Tümü",
      filterPendingCut: "Kesim Bekleyen",
      filterDelivery: "Teslim",
      filterFitting: "Prova",
      legendAvailable: "Kesime Uygun (Başlamadı)",
      legendBusy: "Meşgul / Üretimde veya Tamamlandı",
      moreEvents: (c) => `+${c} diğer`,
      dayAppointments: "Günlük Randevular:",
      ordersCount: (c) => `${c} sipariş`,
      noEventsDay: "Bu gün için randevu yok",
      addToCuttingBtn: "Kesime Ekle",
      takenInProgress: "Alındı / İşlemde",
    },
    productionBoards: {
      activeTasks: (c) => `Aktif Görevler (${c})`,
      myHistory: (c) => `İş Geçmişim (${c})`,
      searchPlaceholder: "Müşteri adı veya model ile ara...",
      noTailorActive: "Şu anda dikim için hazır kesilmiş sipariş yok.",
      noEmbellishmentActive:
        "Şu anda süsleme veya son kontrol bekleyen sipariş yok.",
      noHistory: "İş geçmişinizde henüz kayıtlı sipariş yok.",
      qcAuthorized: "Son Kontrol Yetkili",
      cutByPrefix: "Kesim:",
      sewnByPrefix: "Dikim:",
      embellishedByPrefix: "Süsleme:",
      qcByPrefix: "Kontrol:",
      cutterCuttingTitle: "Kesimde (Görevlerim)",
      cutterCuttingEmpty:
        "Kesimde sipariş yok — başlamak için takvimden sipariş seçin",
      cutterDoneTitle: "Kesim Bitti (Kayıt)",
      cutterDoneEmpty: "Henüz kesimi tamamlanan sipariş yok",
      cutterUpdateError: "Sipariş durumu güncellenemedi",
      cutterConfirmPrompt:
        "Siparişi (Kesim Bitti) kaydına göndermeyi onaylıyor musunuz? Bu işlem geri alınamaz",
      cutterConfirmYes: "Evet, Kesim Bitti",
      cutterDoneBtn: "Kesim Bitti",
      cutterReturnTitle: "Görevlerimden kaldır ve takvime geri gönder",
      cutterSentToLog: "Kayda gönderildi (Tamamlandı)",
      cutterLogSearchPlaceholder: "Kayıtta müşteri adı veya model ara...",
      cutterNoLogMatches: "Kayıtta eşleşen sonuç bulunamadı",
    },
  },

  en: {
    dir: "ltr",
    months: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    nav: {
      orders: "Orders",
      messages: "Inbox",
      cutter: "Cutting Board",
      tailor: "Tailor Board",
      embellishment: "Embellishment",
      calendar: "Calendar",
      models: "Model Library",
      admin: "Admin Panel",
      logout: "Log Out",
    },
    roles: {
      admin: "Admin",
      sales: "Sales & Reception",
      cutter: "Cutter",
      tailor: "Tailor",
      embellisher: "Embellisher",
    },
    statuses: {
      pending: "Not Started",
      cutting: "Cutting",
      cut_done: "Cut Done",
      sewing: "Sewing",
      embellishment: "Embellishment",
      final_qc: "Final QC",
      ready: "Ready for Delivery",
      delivered: "Delivered",
    },
    layout: {
      expiryBanner: (days) =>
        `Notice: Only ${days} ${days === 1 ? "day" : "days"} left until your factory subscription expires.`,
      renewSubscription: "Renew Subscription",
      maintenanceTitle: "System Under Maintenance",
      maintenanceDesc:
        "The system is currently paused for updates. Please contact factory management for more details.",
      paywallTitle: "Subscription Required",
      paywallDesc:
        "Your factory trial period has ended. Please activate your subscription to keep your production team running.",
      payNow: "Pay & Subscribe Now",
      viewPlans: "View Plans & Pricing",
    },
    common: {
      search: "Search...",
      save: "Save",
      saving: "Saving...",
      cancel: "Cancel",
      delete: "Delete",
      confirmDelete: "Confirm Delete",
      addNewOrder: "+ Add New Order",
      allActive: "All Active",
      inProgress: "In Progress",
      fittingRework: "Fitting Rework",
      readyForDelivery: "Ready",
      archive: "Archive (Delivered)",
      unspecified: "Not set",
    },
    workspacePage: {
      title: "Atelier Orders",
      totalOrders: (c) => `Total Registered Orders: ${c}`,
      addNewOrder: "Add New Order",
    },
    orderCard: {
      noModel: "No model name",
      salesBy: "Sales:",
      fitting: "Fitting:",
      delivery: "Delivery:",
    },
    shareTracking: {
      whatsappBtn: "Send Tracking Link via WhatsApp",
      copyLink: "Copy Link",
      copied: "Copied",
      preview: "Preview",
      previewTitle: "Preview customer page",
      whatsappMessage: (n, u) =>
        `Hello ${n}, you can track your order status live via this link:\n${u}`,
    },
    branding: {
      uploadError: "Image upload failed. Please check file size and try again.",
      logoUploadError: "An error occurred while uploading the logo.",
      bgUploadError: "An error occurred while uploading the background.",
      saveError: "Failed to save changes.",
      saveSuccess:
        "Factory branding and customer page settings saved successfully.",
      identityTitle: "Factory Name & Logo",
      identityDesc:
        "Displayed in the navigation bar for all staff and on the customer tracking page",
      factoryNameLabel: "Factory / Atelier Name",
      factoryNamePlaceholder: "e.g. Ersan Fashion Atelier",
      logoLabel: "Factory Logo",
      logoAlt: "Factory Logo",
      uploading: "Uploading...",
      uploadLogo: "Upload New Logo",
      deleteLogo: "Delete Logo",
      customerPageTitle: "Customer Tracking Page Customization",
      customerPageDesc:
        "These colors and background apply only to the external customer tracking link",
      resetDefaults: "Reset Defaults",
      primaryColorLabel: "Primary Color (Buttons & Headings)",
      bgColorLabel: "Page Background Color",
      bgImageLabel: "Customer Page Background Image (optional)",
      bgImageAlt: "Customer page background",
      noImage: "No image",
      uploadBgImage: "Upload Background",
      removeBgImage: "Remove Background",
      saveBtn: "Save Branding Settings",
    },
    admin: {
      panelTitle: "Admin Panel",
      factoryFallback: "Factory",
      backToSite: "Back to Workspace",
      support: "Technical Support",
      tabs: {
        stats: "Statistics",
        team: "Team Management",
        subscription: "Subscription",
        branding: "Branding & Language",
      },
      languageSectionTitle: "Factory Workspace Language",
      languageSectionDesc:
        "The language selected here is automatically applied to all staff inside your factory.",
      languageSaved: "Factory language saved successfully.",
      languageError: "Failed to save language.",
      thisMonth: "(This Month)",
      allMonths: "All Months (All-Time)",
      periodLabel: "Show statistics for period:",
      statsCards: {
        totalInPeriod: "Orders in Period",
        deliveredInPeriod: "Delivered in Period",
        inProgress: "Currently In Progress",
        rework: "In Fitting Rework",
        ready: "Ready for Delivery",
        allTime: "Total Factory Orders (All-Time)",
      },
      stagesTitle: "Orders Distribution by Stage",
      stages: {
        pending: "Not Started",
        cutting: "Cutting",
        sewing: "Sewing",
        embellishment: "Embellishment & QC",
      },
      team: {
        addTitle: "Add New Staff or Admin",
        fullName: "Full Name",
        fullNamePlaceholder: "e.g. Sarah Smith",
        roleLabel: "Department / Role",
        emailLabel: "Login Email (auto-generated, editable)",
        passwordLabel: "Password (min 6 characters)",
        qcCheckbox: "Grant Final QC authorization to this embellisher",
        creating: "Creating...",
        addBtn: "+ Add to Team",
        listTitle: "Team Members",
        unnamed: "Unnamed",
        qcBadge: "Final QC Authorized",
        emailShort: "Email:",
        passShort: "Password:",
        copied: "Copied",
        copyLogin: "Copy Login",
        copyFull: "Copy Credentials",
        revokeQc: "Revoke Final QC",
        grantQc: "Grant Final QC",
        createdMsg: (name) =>
          `Account for (${name}) created! Copy and share the login credentials:`,
      },
      sub: {
        currentPlan: "Current Plan",
        proPlan: "Factory Pro Plan ($100 / month)",
        trialPlan: "Free Trial Period (48 Hours)",
        activeBadge: "Active",
        trialBadge: "Trial",
        manageBtn: "Manage / Renew Plan",
        upgradeBtn: "Upgrade Now",
        startDate: "Start Date",
        endDate: "Expiration Date",
        remaining: "Time Remaining",
        dayUnit: "days",
        expired: "Expired",
        expiryWarn: (d) =>
          `Notice: Only ${d} day(s) left until expiration. Please renew to avoid interruption.`,
        renewNow: "Renew Now",
        featuresTitle: "Active Plan Features for Your Factory",
        features: [
          "Fully isolated and secure workspace for your factory data",
          "Unlimited orders, measurement forms, and fitting cards",
          "Role-based team access (Sales, Cutter, Tailor, Embellisher, Admin)",
          "Shared cloud Model Library accessible by all staff",
          "Live customer WhatsApp tracking link with built-in inbox",
          "Smart calendar for cutting, fitting, and delivery deadlines",
        ],
        historyTitle: "Subscription History",
        subCount: "Total Subscriptions: 1",
        colPlan: "Plan",
        colDate: "Date",
        colStatus: "Status",
        proShort: "Pro Plan",
        trialShort: "Free Trial",
        statusActive: "Active",
        statusTrial: "Active",
      },
    },
    newOrderPage: {
      backToWorkspace: "Back to Workspace",
      title: "Add New Customer Order",
    },
    orderDetails: {
      back: "Back",
      unnamed: "Unnamed",
      whatsapp: "WhatsApp",
      whatsappMsg: (name) =>
        `Hello ${name}, we are contacting you regarding your order at our atelier.`,
      noFittings: "No fittings recorded for this order yet.",
      workTeamTitle: "Order Work Team",
      staffLabels: {
        sales: "Sales",
        cutter: "Cutter",
        tailor: "Tailor",
        embellisher: "Embellisher",
        qc: "Final QC",
      },
    },
    fittingCard: {
      stages: {
        first: "First Fitting",
        second: "Second Fitting",
        third: "Third Fitting",
        final: "Final Fitting",
      },
      defaultStage: "Fitting",
      photosCount: (c) => `${c} photos`,
      stageLabel: "Fitting Stage",
      dateLabel: "Fitting Date",
      notesLabel: "Alteration Notes",
      editImagesLabel: "Alteration Photos",
      uploadingImages: "Uploading photos...",
      addNewImages: "Add New Photos",
      saveEdits: "Save Changes",
      requiredNotesTitle: "Required Alteration Notes",
      noNotes: "No notes recorded",
      noImages: "No photos attached to this fitting",
      editBtn: "Edit Fitting / Add Photos",
      deleteBtn: "Delete Fitting Card",
      confirmDeletePrompt:
        "Are you sure you want to permanently delete this fitting?",
      uploadFailed: (n) => `Failed to upload image: ${n}`,
      uploadErrorGeneric: "An error occurred while uploading images",
    },
    productionActions: {
      startSewing: "Start Sewing",
      finishSewing: "Finish Sewing (Send to Embellishment)",
      startEmbellishment: "Start Embellishment",
      finishEmbellishment: "Finish Embellishment (Send to Final QC)",
      passFinalQc: "Pass Final QC (Complete Order)",
      updating: "Updating...",
      sendRework: "Send Order to Fitting Rework (To Sewing)",
      actionFailed: "Action failed.",
    },
    newOrderForm: {
      uploadError: "Image upload failed. Please check file size and try again.",
      customerSectionTitle: "Customer & Order Information",
      customerNameLabel: "Customer Name *",
      customerNamePlaceholder: "Full Name",
      phoneLabel: "Phone Number (WhatsApp) *",
      modelNameLabel: "Model Name *",
      modelNamePlaceholder: "e.g. Royal Wedding Dress",
      firstFittingLabel: "First Fitting Date (Optional)",
      deliveryDateLabel: "Final Delivery Date *",
      measurementsTitle: "Detailed Measurements",
      cm: "cm",
      bodyTypePlaceholder: "Regular / Plus",
      cupSizePlaceholder: "e.g. 80B",
      groups: {
        bodyChest: "Body & Bust",
        waistHips: "Waist, Hips & Length",
        shoulderTop: "Shoulder & Upper Body",
        sleeves: "Sleeves",
      },
      fields: {
        body_type: "Body Type",
        chest: "Bust / Chest",
        under_chest: "Under Bust",
        cup_length: "Cup Length",
        cup_size: "Cup Size",
        waist: "Waist",
        hips: "Hips",
        waist_set: "Waist Set",
        waist_to_floor: "Waist to Floor",
        shoulder_to_floor: "Shoulder to Floor",
        shoulder_to_bust: "Shoulder to Bust",
        shoulder_to_waist: "Shoulder to Waist",
        shoulder_back: "Back Shoulder Width",
        shoulder_front: "Front Shoulder Width",
        neck_to_shoulder: "Neck to Shoulder",
        sleeve_length: "Sleeve Length",
        inner_sleeve_length: "Inner Sleeve Length",
        bicep: "Bicep / Arm",
        elbow_width: "Elbow Width",
        wrist_width: "Wrist Width",
      },
      imagesTitle: "Model Photos",
      uploading: "Uploading photos...",
      uploadPrompt: "Click to upload model photos",
      uploadMultiHint: "You can select multiple photos",
      notesTitle: "Special Notes",
      notesPlaceholder:
        "Write any extra details about fabric, embroidery, or special customer requests...",
      savingOrder: "Saving order...",
      saveOrderBtn: "Save Order & Send to Queue",
    },
    orderBasicAccordion: {
      title: "Basic Order File & Measurements",
      noMeasurements: "No measurements recorded for this order.",
      modelNameLabel: "Model Name =",
      notesTitle: "Order Notes",
      editNotes: "Edit Notes",
      addNote: "Add Note",
      notesPlaceholder: "Write order notes here...",
      saveNotes: "Save Notes",
      noNotes: "No notes recorded for this order.",
      modelImagesTitle: "Custom Model Photos",
      addImages: "Add Model Photos",
      modelImageAlt: "Custom model photo",
      deliveryDateLabel: "Final Delivery Date =",
      firstFittingLabel: "First Fitting Date =",
    },
    newFittingForm: {
      addedSuccess: "Fitting card added successfully",
      addBtn: "Add New Fitting Card",
      formTitle: "Record New Fitting",
      closeForm: "Close form",
      notesLabel: "Required Alteration Notes for Tailor",
      notesPlaceholder: "e.g. Take in waist by 2 cm, shorten front hem...",
      imagesOptional: "Alteration Photos (Optional)",
      uploadPrompt: "Click to select alteration photos",
      uploadMultiHint: "You can select multiple photos at once",
      saveBtn: "Save Fitting Card",
      unexpectedError: "An unexpected error occurred while saving",
    },
    archiveDelete: {
      title: "Order Management (Archive / Delete)",
      deliveredBadge: "Delivered (Archived)",
      archiveBtn: "Mark Delivered (Archive)",
      archiving: "Archiving...",
      confirmArchiveBtn: "Confirm Delivery & Archive",
      deleteBtn: "Delete Order Permanently",
      deleting: "Deleting...",
      confirmDeleteBtn: "Confirm Permanent Delete",
      archiveError: "An error occurred while archiving.",
      deleteError: "An error occurred while deleting.",
    },
    messagesInbox: {
      title: "Messages Inbox",
      subtitle:
        "Customer messages from the tracking page (shared with Admin & Sales)",
      markAllRead: "Mark All as Read",
      newTab: "New",
      allMessages: (c) => `All Messages (${c})`,
      noNewMessages: "No new messages right now",
      emptyInbox: "Inbox is empty",
      newBadge: "New",
      modelPrefix: "Model:",
      replyWhatsapp: "Reply on WhatsApp",
      openOrder: "Open Order File",
      markRead: "Mark as Read",
      whatsappReplyText: (name) =>
        `Hello ${name}, replying to your message regarding your order: `,
    },
    boards: {
      cutterTitle: "Cutter Task Board",
      cutterDesc:
        "Click a customer name to view measurements and fitting photos (read-only)",
      tailorTitle: "Sewing Department",
      tailorDesc:
        "Cut orders and fitting rework. Click a card to view measurements and start or finish sewing.",
      embellishmentTitle: "Embellishment Department",
      embellishmentDesc:
        "Orders ready for embellishment, final QC, and fitting rework.",
    },
    calendarPage: {
      title: "Factory Master Calendar",
      subtitle: "Delivery deadlines and fitting appointments for all orders",
      deliveryEvent: "Delivery Date",
      firstFittingEvent: "First Fitting",
      defaultFittingEvent: "Fitting Appointment",
      fittingStages: {
        first: "First Fitting",
        second: "Second Fitting",
        final: "Final Fitting",
        extra: "Extra Fitting",
      },
    },
    modelLibrary: {
      title: "Model Library",
      subtitle: "Select a model folder to view its photos",
      createFolderBtn: "Create Folder",
      searchPlaceholder: "Search by model name...",
      noFolders: "No folders yet",
      noFoldersHint: 'Click "Create Folder" to get started',
      photosCount: (c) => `${c} photos`,
      foldersBack: "Folders",
      addPhotos: "Add Photos",
      uploading: "Uploading photos...",
      emptyFolder: "This folder is currently empty",
      emptyFolderHint: 'Click "Add Photos" to upload images into this folder',
      uploadErrorOne: "Failed to upload one of the images",
      uploadErrorGeneric:
        "An error occurred while uploading images. Please try again.",
      folderNameRequired: "Please enter a folder name",
      newNameRequired: "Please enter the new name",
      renameOption: "Rename",
      deleteOption: "Delete",
      createModalTitle: "Create New Folder",
      modelNameLabel: "Model Name *",
      modelNamePlaceholder: "Enter model name...",
      createBtn: "Create",
      renameModalTitle: "Rename Folder",
      newNameLabel: "New Name *",
      deleteModalTitle: "Delete Folder",
      deleteModalDesc: (name) =>
        `Are you sure you want to delete folder "${name}" and all its photos? This cannot be undone.`,
      deletePermanentBtn: "Delete Permanently",
    },
    factoryCalendar: {
      weekdays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"],
      addToCuttingError: "Failed to add order to cutting board",
      prevMonth: "Previous Month",
      nextMonth: "Next Month",
      today: "Today",
      filterAll: "All",
      filterPendingCut: "Pending Cut",
      filterDelivery: "Delivery",
      filterFitting: "Fitting",
      legendAvailable: "Available for Cut (Not Started)",
      legendBusy: "In Production / Completed",
      moreEvents: (c) => `+${c} more`,
      dayAppointments: "Appointments for",
      ordersCount: (c) => `${c} orders`,
      noEventsDay: "No appointments on this day",
      addToCuttingBtn: "Add to Cutting",
      takenInProgress: "Taken / In Progress",
    },
    productionBoards: {
      activeTasks: (c) => `Active Tasks (${c})`,
      myHistory: (c) => `My History (${c})`,
      searchPlaceholder: "Search by customer or model name...",
      noTailorActive: "No cut orders available for sewing right now.",
      noEmbellishmentActive:
        "No orders awaiting embellishment or final QC right now.",
      noHistory: "No orders in your work history yet.",
      qcAuthorized: "Final QC Authorized",
      cutByPrefix: "Cut:",
      sewnByPrefix: "Sewn:",
      embellishedByPrefix: "Embellished:",
      qcByPrefix: "QC:",
      cutterCuttingTitle: "Cutting (My Tasks)",
      cutterCuttingEmpty:
        "No orders in cutting — select orders from the calendar to start",
      cutterDoneTitle: "Cut Done (Log)",
      cutterDoneEmpty: "No completed cut orders yet",
      cutterUpdateError: "Failed to update order status",
      cutterConfirmPrompt:
        "Confirm sending this order to (Cut Done) log? This cannot be undone",
      cutterConfirmYes: "Yes, Cut Done",
      cutterDoneBtn: "Cut Done",
      cutterReturnTitle: "Remove from my tasks and return to calendar",
      cutterSentToLog: "Sent to log (Completed)",
      cutterLogSearchPlaceholder: "Search log by customer or model name...",
      cutterNoLogMatches: "No matching results in log",
    },
  },
};

export function getWorkspaceDict(lang?: string | null): WorkspaceDictionary {
  if (lang === "tr" || lang === "en" || lang === "ar") {
    return workspaceDictionary[lang];
  }
  return workspaceDictionary.ar;
}
