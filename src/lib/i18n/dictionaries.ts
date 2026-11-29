export type Locale = "ar" | "en" | "tr";

export const dictionary = {
  ar: {
    dir: "rtl",
    brand: "مَشغَل OS",
    nav: {
      features: "المميزات",
      solutions: "الحلول",
      pricing: "الأسعار",
      about: "من نحن",
      contact: "تواصل معنا",
    },
    auth: {
      login: "تسجيل الدخول",
      register: "ابدأ تجربتك المجانية (48 ساعة)",
      join: "أنشئ مساحة عمل مشغلك الآن",
    },
    hero: {
      title: "نظّم مشغلك، تتبع البروفا، وأدر فريق الخياطين بضغطة زر.",
      sub: "نظام التشغيل B2B السحابي المتكامل والمصمم خصيصاً لرقمنة مصانع الخياطة ومشاغل الأزياء. تخلص نهائياً من فوضى الدفاتر الورقية، والمقاسات الضائعة، والرسائل المبعثرة على واتساب. اربط قسم الاستقبال بالمُفصّل والخياطين في بيئة عمل واحدة مشفرة ومغلقة لمصنعك فقط.",
    },
    socialProof: "المنصة الأولى الموثوقة لإدارة وتطوير:",
    marquee: ["مشاغل فساتين الزفاف", "مصانع الألبسة الجاهزة", "ورشات تفصيل البدلات", "مشاغل العبايات والجلابيات", "مصانع الزي الموحد", "أتيليهات الأزياء الراقية"],
    featuresSections: {
      kanbanTitle: "لوحة إنتاج تفاعلية (Kanban) تلغي الحاجة للسؤال: 'وين صار الفستان؟'",
      kanbanDesc: "بنية تحتية متطورة لتتبع كل طلبية من لحظة دخول الزبونة للاستقبال وحتى التسليم النهائي. بمجرد إدخال الطلب، يظهر كرت العمل أمام 'المُفصّل'. وبعد القص، يتم سحب الكرت تقنياً إلى مرحلة 'الخياطة'، ثم إلى 'التزيين' وأخيراً 'الكنترول'. هذه الآلية تضمن أن مدير المصنع يرى صورة بانورامية لسير العمل في مشغله لحظة بلحظة، وتمنع تراكم المهام أو نسيان أي طلب.",
      kanbanPoints: ["تتبع دقيق بنظام النقاط الملونة لكل مرحلة.", "صلاحيات مخصصة (الخياط يرى عمله فقط ولا يمكنه حذف الطلب).", "إشعار فوري عند انتقال القطعة من قسم لآخر."],
      
      archiveTitle: "أرشيف مركزي للموديلات وكروت البروفا لكل زبونة",
      archiveDesc: "كم مرة ضاعت تفاصيل التعديلات المطلوبة (البروفا) لأنها كُتبت على ورقة صغيرة أو أُرسلت في محادثة واتساب؟ مع مَشغَل OS، كل زبونة لها ملف رقمي دائم (دوسيّه). يمكنك رفع صور الموديل الأساسي، وإضافة كروت البروفا المتتالية مع صور التعديلات المطلوبة ومقاساتها الدقيقة. كل هذا يُحفظ سحابياً ويظهر مباشرة على شاشة الخياط ليقرأه بوضوح.",
      archivePoints: ["مكتبة صور عالية الدقة بديلة لجوجل درايف.", "ربط كل بروفا جديدة بتاريح ووقت محدد.", "حماية تامة لصور الزبائن بفضل معمارية Multi-Tenancy."],
      
      calendarTitle: "تقويم ذكي لجدولة مواعيد القص والتسليم بدون ضغط",
      calendarDesc: "الجدولة الخاطئة هي العدو الأول لأي مشغل. نظام التقويم المدمج لدينا يقوم بتوزيع الطلبات بناءً على تواريخ التسليم النهائية ومواعيد البروفا. الواجهة توضح لك الأيام المزدحمة باللون الأحمر لتتجنب قبول طلبات مستعجلة، وتضمن لك تسليم فساتين زبائنك في الموعد المحدد دون أي تأخير يحرجك معهم.",
      calendarPoints: ["نظرة يومية، أسبوعية، وشهرية لمهام المشغل.", "إشعارات تلقائية للطلبات التي اقترب موعد تسليمها.", "تنسيق تلقائي لمواعيد الزبائن مع أوقات فراغ المُفصّل."],
    },
    cta: {
      title: "هل أنت مستعد لنقل مشغلك إلى المستوى الاحترافي؟",
      sub: "انضم إلى ثورة الرقمنة في عالم الأزياء. افتح حسابك الآن، واستمتع بكافة الميزات مجاناً لمدة 48 ساعة دون إدخال أي بطاقة ائتمانية. اكتشف كيف سيتغير سير العمل في مصنعك للأبد.",
    },
    footer: {
      product: "المنتج",
      company: "الشركة",
      legal: "قانوني",
      privacy: "سياسة الخصوصية",
      terms: "شروط الاستخدام",
      copyright: "جميع الحقوق محفوظة لمَشغَل OS © 2026",
    },
  },
  en: { dir: "ltr", brand: "Atelier OS", nav: { features: "Features", solutions: "Solutions", pricing: "Pricing", about: "About Us", contact: "Contact" }, auth: { login: "Log in", register: "Start 48h Free Trial", join: "Create Your Workspace" }, hero: { title: "Organize your atelier, track fittings, and manage your tailoring team.", sub: "The ultimate B2B cloud OS built for garment factories. Eliminate paper clutter and WhatsApp chaos. Connect reception, cutters, and tailors in one secure workspace." }, socialProof: "The trusted platform for managing:", marquee: ["Bridal Ateliers", "Ready-to-Wear Factories", "Men's Suit Tailors", "Abaya Workshops", "Uniform Factories", "Haute Couture"], featuresSections: { kanbanTitle: "Interactive Kanban Board", kanbanDesc: "Track every order seamlessly from reception to delivery. Move cards from 'Cutting' to 'Sewing' and maintain full visibility over your production line.", kanbanPoints: ["Color-coded stage tracking.", "Role-based access.", "Instant stage transition alerts."], archiveTitle: "Centralized Model & Fitting Archive", archiveDesc: "Keep a digital dossier for every client. Upload model photos and fitting notes directly to the client's card for your tailors to see clearly.", archivePoints: ["High-res image library.", "Timestamped fitting cards.", "Multi-tenant data isolation."], calendarTitle: "Smart Scheduling Calendar", calendarDesc: "Avoid bottlenecks with our built-in calendar. Schedule fittings and delivery dates accurately to ensure on-time delivery every time.", calendarPoints: ["Daily/Weekly/Monthly views.", "Deadline proximity alerts.", "Efficient appointment routing."] }, cta: { title: "Ready to take your atelier to the next level?", sub: "Join the digital revolution in fashion. Start your 48-hour fully featured free trial today, no credit card required." }, footer: { product: "Product", company: "Company", legal: "Legal", privacy: "Privacy Policy", terms: "Terms of Use", copyright: "All rights reserved Atelier OS © 2026" } },
  tr: { dir: "ltr", brand: "Atelier OS", nav: { features: "Özellikler", solutions: "Çözümler", pricing: "Fiyatlandırma", about: "Hakkımızda", contact: "İletişim" }, auth: { login: "Giriş Yap", register: "48 Saat Ücretsiz Dene", join: "Çalışma Alanınızı Oluşturun" }, hero: { title: "Atölyenizi düzenleyin, provaları takip edin, ekibinizi yönetin.", sub: "Moda evleri için tasarlanmış B2B bulut işletim sistemi. Kağıt ve WhatsApp karmaşasına son verin. Tüm ekibi tek bir güvenli alanda birleştirin." }, socialProof: "Aşağıdakilerin yönetimi için güvenilir platform:", marquee: ["Gelinlik Atölyeleri", "Hazır Giyim Fabrikaları", "Erkek Takım Elbise Terzileri", "Abaya Atölyeleri", "Üniforma Fabrikaları", "Haute Couture"], featuresSections: { kanbanTitle: "İnteraktif Üretim Panosu", kanbanDesc: "Her siparişi kabulden teslimata kadar sorunsuzca takip edin. Üretim hattınızı anında görmek için kartları sürükleyin.", kanbanPoints: ["Renk kodlu aşama takibi.", "Role dayalı erişim.", "Anlık aşama bildirimleri."], archiveTitle: "Merkezi Model ve Prova Arşivi", archiveDesc: "Her müşteri için dijital bir dosya tutun. Terzilerinizin net görmesi için model fotoğraflarını ve prova notlarını doğrudan karta yükleyin.", archivePoints: ["Yüksek çözünürlüklü kütüphane.", "Zaman damgalı prova kartları.", "Tam veri izolasyonu."], calendarTitle: "Akıllı Planlama Takvimi", calendarDesc: "Gecikmeleri önlemek için provaları ve teslimatları akıllıca planlayın. İş yükünüzü dengeleyin.", calendarPoints: ["Günlük/Haftalık görünümler.", "Teslimat uyarıları.", "Verimli randevu yönetimi."] }, cta: { title: "Atölyenizi bir üst seviyeye taşımaya hazır mısınız?", sub: "Moda dünyasındaki dijital devrime katılın. Kredi kartı gerekmeden 48 saatlik ücretsiz denemenizi hemen başlatın." }, footer: { product: "Ürün", company: "Şirket", legal: "Yasal", privacy: "Gizlilik Politikası", terms: "Kullanım Koşulları", copyright: "Tüm hakları saklıdır Atelier OS © 2026" } }
} as const;