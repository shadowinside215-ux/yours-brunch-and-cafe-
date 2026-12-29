export type Language = 'en' | 'fr' | 'ar';

export interface TranslationDictionary {
  langName: string;
  nav: {
    menu: string;
    about: string;
    reviews: string;
    visit: string;
    moreOptions: string;
    getDirections: string;
    callUs: string;
    language: string;
    navigation: string;
  };
  hero: {
    eyebrow: string;
    city: string;
    tagline: string;
    subtitle: string;
    viewMenu: string;
    openMaps: string;
    hoursShort: string;
    addressShort: string;
    ratingShort: string;
    reviewsWord: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    available: string;
    unavailable: string;
    askServer: string;
    prevPage: string;
    nextPage: string;
    pageLabel: string;
    closeMenu: string;
    openMenu: string;
    coverSubtitle: string;
    openCoverHint: string;
    backCoverTitle: string;
    backCoverSubtitle: string;
    reopenCoverHint: string;
    welcomeTitle: string;
    welcomeNote: string;
    contentsTitle: string;
    continuedLabel: string;
    swipeHintMobile: string;
    arrowsHintDesktop: string;
    searchResultsTitle: string;
    noMatchTitle: string;
    noMatchPrefix: string;
    resetFilter: string;
    categoryNames: Record<string, string>;
  };
  modal: {
    preparedFresh: string;
    unavailable: string;
    close: string;
    closeAria: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    philosophyQuote: string;
    categoryLabel: string;
    locationLabel: string;
    scheduleLabel: string;
    dailyUntil: string;
    storyCards: Array<{
      index: string;
      kicker: string;
      title: string;
      description: string;
      detail: string;
    }>;
    galleryLabel: string;
  };
  reviews: {
    label: string;
    basedOnPrefix: string;
    basedOnSuffix: string;
    readAllPrefix: string;
    readAllSuffix: string;
    quote: string;
    mentionedBy: string;
    themes: string[];
  };
  contact: {
    label: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    locationLabel: string;
    directMaps: string;
    hoursLabel: string;
    openDailyPrefix: string;
    hoursNotice: string;
    phoneLabel: string;
    openMaps: string;
    callNow: string;
    googleMapsShort: string;
  };
  footer: {
    openDailyUntil: string;
    instagramEyebrow: string;
    instagramDescription: string;
    followInstagram: string;
    rights: string;
    backToTop: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    langName: 'English',
    nav: {
      menu: 'Menu',
      about: 'Story',
      reviews: 'Reviews',
      visit: 'Visit',
      moreOptions: 'Menu & Options',
      getDirections: 'Get Directions',
      callUs: 'Call Café',
      language: 'Language',
      navigation: 'Sections',
    },
    hero: {
      eyebrow: 'Café & Brunch Restaurant',
      city: 'Salé El Jadida, Morocco',
      tagline: 'Warm espresso, sizzling Moroccan skillets & unhurried mornings.',
      subtitle:
        'An upscale neighborhood café and brunch house crafted for velvety lattes, hearty breakfasts, and signature M9ila plates served indoors or on our sunlit terrace.',
      viewMenu: 'Open Menu',
      openMaps: 'Get Directions',
      hoursShort: 'Open daily until',
      addressShort: 'Salé El Jadida · X7X8+FF',
      ratingShort: 'Google Rating',
      reviewsWord: 'reviews',
    },
    menu: {
      eyebrow: 'The Kitchen & Espresso Bar',
      title: 'Yours Brunch Menu',
      subtitle: 'Click or drag a corner to turn the pages · Prices in Moroccan Dirham (DH)',
      searchPlaceholder: 'Search any dish or drink...',
      available: 'Available · Dine-in',
      unavailable: 'Currently unavailable',
      askServer: 'Ask server',
      prevPage: 'Previous',
      nextPage: 'Next',
      pageLabel: 'Page',
      closeMenu: 'Close Menu',
      openMenu: 'Open Menu',
      coverSubtitle: 'Café & Brunch Restaurant · Salé El Jadida',
      openCoverHint: 'Click or drag corner to open',
      backCoverTitle: 'Thank You for Visiting',
      backCoverSubtitle: 'Open daily until 11:00 PM · X7X8+FF, Salé El Jadida',
      reopenCoverHint: 'Click or drag to reopen menu',
      welcomeTitle: 'Welcome to Our Table',
      welcomeNote:
        'Every plate, coffee, and fresh juice is prepared to order. Tap any chapter below or turn the page to explore.',
      contentsTitle: 'Chapters',
      continuedLabel: 'cont.',
      swipeHintMobile: 'Drag corner or swipe to flip pages',
      arrowsHintDesktop: 'Drag a page corner or use arrows to flip',
      searchResultsTitle: 'Search Results',
      noMatchTitle: 'No matching items found',
      noMatchPrefix: 'No dishes matched',
      resetFilter: 'Back to menu book',
      categoryNames: {
        'coffee-hot-iced': 'Coffee Hot & Iced',
        'fresh-cold-drinks': 'Fresh & Cold Drinks',
        'sweet-cold-drinks': 'Sweet & Cold Drinks',
        'bubble-boba-tea': 'Bubble & Boba Tea',
        breakfast: 'Breakfast',
        omelette: 'Omelette',
        m9ila: 'M9ila',
        bagel: 'Bagel',
        toast: 'Toast',
        'toast-sandwich': 'Toast Sandwich',
      },
    },
    modal: {
      preparedFresh: 'Prepared fresh to order · Dine-in & Terrace',
      unavailable: 'Currently unavailable',
      close: 'Close',
      closeAria: 'Close dish details',
    },
    about: {
      eyebrow: 'Atmosphere & Craft',
      title: 'Designed for slow mornings & shared tables.',
      intro:
        'From the first pull of espresso at sunrise to late-evening conversations over warm skillets, Yours Brunch pairs tactile warmth with genuine Moroccan hospitality.',
      philosophyQuote:
        '“Brunch is more than a meal. It is time to slow down, catch up with friends, enjoy a comforting coffee, and savor something freshly prepared in Salé El Jadida.”',
      categoryLabel: 'Concept',
      locationLabel: 'Address',
      scheduleLabel: 'Hours',
      dailyUntil: 'Daily until',
      storyCards: [
        {
          index: '01',
          kicker: 'Espresso Bar',
          title: 'Specialty Coffee & Velvet Pours',
          description:
            'Calibrated espressos, silky lattes, iced coffee creations, and traditional Moroccan tea crafted to order.',
          detail: 'Freshly brewed all day',
        },
        {
          index: '02',
          kicker: 'Morning Kitchen',
          title: 'Sizzling M9ila & Hearty Breakfasts',
          description:
            'Traditional Moroccan M9ila skillets, Fasi & Chamali breakfasts, fresh bagels, and loaded toasts.',
          detail: 'Prepared fresh to order',
        },
        {
          index: '03',
          kicker: 'The Space',
          title: 'Warm Interior & Sunlit Terrace',
          description:
            'Pleasant architectural decor, soft ambient lighting, attentive staff, and relaxed outdoor terrace seating.',
          detail: 'Indoor dining & outdoor terrace',
        },
      ],
      galleryLabel: 'Café Moments',
    },
    reviews: {
      label: 'Guest Impressions',
      basedOnPrefix: 'Based on',
      basedOnSuffix: 'published Google reviews in Salé El Jadida.',
      readAllPrefix: 'Read all',
      readAllSuffix: 'reviews on Google Maps',
      quote:
        '“Generous portions and reasonable prices, accompanied by a cozy atmosphere and kind staff.”',
      mentionedBy: 'Frequently mentioned by guests',
      themes: [
        'Cozy Atmosphere',
        'Kind Staff',
        'Outdoor Terrace',
        'Pleasant Decoration',
        'Breakfast & Brunch Plates',
        'Generous Portions & Fair Value',
      ],
    },
    contact: {
      label: 'Visit & Contact',
      title: 'Find Us in Salé El Jadida',
      subtitle:
        'Stop by for your morning espresso, a leisurely brunch with friends, or an evening plate on our terrace.',
      infoTitle: 'Hours & Location',
      locationLabel: 'Address & Plus Code',
      directMaps: 'Google Maps: Yours Brunch and Cafe',
      hoursLabel: 'Opening Hours',
      openDailyPrefix: 'Open Daily · Closing at',
      hoursNotice:
        'Reported closing time is 11:00 PM. Complete schedule is subject to verification with the café.',
      phoneLabel: 'Telephone & Inquiries',
      openMaps: 'Open in Google Maps',
      callNow: 'Call Now',
      googleMapsShort: 'Google Maps',
    },
    footer: {
      openDailyUntil: 'Open daily until',
      instagramEyebrow: 'Official Instagram',
      instagramDescription:
        'Follow daily specials, freshly poured lattes, and seasonal brunch plates.',
      followInstagram: 'Follow @yoursbrunchcafe',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },

  fr: {
    langName: 'Français',
    nav: {
      menu: 'Menu',
      about: 'Histoire',
      reviews: 'Avis',
      visit: 'Visiter',
      moreOptions: 'Menu et options',
      getDirections: 'Itinéraire',
      callUs: 'Appeler le café',
      language: 'Langue',
      navigation: 'Sections',
    },
    hero: {
      eyebrow: 'Café & Restaurant Brunch',
      city: 'Salé El Jadida, Maroc',
      tagline: 'Espresso velouté, poêlées marocaines & matins sans hâte.',
      subtitle:
        'Un café-restaurant chaleureux pensé pour des lattes crémeux, des petits-déjeuners généreux et nos M9ila signatures servis en salle ou en terrasse.',
      viewMenu: 'Ouvrir le Menu',
      openMaps: 'Itinéraire',
      hoursShort: 'Ouvert tous les jours jusqu’à',
      addressShort: 'Salé El Jadida · X7X8+FF',
      ratingShort: 'Note Google',
      reviewsWord: 'avis',
    },
    menu: {
      eyebrow: 'La Cuisine & Bar à Espresso',
      title: 'Yours Brunch Menu',
      subtitle: 'Cliquez ou glissez un coin pour tourner les pages · Prix en Dirham (DH)',
      searchPlaceholder: 'Rechercher un plat ou boisson...',
      available: 'Disponible · Sur place',
      unavailable: 'Actuellement indisponible',
      askServer: 'Demander au serveur',
      prevPage: 'Précédent',
      nextPage: 'Suivant',
      pageLabel: 'Page',
      closeMenu: 'Fermer le menu',
      openMenu: 'Ouvrir le menu',
      coverSubtitle: 'Café & Restaurant Brunch · Salé El Jadida',
      openCoverHint: 'Cliquez ou glissez le coin pour ouvrir',
      backCoverTitle: 'Merci de Votre Visite',
      backCoverSubtitle: 'Ouvert tous les jours jusqu’à 23h00 · X7X8+FF, Salé El Jadida',
      reopenCoverHint: 'Cliquez ou glissez pour rouvrir le menu',
      welcomeTitle: 'Bienvenue à Notre Table',
      welcomeNote:
        'Chaque plat, café et jus frais est préparé à la commande. Choisissez un chapitre ou tournez la page.',
      contentsTitle: 'Chapitres',
      continuedLabel: 'suite',
      swipeHintMobile: 'Glissez le coin ou balayez pour tourner les pages',
      arrowsHintDesktop: 'Glissez un coin ou utilisez les flèches pour tourner',
      searchResultsTitle: 'Résultats de recherche',
      noMatchTitle: 'Aucun plat trouvé',
      noMatchPrefix: 'Aucun résultat pour',
      resetFilter: 'Retour à la carte',
      categoryNames: {
        'coffee-hot-iced': 'Coffee Hot & Iced',
        'fresh-cold-drinks': 'Fresh & Cold Drinks',
        'sweet-cold-drinks': 'Sweet & Cold Drinks',
        'bubble-boba-tea': 'Bubble & Boba Tea',
        breakfast: 'Breakfast',
        omelette: 'Omelette',
        m9ila: 'M9ila',
        bagel: 'Bagel',
        toast: 'Toast',
        'toast-sandwich': 'Toast Sandwich',
      },
    },
    modal: {
      preparedFresh: 'Préparé frais à la commande · Salle & Terrasse',
      unavailable: 'Actuellement indisponible',
      close: 'Fermer',
      closeAria: 'Fermer les détails du plat',
    },
    about: {
      eyebrow: 'Atmosphère & Savoir-Faire',
      title: 'Pensé pour des matins doux & tables partagées.',
      intro:
        'Du premier espresso du matin aux discussions du soir autour de nos poêlées chaudes, Yours Brunch marie élégance chaleureuse et hospitalité marocaine sincère.',
      philosophyQuote:
        '« Le brunch est plus qu’un repas. C’est un moment pour ralentir, retrouver ses amis, savourer un café réconfortant et déguster des plats préparés à la minute à Salé El Jadida. »',
      categoryLabel: 'Concept',
      locationLabel: 'Adresse',
      scheduleLabel: 'Horaires',
      dailyUntil: 'Tous les jours jusqu’à',
      storyCards: [
        {
          index: '01',
          kicker: 'Bar à Espresso',
          title: 'Café de Spécialité & Lattes Veloutés',
          description:
            'Espressos calibrés, lattes onctueux, cafés glacés et thé marocain préparés à la commande.',
          detail: 'Préparé frais toute la journée',
        },
        {
          index: '02',
          kicker: 'Cuisine du Matin',
          title: 'M9ila Brûlantes & Petits-Déjeuners',
          description:
            'Poêlées marocaines M9ila, petits-déjeuners Fasi & Chamali, bagels frais et toasts gourmands.',
          detail: 'Cuisiné frais à la minute',
        },
        {
          index: '03',
          kicker: 'Le Lieu',
          title: 'Intérieur Chaleureux & Terrasse',
          description:
            'Décoration soignée, lumière douce, personnel attentionné et terrasse extérieure agréable toute la journée.',
          detail: 'Salle intérieure & terrasse extérieure',
        },
      ],
      galleryLabel: 'Instants au Café',
    },
    reviews: {
      label: 'Impressions Clients',
      basedOnPrefix: 'Basé sur',
      basedOnSuffix: 'avis Google publiés à Salé El Jadida.',
      readAllPrefix: 'Lire les',
      readAllSuffix: 'avis sur Google Maps',
      quote:
        '« Portions généreuses et prix raisonnables, accompagnés d’une ambiance chaleureuse et d’un personnel très aimable. »',
      mentionedBy: 'Souvent mentionné par nos clients',
      themes: [
        'Ambiance chaleureuse',
        'Personnel aimable',
        'Terrasse extérieure',
        'Décoration agréable',
        'Assiettes petit-déjeuner et brunch',
        'Portions généreuses et prix justes',
      ],
    },
    contact: {
      label: 'Visite & Contact',
      title: 'Nous Trouver à Salé El Jadida',
      subtitle:
        'Rejoignez-nous pour votre espresso matinal, un brunch convivial entre amis ou un repas en soirée.',
      infoTitle: 'Horaires & Adresse',
      locationLabel: 'Adresse & Plus Code',
      directMaps: 'Google Maps : Yours Brunch and Cafe',
      hoursLabel: 'Horaires d’ouverture',
      openDailyPrefix: 'Ouvert tous les jours · Fermeture à',
      hoursNotice:
        'L’heure de fermeture indiquée est 23h00. Les horaires complets peuvent être confirmés auprès du café.',
      phoneLabel: 'Téléphone & Renseignements',
      openMaps: 'Ouvrir dans Google Maps',
      callNow: 'Appeler',
      googleMapsShort: 'Google Maps',
    },
    footer: {
      openDailyUntil: 'Ouvert tous les jours jusqu’à',
      instagramEyebrow: 'Instagram Officiel',
      instagramDescription:
        'Suivez nos spécialités du jour, nos lattes fraîchement versés et nos assiettes brunch.',
      followInstagram: 'Suivre @yoursbrunchcafe',
      rights: 'Tous droits réservés.',
      backToTop: 'Haut de page',
    },
  },

  ar: {
    langName: 'العربية',
    nav: {
      menu: 'القائمة',
      about: 'قصتنا',
      reviews: 'التقييمات',
      visit: 'الموقع',
      moreOptions: 'القائمة والخيارات',
      getDirections: 'الاتجاهات',
      callUs: 'اتصل بنا',
      language: 'اللغة',
      navigation: 'الأقسام',
    },
    hero: {
      eyebrow: 'مقهى ومطعم برانش',
      city: 'سلا الجديدة، المغرب',
      tagline: 'إسبريسو دافئ، مقيلات مغربية ساخنة وصباحات هادئة.',
      subtitle:
        'مقهى ومطعم برانش راقٍ في سلا الجديدة للاتيه المخملي، الفطور المتكامل، وأطباق المقيلة المميزة في جلسة داخلية أو على التراس المشمس.',
      viewMenu: 'افتح القائمة',
      openMaps: 'الاتجاهات',
      hoursShort: 'مفتوح يومياً حتى',
      addressShort: 'سلا الجديدة · X7X8+FF',
      ratingShort: 'تقييم جوجل',
      reviewsWord: 'تقييم',
    },
    menu: {
      eyebrow: 'المطبخ وركن الإسبريسو',
      title: 'Yours Brunch Menu',
      subtitle: 'اضغط أو اسحب الزاوية لتقليب الصفحات · الأسعار بالدرهم (DH)',
      searchPlaceholder: 'ابحث عن أي طبق أو مشروب...',
      available: 'متوفر · داخل المقهى',
      unavailable: 'غير متوفر حالياً',
      askServer: 'اسأل النادل',
      prevPage: 'السابق',
      nextPage: 'التالي',
      pageLabel: 'صفحة',
      closeMenu: 'إغلاق القائمة',
      openMenu: 'فتح القائمة',
      coverSubtitle: 'مقهى ومطعم برانش · سلا الجديدة',
      openCoverHint: 'اضغط أو اسحب الزاوية للفتح',
      backCoverTitle: 'شكراً لزيارتكم',
      backCoverSubtitle: 'مفتوح يومياً حتى 11:00 مساءً · X7X8+FF، سلا الجديدة',
      reopenCoverHint: 'اضغط أو اسحب لإعادة فتح القائمة',
      welcomeTitle: 'مرحباً بكم في مائدتنا',
      welcomeNote:
        'كل طبق وقهوة وعصير طازج يُحضّر عند الطلب. اختر قسماً أو اقلب الصفحة للتصفح.',
      contentsTitle: 'الأقسام',
      continuedLabel: 'تتمة',
      swipeHintMobile: 'اسحب الزاوية أو مرّر لتقليب الصفحات',
      arrowsHintDesktop: 'اسحب زاوية الصفحة أو استخدم الأسهم للتقليب',
      searchResultsTitle: 'نتائج البحث',
      noMatchTitle: 'لم يتم العثور على أطباق مطابقة',
      noMatchPrefix: 'لا توجد نتائج للبحث عن',
      resetFilter: 'العودة إلى القائمة',
      categoryNames: {
        'coffee-hot-iced': 'Coffee Hot & Iced',
        'fresh-cold-drinks': 'Fresh & Cold Drinks',
        'sweet-cold-drinks': 'Sweet & Cold Drinks',
        'bubble-boba-tea': 'Bubble & Boba Tea',
        breakfast: 'Breakfast',
        omelette: 'Omelette',
        m9ila: 'M9ila',
        bagel: 'Bagel',
        toast: 'Toast',
        'toast-sandwich': 'Toast Sandwich',
      },
    },
    modal: {
      preparedFresh: 'يُحضّر طازجاً عند الطلب · الجلسة الداخلية والتراس',
      unavailable: 'غير متوفر حالياً',
      close: 'إغلاق',
      closeAria: 'إغلاق تفاصيل الطبق',
    },
    about: {
      eyebrow: 'الأجواء والحرفية',
      title: 'مُصمّم لصباحات هادئة ومائدة تجمع الأحبة.',
      intro:
        'من أول فنجان إسبريسو في الصباح حتى أحاديث المساء حول المقيلات الساخنة، يجمع Yours Brunch بين الدفء الراقي والضيافة المغربية الأصيلة.',
      philosophyQuote:
        '«البرانش أكثر من مجرد وجبة؛ إنه وقت للهدوء، ولقاء الأصدقاء، والاستمتاع بقهوة دافئة وتذوّق أطباق طازجة في سلا الجديدة.»',
      categoryLabel: 'الفئة',
      locationLabel: 'العنوان',
      scheduleLabel: 'ساعات العمل',
      dailyUntil: 'يومياً حتى',
      storyCards: [
        {
          index: '01',
          kicker: 'ركن الإسبريسو',
          title: 'قهوة مختصة ولاتيه مخملي',
          description:
            'إسبريسو متوازن، لاتيه ناعم، قهوة مثلجة، وشاي مغربي تقليدي يُحضّر عند الطلب.',
          detail: 'تحضير طازج طوال اليوم',
        },
        {
          index: '02',
          kicker: 'مطبخ الصباح',
          title: 'مقيلة ساخنة وفطور متكامل',
          description:
            'مقيلات مغربية ساخنة، فطور فاسي وشمالي، بيغل طازج وتوست شهي.',
          detail: 'تُحضّر طازجة عند الطلب',
        },
        {
          index: '03',
          kicker: 'المكان',
          title: 'جلسة داخلية دافئة وتراس مشمس',
          description:
            'ديكور أنيق، إضاءة دافئة هادئة، طاقم لطيف، وتراس خارجي مريح طوال اليوم.',
          detail: 'جلسة داخلية وتراس خارجي',
        },
      ],
      galleryLabel: 'لحظات من المقهى',
    },
    reviews: {
      label: 'آراء الضيوف',
      basedOnPrefix: 'استناداً إلى',
      basedOnSuffix: 'تقييماً منشوراً على جوجل في سلا الجديدة.',
      readAllPrefix: 'اقرأ جميع التقييمات',
      readAllSuffix: 'على خرائط جوجل',
      quote:
        '«حصص سخية وأسعار مناسبة، مع أجواء دافئة وطاقم عمل لطيف جداً.»',
      mentionedBy: 'أبرز ما يذكره الزوار',
      themes: [
        'أجواء دافئة ومريحة',
        'طاقم عمل لطيف',
        'تراس خارجي',
        'ديكور جميل',
        'أطباق فطور وبرانش',
        'حصص سخية وأسعار مناسبة',
      ],
    },
    contact: {
      label: 'الزيارة والتواصل',
      title: 'زورونا في سلا الجديدة',
      subtitle:
        'انضم إلينا لقهوتك الصباحية، أو لبرانش هادئ مع الأصدقاء، أو لوجبة مسائية شهية.',
      infoTitle: 'ساعات العمل والموقع',
      locationLabel: 'الموقع ورمز Plus Code',
      directMaps: 'خرائط جوجل: Yours Brunch and Cafe',
      hoursLabel: 'ساعات العمل',
      openDailyPrefix: 'مفتوح يومياً · وقت الإغلاق',
      hoursNotice:
        'وقت الإغلاق المعلن هو الساعة 11:00 مساءً. يُرجى التأكد من الأوقات الكاملة مع إدارة المقهى.',
      phoneLabel: 'الهاتف والاستفسارات',
      openMaps: 'افتح في خرائط جوجل',
      callNow: 'اتصل الآن',
      googleMapsShort: 'خرائط جوجل',
    },
    footer: {
      openDailyUntil: 'مفتوح يومياً حتى',
      instagramEyebrow: 'إنستغرام الرسمي',
      instagramDescription:
        'تابع أطباقنا اليومية وفناجين القهوة الطازجة وآخر أخبار المقهى.',
      followInstagram: 'تابع @yoursbrunchcafe',
      rights: 'جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',
    },
  },
};
