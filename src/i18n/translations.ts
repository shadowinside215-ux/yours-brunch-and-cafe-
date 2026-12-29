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
    category: string;
    city: string;
    subtitlePrefix: string;
    viewMenu: string;
    openMaps: string;
    cardEyebrow: string;
    cardTitle: string;
    addressLabel: string;
    hoursLabel: string;
    hoursValuePrefix: string;
    priceRangeLabel: string;
    priceRangeValue: string;
    ratingLabel: string;
    reviewsWord: string;
    terraceNote: string;
  };
  menu: {
    title: string;
    subtitle: string;
    all: string;
    searchPlaceholder: string;
    available: string;
    unavailable: string;
    details: string;
    askServer: string;
    noMatchTitle: string;
    noMatchPrefix: string;
    resetFilter: string;
    categoryNames: Record<string, string>;
    itemDescriptions: Record<string, string>;
  };
  modal: {
    preparedFresh: string;
    unavailable: string;
    close: string;
    closeAria: string;
  };
  about: {
    philosophyLabel: string;
    philosophyTitle: string;
    philosophyQuote: string;
    categoryLabel: string;
    locationLabel: string;
    scheduleLabel: string;
    dailyUntil: string;
    aboutLabel: string;
    aboutIntro: string;
    pillars: Array<{ index: string; title: string; description: string }>;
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
      about: 'About',
      reviews: 'Reviews',
      visit: 'Visit',
      moreOptions: 'Menu & Options',
      getDirections: 'Get Directions',
      callUs: 'Call Café',
      language: 'Language',
      navigation: 'Sections',
    },
    hero: {
      category: 'Coffee Shop / Brunch Restaurant',
      city: 'Salé El Jadida, Morocco',
      subtitlePrefix:
        'Slow mornings, handcrafted coffee, and freshly prepared Moroccan plates in Salé El Jadida. Enjoy indoor dining or our outdoor terrace daily until',
      viewMenu: 'View menu',
      openMaps: 'Open in Google Maps',
      cardEyebrow: 'Salé El Jadida · Morocco',
      cardTitle: 'At a Glance',
      addressLabel: 'Address',
      hoursLabel: 'Hours & Service',
      hoursValuePrefix: 'Dine-in & Terrace · Open daily till',
      priceRangeLabel: 'Price Range',
      priceRangeValue: 'DH 22–40 per plate',
      ratingLabel: 'Google Rating',
      reviewsWord: 'reviews',
      terraceNote: 'Freshly prepared to order · Indoor & Outdoor Seating',
    },
    menu: {
      title: 'Menu',
      subtitle: 'Freshly prepared to order · Prices in Moroccan Dirham (DH)',
      all: 'All',
      searchPlaceholder: 'Search menu...',
      available: 'Available · Dine-in',
      unavailable: 'Currently unavailable',
      details: 'Details',
      askServer: 'Ask server',
      noMatchTitle: 'No matching dishes found',
      noMatchPrefix: 'No items matched',
      resetFilter: 'Reset filter',
      categoryNames: {
        'm9ila-house': 'House & Kefta M9ila',
        'm9ila-seafood': 'Seafood M9ila (Fruits de Mer)',
      },
      itemDescriptions: {
        'yours-m9ila':
          'The house signature skillet of Yours Brunch and Cafe. Sizzling farm eggs prepared in comforting spiced tomato sauce with Moroccan herbs and house seasoning, served piping hot with fresh bread.',
        'm9ila-kefta':
          'Traditional bubbling skillet featuring Moroccan spiced minced beef meatballs (kefta), slow-simmered in rich tomato chermoula, garlic, cumin, and fresh cilantro.',
        'm9ila-calamar':
          'Tender calamari sautéed in a sizzling virgin olive oil skillet with fresh garlic, chopped flat-leaf parsley, lemon, paprika, and savory Moroccan spices.',
        'm9ila-crevette':
          'Succulent fresh pink shrimp cooked to perfection in a bubbling skillet with olive oil, garlic, mild chili, tomato chermoula, and fragrant garden herbs.',
        'm9ila-bouzroug':
          'Authentic coastal Moroccan specialty: fresh mussels (bouzroug) simmered in a robust spiced tomato chermoula sauce with cumin, garlic, coriander, and lemon.',
        'm9ila-mix':
          'The grand royal skillet combining tender calamari, juicy shrimp, and spiced kefta meatballs in rich aromatic chermoula sauce.',
      },
    },
    modal: {
      preparedFresh: 'Prepared fresh to order · Dine-in',
      unavailable: 'Currently unavailable',
      close: 'Close',
      closeAria: 'Close dish details',
    },
    about: {
      philosophyLabel: 'Philosophy & Hospitality',
      philosophyTitle: 'Slow mornings & shared tables.',
      philosophyQuote:
        '“Brunch is more than a meal. It is time to slow down, catch up with friends, enjoy a comforting coffee, and discover something delicious in Salé El Jadida.”',
      categoryLabel: 'Category',
      locationLabel: 'Location',
      scheduleLabel: 'Schedule',
      dailyUntil: 'Daily until',
      aboutLabel: 'About Yours Brunch and Cafe',
      aboutIntro:
        'Yours Brunch and Cafe welcomes you to peaceful mornings and relaxed afternoons. Whether you stop by for your daily espresso, a freshly prepared M9ila plate, or a leisurely weekend brunch with friends, our terrace and cozy interior offer the ideal setting.',
      pillars: [
        {
          index: '01',
          title: 'Coffee & Cafe Favorites',
          description:
            'Velvety cafe lattes, robust espresso, and blended beverages crafted to start your morning right.',
        },
        {
          index: '02',
          title: 'Sweet & Savory Brunch',
          description:
            'Freshly cooked savory plates, traditional Moroccan M9ila, and comforting brunch favorites prepared to order.',
        },
        {
          index: '03',
          title: 'A Cozy, Welcoming Atmosphere',
          description:
            'Pleasant decoration, kind and attentive staff, and comfortable indoor and outdoor terrace seating.',
        },
        {
          index: '04',
          title: 'A Place to Share Moments',
          description:
            'The ideal setting in Salé El Jadida to meet friends, enjoy a slow breakfast, or unwind in the evening.',
        },
      ],
      galleryLabel: 'Gallery',
    },
    reviews: {
      label: 'Google Reviews',
      basedOnPrefix: 'Based on',
      basedOnSuffix: 'published customer reviews in Salé El Jadida.',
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
        'Join us for your morning espresso, a slow brunch with friends, or an evening meal.',
      locationLabel: 'Location & Plus Code',
      directMaps: 'Direct Google Maps: Yours Brunch and Cafe',
      hoursLabel: 'Opening Hours',
      openDailyPrefix: 'Open Daily · Reported closing at',
      hoursNotice:
        'Reported closing time is 11 PM. Complete schedule is subject to verification with the owner.',
      phoneLabel: 'Telephone & Inquiries',
      openMaps: 'Open in Google Maps',
      callNow: 'Call Now',
      googleMapsShort: 'Google Maps',
    },
    footer: {
      openDailyUntil: 'Open daily until',
      instagramEyebrow: 'Official Instagram',
      instagramDescription:
        'Follow daily specials, freshly prepared plates, and café updates.',
      followInstagram: 'Follow @yoursbrunchcafe',
      rights: 'All rights reserved.',
      backToTop: 'Back to top',
    },
  },

  fr: {
    langName: 'Français',
    nav: {
      menu: 'Menu',
      about: 'À propos',
      reviews: 'Avis',
      visit: 'Visiter',
      moreOptions: 'Menu et options',
      getDirections: 'Itinéraire',
      callUs: 'Appeler le café',
      language: 'Langue',
      navigation: 'Sections',
    },
    hero: {
      category: 'Café / Restaurant Brunch',
      city: 'Salé El Jadida, Maroc',
      subtitlePrefix:
        'Matinées douces, café artisanal et plats marocains fraîchement préparés à Salé El Jadida. Profitez de notre salle intérieure ou de notre terrasse tous les jours jusqu’à',
      viewMenu: 'Voir le menu',
      openMaps: 'Ouvrir dans Google Maps',
      cardEyebrow: 'Salé El Jadida · Maroc',
      cardTitle: 'Informations clés',
      addressLabel: 'Adresse',
      hoursLabel: 'Horaires et service',
      hoursValuePrefix: 'Sur place et terrasse · Ouvert tous les jours jusqu’à',
      priceRangeLabel: 'Tarifs',
      priceRangeValue: '22–40 DH par plat',
      ratingLabel: 'Note Google',
      reviewsWord: 'avis',
      terraceNote: 'Préparé à la commande · Salle intérieure et terrasse',
    },
    menu: {
      title: 'Menu',
      subtitle: 'Préparé frais à la commande · Prix en Dirham marocain (DH)',
      all: 'Tout',
      searchPlaceholder: 'Rechercher un plat...',
      available: 'Disponible · Sur place',
      unavailable: 'Actuellement indisponible',
      details: 'Détails',
      askServer: 'Demander au serveur',
      noMatchTitle: 'Aucun plat trouvé',
      noMatchPrefix: 'Aucun résultat pour',
      resetFilter: 'Réinitialiser le filtre',
      categoryNames: {
        'm9ila-house': 'M9ila Maison & Kefta',
        'm9ila-seafood': 'M9ila Fruits de Mer',
      },
      itemDescriptions: {
        'yours-m9ila':
          'La poêlée signature de Yours Brunch and Cafe. Œufs fermiers mijotés dans une sauce tomate épicée aux herbes marocaines et assaisonnement maison, servis brûlants avec du pain frais.',
        'm9ila-kefta':
          'Poêlée traditionnelle garnie de boulettes de bœuf haché (kefta) aux épices marocaines, mijotées dans une riche chermoula à la tomate, ail, cumin et coriandre fraîche.',
        'm9ila-calamar':
          'Calamars tendres sautés à l’huile d’olive vierge avec ail frais, persil plat ciselé, citron, paprika et épices marocaines savoureuses.',
        'm9ila-crevette':
          'Crevettes roses fraîches saisies à la perfection dans une poêlée parfumée à l’huile d’olive, ail, piment doux, chermoula à la tomate et herbes aromatiques.',
        'm9ila-bouzroug':
          'Spécialité côtière marocaine authentique : moules fraîches (bouzroug) mijotées dans une sauce chermoula relevée au cumin, ail, coriandre et citron.',
        'm9ila-mix':
          'La grande poêlée royale réunissant calamars tendres, crevettes juteuses et boulettes de kefta épicées dans une chermoula aromatique.',
      },
    },
    modal: {
      preparedFresh: 'Préparé frais à la commande · Sur place',
      unavailable: 'Actuellement indisponible',
      close: 'Fermer',
      closeAria: 'Fermer les détails du plat',
    },
    about: {
      philosophyLabel: 'Philosophie & Hospitalité',
      philosophyTitle: 'Matins doux & tables partagées.',
      philosophyQuote:
        '« Le brunch est plus qu’un repas. C’est un moment pour ralentir, retrouver ses amis, savourer un café réconfortant et découvrir de délicieuses saveurs à Salé El Jadida. »',
      categoryLabel: 'Catégorie',
      locationLabel: 'Emplacement',
      scheduleLabel: 'Horaires',
      dailyUntil: 'Tous les jours jusqu’à',
      aboutLabel: 'À propos de Yours Brunch and Cafe',
      aboutIntro:
        'Yours Brunch and Cafe vous accueille pour des matins paisibles et des après-midis détendus. Que vous passiez pour votre espresso quotidien, une M9ila fraîchement préparée ou un brunch entre amis, notre terrasse et notre intérieur chaleureux vous offrent le cadre idéal.',
      pillars: [
        {
          index: '01',
          title: 'Cafés & Boissons Signatures',
          description:
            'Lattes veloutés, espressos intenses et boissons préparées avec soin pour bien commencer la journée.',
        },
        {
          index: '02',
          title: 'Brunch Sucré & Salé',
          description:
            'Plats salés cuisinés à la minute, M9ila marocaine traditionnelle et classiques du brunch préparés à la commande.',
        },
        {
          index: '03',
          title: 'Atmosphère Chaleureuse',
          description:
            'Décoration soignée, personnel attentionné et places confortables en salle comme en terrasse.',
        },
        {
          index: '04',
          title: 'Un Lieu de Partage',
          description:
            'L’adresse idéale à Salé El Jadida pour retrouver ses proches, prendre un petit-déjeuner tranquille ou se détendre en soirée.',
        },
      ],
      galleryLabel: 'Galerie',
    },
    reviews: {
      label: 'Avis Google',
      basedOnPrefix: 'Basé sur',
      basedOnSuffix: 'avis clients publiés à Salé El Jadida.',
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
      locationLabel: 'Adresse & Plus Code',
      directMaps: 'Google Maps direct : Yours Brunch and Cafe',
      hoursLabel: 'Horaires d’ouverture',
      openDailyPrefix: 'Ouvert tous les jours · Fermeture indiquée à',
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
        'Suivez nos spécialités du jour, nos plats fraîchement préparés et les nouveautés du café.',
      followInstagram: 'Suivre @yoursbrunchcafe',
      rights: 'Tous droits réservés.',
      backToTop: 'Haut de page',
    },
  },

  ar: {
    langName: 'العربية',
    nav: {
      menu: 'القائمة',
      about: 'عن المقهى',
      reviews: 'التقييمات',
      visit: 'الموقع',
      moreOptions: 'القائمة والخيارات',
      getDirections: 'الاتجاهات',
      callUs: 'اتصل بنا',
      language: 'اللغة',
      navigation: 'الأقسام',
    },
    hero: {
      category: 'مقهى ومطعم برانش',
      city: 'سلا الجديدة، المغرب',
      subtitlePrefix:
        'صباحات هادئة، قهوة محضّرة بإتقان، وأطباق مغربية طازجة في سلا الجديدة. استمتع بالجلسة الداخلية أو التراس الخارجي يومياً حتى الساعة',
      viewMenu: 'تصفّح القائمة',
      openMaps: 'افتح في خرائط جوجل',
      cardEyebrow: 'سلا الجديدة · المغرب',
      cardTitle: 'معلومات المقهى',
      addressLabel: 'العنوان',
      hoursLabel: 'أوقات العمل والخدمة',
      hoursValuePrefix: 'جلسة داخلية وتراس · مفتوح يومياً حتى',
      priceRangeLabel: 'الأسعار',
      priceRangeValue: '22–40 درهم للطبق',
      ratingLabel: 'تقييم جوجل',
      reviewsWord: 'تقييم',
      terraceNote: 'تحضير طازج عند الطلب · جلسة داخلية وتراس خارجي',
    },
    menu: {
      title: 'القائمة',
      subtitle: 'تُحضّر طازجة عند الطلب · الأسعار بالدرهم المغربي (DH)',
      all: 'الكل',
      searchPlaceholder: 'ابحث في القائمة...',
      available: 'متوفر · داخل المقهى',
      unavailable: 'غير متوفر حالياً',
      details: 'التفاصيل',
      askServer: 'اسأل النادل',
      noMatchTitle: 'لم يتم العثور على أطباق مطابقة',
      noMatchPrefix: 'لا توجد نتائج للبحث عن',
      resetFilter: 'إعادة الضبط',
      categoryNames: {
        'm9ila-house': 'مقيلة الدار والكفتة',
        'm9ila-seafood': 'مقيلة فواكه البحر',
      },
      itemDescriptions: {
        'yours-m9ila':
          'الطبق المميز لمقهى Yours Brunch and Cafe. بيض بلدي ساخن في صلصة طماطم متبّلة بالأعشاب المغربية وتتبيلة الدار، يُقدّم ساخناً مع خبز طازج.',
        'm9ila-kefta':
          'مقيلة تقليدية بكرات لحم البقر المفروم (الكفتة) المتبّلة على الطريقة المغربية، مطهوة على نار هادئة مع الشرمولة والثوم والكمون والقزبر الطازج.',
        'm9ila-calamar':
          'كالامار طري مطهو في زيت الزيتون البكر مع الثوم الطازج والبقدونس والليمون والفلفل الأحمر والتوابل المغربية اللذيذة.',
        'm9ila-crevette':
          'روبيان وردي طازج مطهو بإتقان في مقيلة ساخنة بزيت الزيتون والثوم والفلفل الخفيف وصلصة الشرمولة والأعشاب العطرية.',
        'm9ila-bouzroug':
          'طبق مغربي ساحلي أصيل: بلح البحر الطازج (بوزروك) مطهو في صلصة شرمولة غنية بالتوابل مع الكمون والثوم والقزبر والليمون.',
        'm9ila-mix':
          'المقيلة الملكية التي تجمع بين الكالامار الطري والروبيان اللذيذ وكرات الكفتة المتبّلة في صلصة شرمولة عطرية غنية.',
      },
    },
    modal: {
      preparedFresh: 'يُحضّر طازجاً عند الطلب · داخل المقهى',
      unavailable: 'غير متوفر حالياً',
      close: 'إغلاق',
      closeAria: 'إغلاق تفاصيل الطبق',
    },
    about: {
      philosophyLabel: 'فلسفتنا وضيافتنا',
      philosophyTitle: 'صباحات هادئة ومائدة تجمع الأحبة.',
      philosophyQuote:
        '«البرانش أكثر من مجرد وجبة؛ إنه وقت للهدوء، ولقاء الأصدقاء، والاستمتاع بقهوة دافئة وتذوّق أطباق شهية في سلا الجديدة.»',
      categoryLabel: 'الفئة',
      locationLabel: 'الموقع',
      scheduleLabel: 'ساعات العمل',
      dailyUntil: 'يومياً حتى',
      aboutLabel: 'عن Yours Brunch and Cafe',
      aboutIntro:
        'يرحّب بكم مقهى Yours Brunch and Cafe لقضاء صباحات هادئة وأوقات استرخاء ممتعة. سواء جئت لقهوتك اليومية أو لطبق مقيلة طازج أو لبرانش مع الأصدقاء، يوفّر لك التراس والجلسة الداخلية أجواءً مثالية.',
      pillars: [
        {
          index: '01',
          title: 'القهوة والمشروبات المميزة',
          description:
            'لاتيه ناعم، إسبريسو غني، ومشروبات محضّرة بعناية لبداية مثالية ليومك.',
        },
        {
          index: '02',
          title: 'برانش حلو ومالح',
          description:
            'أطباق مالحة طازجة، مقيلة مغربية تقليدية، وخيارات برانش شهية تُحضّر عند الطلب.',
        },
        {
          index: '03',
          title: 'أجواء دافئة ومرحّبة',
          description:
            'ديكور أنيق، طاقم لطيف ومهتم، وجلسات مريحة في الداخل وعلى التراس الخارجي.',
        },
        {
          index: '04',
          title: 'مكان لمشاركة اللحظات الجميلة',
          description:
            'الوجهة المثالية في سلا الجديدة للقاء الأصدقاء أو الاستمتاع بفطور هادئ أو جلسة مسائية.',
        },
      ],
      galleryLabel: 'معرض الصور',
    },
    reviews: {
      label: 'تقييمات جوجل',
      basedOnPrefix: 'استناداً إلى',
      basedOnSuffix: 'تقييماً منشوراً للزبائن في سلا الجديدة.',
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
      locationLabel: 'الموقع ورمز Plus Code',
      directMaps: 'رابط مباشر على خرائط جوجل: Yours Brunch and Cafe',
      hoursLabel: 'ساعات العمل',
      openDailyPrefix: 'مفتوح يومياً · وقت الإغلاق المعلن',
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
        'تابع عروضنا اليومية وأطباقنا الطازجة وآخر أخبار المقهى.',
      followInstagram: 'تابع @yoursbrunchcafe',
      rights: 'جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',
    },
  },
};
