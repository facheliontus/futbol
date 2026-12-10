// ==========================================================
// FUTBOL KARİYER, EKONOMİ, MAĞAZA VE LİDERLİK SİSTEMİ (career.js)
// ==========================================================

const CLUBS_DATABASE = {
  // ==========================================================
  // Gelişim Ligi KULÜPLERİ (Tier 1)
  // ==========================================================
  'anadolu': {
    id: 'anadolu',
    name: 'Anadolu Kaplanları FK',
    short: 'AKF',
    tier: 1,
    reputation: 60,
    colors: { primary: '#e67e22', secondary: '#2c3e50', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.2M',
    badge: 'AKF'
  },
  'marmara': {
    id: 'marmara',
    name: 'Marmara Fırtınası SK',
    short: 'MFR',
    tier: 1,
    reputation: 62,
    colors: { primary: '#2980b9', secondary: '#ffffff', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.5M',
    badge: 'MFR'
  },
  'ege': {
    id: 'ege',
    name: 'Ege Yıldızları',
    short: 'EYL',
    tier: 1,
    reputation: 64,
    colors: { primary: '#27ae60', secondary: '#2c3e50', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.8M',
    badge: 'EYL'
  },
  'kizilca': {
    id: 'kizilca',
    name: 'Kül Rüzgarı FK',
    short: 'KRF',
    tier: 1,
    reputation: 68,
    colors: { primary: '#607D8D', secondary: '#E7DED0', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€2.5M',
    badge: 'KRF'
  },
  'yosunvadi': {
    id: 'yosunvadi',
    name: 'Yosun Vadi SK',
    short: 'YVS',
    tier: 1,
    reputation: 67,
    colors: { primary: '#75A84A', secondary: '#23211A', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€2.2M',
    badge: 'YVS'
  },
  'derinkorfez': {
    id: 'derinkorfez',
    name: 'Derin Körfez FK',
    short: 'DKF',
    tier: 1,
    reputation: 68,
    colors: { primary: '#22577A', secondary: '#F3E9D2', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€2.8M',
    badge: 'DKF'
  },
  'kiyifeneri': {
    id: 'kiyifeneri',
    name: 'Kıyı Feneri SK',
    short: 'KFS',
    tier: 1,
    reputation: 65,
    colors: { primary: '#EFAE49', secondary: '#263B50', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.9M',
    badge: 'KFS'
  },
  'goktasi': {
    id: 'goktasi',
    name: 'Göktaşı FK',
    short: 'GTF',
    tier: 1,
    reputation: 63,
    colors: { primary: '#8D7BC8', secondary: '#242430', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.7M',
    badge: 'GTF'
  },
  'ovayolu': {
    id: 'ovayolu',
    name: 'Ova Yolu SK',
    short: 'OYS',
    tier: 1,
    reputation: 66,
    colors: { primary: '#9E9F4B', secondary: '#29333B', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€2.1M',
    badge: 'OYS'
  },
  'kayain': {
    id: 'kayain',
    name: 'Kaya Ormanı FK',
    short: 'KOF',
    tier: 1,
    reputation: 63,
    colors: { primary: '#397F68', secondary: '#E3C99A', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.6M',
    badge: 'KOF'
  },
  'yelkan': {
    id: 'yelkan',
    name: 'Yelken Taşı SK',
    short: 'YTS',
    tier: 1,
    reputation: 62,
    colors: { primary: '#5E6572', secondary: '#B9D6D2', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€1.5M',
    badge: 'YTS'
  },
  'ufukdagi': {
    id: 'ufukdagi',
    name: 'Ufuk Dağı FK',
    short: 'UDF',
    tier: 1,
    reputation: 64,
    colors: { primary: '#557D96', secondary: '#D4C18D', text: '#ffffff' },
    league: 'Gelişim Ligi',
    budget: '€2.3M',
    badge: 'UDF'
  },

  // ==========================================================
  // Kıyı Ligi KULÜPLERİ (Tier 2)
  // ==========================================================
  'koralatlas': {
    id: 'koralatlas',
    name: 'Koral Atlas SK',
    short: 'KAS',
    tier: 2,
    reputation: 84,
    colors: { primary: '#6A7C4A', secondary: '#D8C7A1', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€45M',
    badge: 'KAS'
  },
  'inciki': {
    id: 'inciki',
    name: 'İnci Kıyı FK',
    short: 'IKF',
    tier: 2,
    reputation: 84,
    colors: { primary: '#8D6A9F', secondary: '#D6B9A6', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€44M',
    badge: 'IKF'
  },
  'gecetas': {
    id: 'gecetas',
    name: 'Gecetaşı SK',
    short: 'GTS',
    tier: 2,
    reputation: 82,
    colors: { primary: '#435B66', secondary: '#C7AE75', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€35M',
    badge: 'GTS'
  },
  'kuzeysaz': {
    id: 'kuzeysaz',
    name: 'Kuzey Sazı FK',
    short: 'KSF',
    tier: 2,
    reputation: 80,
    colors: { primary: '#7CA0A5', secondary: '#332F48', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€28M',
    badge: 'KSF'
  },
  'rota7': {
    id: 'rota7',
    name: 'Rota Yedi SK',
    short: 'RYS',
    tier: 2,
    reputation: 77,
    colors: { primary: '#507A77', secondary: '#CCB181', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€20M',
    badge: 'RYS'
  },
  'ayisigi': {
    id: 'ayisigi',
    name: 'Ay Işığı FK',
    short: 'AIF',
    tier: 2,
    reputation: 76,
    colors: { primary: '#D7C96B', secondary: '#4E5883', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€18M',
    badge: 'AIF'
  },
  'inciliman': {
    id: 'inciliman',
    name: 'İnci Liman SK',
    short: 'ILS',
    tier: 2,
    reputation: 76,
    colors: { primary: '#C77F62', secondary: '#2F5964', text: '#111111' },
    league: 'Kıyı Ligi',
    budget: '€17M',
    badge: 'ILS'
  },
  'morcin': {
    id: 'morcin',
    name: 'Mor Çınar FK',
    short: 'MCF',
    tier: 2,
    reputation: 75,
    colors: { primary: '#8A6DB1', secondary: '#C9B6A2', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€16M',
    badge: 'MCF'
  },
  'gundusu': {
    id: 'gundusu',
    name: 'Gün Düşü SK',
    short: 'GDS',
    tier: 2,
    reputation: 74,
    colors: { primary: '#CF8B69', secondary: '#4B7975', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€14M',
    badge: 'GDS'
  },
  'tasyeli': {
    id: 'tasyeli',
    name: 'Taş Yeli FK',
    short: 'TYF',
    tier: 2,
    reputation: 73,
    colors: { primary: '#79808A', secondary: '#D2C9B4', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€12M',
    badge: 'TYF'
  },
  'suyolu': {
    id: 'suyolu',
    name: 'Su Yolu SK',
    short: 'SYS',
    tier: 2,
    reputation: 73,
    colors: { primary: '#4E85A2', secondary: '#C99D5B', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€13M',
    badge: 'SYS'
  },
  'bozkiray': {
    id: 'bozkiray',
    name: 'Bozkır Ayı FK',
    short: 'BAF',
    tier: 2,
    reputation: 73,
    colors: { primary: '#90A95C', secondary: '#514A3B', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€13M',
    badge: 'BAF'
  },
  'siscayi': {
    id: 'siscayi',
    name: 'Sis Çayı SK',
    short: 'SCS',
    tier: 2,
    reputation: 73,
    colors: { primary: '#799F87', secondary: '#D2CFA7', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€12M',
    badge: 'SCS'
  },
  'koztasi': {
    id: 'koztasi',
    name: 'Köz Taşı FK',
    short: 'KTF',
    tier: 2,
    reputation: 72,
    colors: { primary: '#C18A56', secondary: '#43546A', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€11M',
    badge: 'KTF'
  },
  'kumzambagi': {
    id: 'kumzambagi',
    name: 'Kum Zambağı SK',
    short: 'KZS',
    tier: 2,
    reputation: 72,
    colors: { primary: '#DDD0A6', secondary: '#4B7569', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€11M',
    badge: 'KZS'
  },
  'buzdagi': {
    id: 'buzdagi',
    name: 'Buz Dağı FK',
    short: 'BDF',
    tier: 2,
    reputation: 71,
    colors: { primary: '#718AB6', secondary: '#DBD8CE', text: '#111111' },
    league: 'Kıyı Ligi',
    budget: '€10M',
    badge: 'BDF'
  },
  'adasesi': {
    id: 'adasesi',
    name: 'Ada Sesi SK',
    short: 'ASS',
    tier: 2,
    reputation: 70,
    colors: { primary: '#50A1A2', secondary: '#E2C37B', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€9M',
    badge: 'ASS'
  },
  'zeytindali': {
    id: 'zeytindali',
    name: 'Zeytin Dalı FK',
    short: 'ZDF',
    tier: 2,
    reputation: 70,
    colors: { primary: '#75864A', secondary: '#BBAC91', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€9M',
    badge: 'ZDF'
  },
  'gumusirmak': {
    id: 'gumusirmak',
    name: 'Gümüş Irmak SK',
    short: 'GIS',
    tier: 2,
    reputation: 71,
    colors: { primary: '#7B95AA', secondary: '#D7CFBD', text: '#ffffff' },
    league: 'Kıyı Ligi',
    budget: '€10M',
    badge: 'GIS'
  },

  // ==========================================================
  // KITA LİGİ KULÜPLERİ (Tier 3)
  // ==========================================================
  'crownvale': {
    id: 'crownvale',
    name: 'Crownvale Athletic',
    short: 'CVA',
    tier: 3,
    reputation: 96,
    colors: { primary: '#45A79A', secondary: '#C5D67A', text: '#1e272e' },
    league: 'Kıta Ligi',
    budget: '€140M',
    badge: 'CVA'
  },
  'silverfjord': {
    id: 'silverfjord',
    name: 'Silverfjord FC',
    short: 'SFC',
    tier: 3,
    reputation: 95,
    colors: { primary: '#796C91', secondary: '#C09D77', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€160M',
    badge: 'SFC'
  },
  'nordhafen': {
    id: 'nordhafen',
    name: 'Nordhafen 04',
    short: 'N04',
    tier: 3,
    reputation: 94,
    colors: { primary: '#A17A4F', secondary: '#D3C6AA', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€120M',
    badge: 'N04'
  },
  'verdantia': {
    id: 'verdantia',
    name: 'Verdantia Sporting',
    short: 'VDS',
    tier: 3,
    reputation: 93,
    colors: { primary: '#357B68', secondary: '#B7C884', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€110M',
    badge: 'VDS'
  },
  'solmera': {
    id: 'solmera',
    name: 'Solmera United',
    short: 'SMU',
    tier: 3,
    reputation: 94,
    colors: { primary: '#A1A548', secondary: '#4A5960', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€115M',
    badge: 'SMU'
  },
  'stonebridge': {
    id: 'stonebridge',
    name: 'Stonebridge FC',
    short: 'STB',
    tier: 3,
    reputation: 93,
    colors: { primary: '#586A72', secondary: '#B7AA8A', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€115M',
    badge: 'STB'
  },
  'meridian': {
    id: 'meridian',
    name: 'Meridian SC',
    short: 'MDS',
    tier: 3,
    reputation: 92,
    colors: { primary: '#687F9B', secondary: '#D7BA83', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€130M',
    badge: 'MDS'
  },
  'vantagrove': {
    id: 'vantagrove',
    name: 'Vanta Grove FC',
    short: 'VGF',
    tier: 3,
    reputation: 91,
    colors: { primary: '#645F78', secondary: '#B9C1A2', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€90M',
    badge: 'VGF'
  },
  'marrowick': {
    id: 'marrowick',
    name: 'Marrowick AC',
    short: 'MAC',
    tier: 3,
    reputation: 90,
    colors: { primary: '#8A765A', secondary: '#A9BFAA', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€85M',
    badge: 'MAC'
  },
  'amberfall': {
    id: 'amberfall',
    name: 'Amberfall 05',
    short: 'AF5',
    tier: 3,
    reputation: 90,
    colors: { primary: '#667D4B', secondary: '#D5A958', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€85M',
    badge: 'AF5'
  },
  'cobaltbay': {
    id: 'cobaltbay',
    name: 'Cobalt Bay FC',
    short: 'CBF',
    tier: 3,
    reputation: 89,
    colors: { primary: '#8B6B63', secondary: '#C5B47A', text: '#ffffff' },
    league: 'Kıta Ligi',
    budget: '€80M',
    badge: 'CBF'
  }
};

// ==========================================================
// MAĞAZA KATALOĞU (STORE CATALOG - DETAYLI STAT BOOSTLU EKİPMANLAR)
// Kramponlar, Maç Topları, Kaleci Eldivenleri, Özel İmaj ve VIP Formalar
// ==========================================================
const STORE_CATALOG = {
  balls: [
    {
      id: 'ball_pro',
      name: 'Altın Panelli Maç Topu',
      price: 0,
      desc: 'Aerodinamik altın/cyan kıvrımlı panellere sahip resmi lig maç topu.',
      icon: '',
      badge: 'STANDART',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 0, dipKnuckle: 0 }
    },
    {
      id: 'ball_classic',
      name: 'Klasik Deri Nostalji Topu (1970)',
      price: 25000,
      desc: '1970 Mexico tarzı elle dikilmiş gerçek deri retro futbol topu. Kararlı sekme sağlar.',
      icon: '',
      badge: 'RETRO',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 5, dipKnuckle: 4 }
    },
    {
      id: 'ball_champions',
      name: 'Kıta Kupası Yıldızlı Şampiyonlar Topu',
      price: 135000,
      desc: 'Kıta Kupası için tasarlanmış dikişsiz yüzey. Falso kontrolüne katkı sağlar.',
      icon: '',
      badge: 'Kıta Kupası',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 12, dipKnuckle: 12, accuracy: 10 }
    },
    {
      id: 'ball_cyber',
      name: 'Cyberpunk Neon Matrix Topu',
      price: 280000,
      desc: 'Havada parıldayan neon pembe & camgöbeği ızgaralı hologramik maç topu.',
      icon: '',
      badge: 'CYBER',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 18, dipKnuckle: 20 }
    },
    {
      id: 'ball_lava',
      name: 'Alevli Volkanik Magma Topu',
      price: 850000,
      desc: 'Volkanik taş desenli top. Şut gücünü artırır.',
      icon: '',
      badge: 'başarıVİ',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 25, dipKnuckle: 25, power: 12 }
    },
    {
      id: 'ball_gold',
      name: '24 Ayar Altın Desenli Top',
      price: 2500000,
      desc: 'Altın renkli kaplama ve belirgin panel çizgileri.',
      icon: '',
      badge: 'LUXURY',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 32, dipKnuckle: 32, power: 20 }
    },
    {
      id: 'ball_galaxy',
      name: 'Kozmik Galaksi Sonsuzluk Topu',
      price: 6000000,
      desc: 'Yıldız tozu ve yerçekimi dalgası üreten uzay çağı prototip futbol topu.',
      icon: '',
      badge: 'KOZMİK',
      accentColor: '#57B8A5',
      stats: { ballSpeed: 42, dipKnuckle: 40, power: 28, accuracy: 25 }
    }
  ],
  boots: [
    {
      id: 'boot_copa',
      name: 'Klasik Deri Krampon',
      price: 0,
      desc: 'Geleneksel siyah dana derisi ve konforlu çivili krampon.',
      icon: '',
      badge: 'STANDART',
      accentColor: '#57B8A5',
      stats: { power: 0, curve: 0, accuracy: 0 }
    },
    {
      id: 'boot_predator',
      name: 'Kırmızı Vuruş Kramponu',
      price: 95000,
      desc: 'Kauçuk vuruş kanatları ile Sert vuruş gibi sert şutlar ve ani çatala dalışlar.',
      icon: '',
      badge: 'GÜÇ',
      accentColor: '#57B8A5',
      stats: { power: 18, curve: 12, accuracy: 12 }
    },
    {
      id: 'boot_mercurial',
      name: 'Hafif Falso Kramponu',
      price: 350000,
      desc: 'Dış ayak vuruşlarında maksimum kamçı etkisi sağlayan aerodinamik saya.',
      icon: '',
      badge: 'TRİVELA',
      accentColor: '#57B8A5',
      stats: { power: 15, curve: 28, trivela: 28 }
    },
    {
      id: 'boot_hypervenom',
      name: 'Yeşil Kontrol Kramponu',
      price: 680000,
      desc: 'Ceza sahası canavarı forvetler için ölümcül bitiricilik ve yön değiştirme.',
      icon: '',
      badge: 'BİTİRİCİ',
      accentColor: '#57B8A5',
      stats: { power: 24, curve: 18, accuracy: 22 }
    },
    {
      id: 'boot_magista',
      name: 'Kontrol Kramponu',
      price: 980000,
      desc: '90\'a kavisli plase bırakan oyun kuruculara özel 3D petek dokulu temas yüzeyi.',
      icon: '',
      badge: 'MAESTRO',
      accentColor: '#57B8A5',
      stats: { power: 20, curve: 34, accuracy: 28 }
    },
    {
      id: 'boot_phantom',
      name: 'Altın Çivili Krampon',
      price: 1250000,
      desc: 'Altın renkli çiviler ve desenli temas yüzeyi.',
      icon: '',
      badge: 'ELİT',
      accentColor: '#57B8A5',
      stats: { power: 28, curve: 24, accuracy: 30 }
    },
    {
      id: 'boot_superfly',
      name: 'Karbon Tabanlı Krampon',
      price: 2400000,
      desc: 'Havacılık sınıfı karbon fiber taban plakası ve dinamik bilek çorabı.',
      icon: '',
      badge: 'PRO+',
      accentColor: '#57B8A5',
      stats: { power: 34, curve: 32, trivela: 34 }
    },
    {
      id: 'boot_diamond',
      name: 'Diamond Elite Kristal Krampon',
      price: 4500000,
      desc: 'Hafif taban ve desenli saya.',
      icon: '',
      badge: 'MİTİK',
      accentColor: '#57B8A5',
      stats: { power: 42, curve: 38, trivela: 40, accuracy: 38 }
    }
  ],
  gloves: [
    {
      id: 'gloves_standard',
      name: 'Temel Antrenman Eldiveni',
      price: 0,
      desc: 'Yeni başlayan kaleciler için standart sünger avuçlu eldiven.',
      icon: '',
      badge: 'STANDART',
      accentColor: '#57B8A5',
      stats: { gkReflex: 0, gkReach: 0 }
    },
    {
      id: 'gloves_predator_pro',
      name: 'Yüksek Tutuşlu Kaleci Eldiveni',
      price: 85000,
      desc: 'Topun avuçtan kaymasını engelleyen yüksek tutuşlu Alman temas lateksi.',
      icon: '',
      badge: 'GÜÇLÜ',
      accentColor: '#57B8A5',
      stats: { gkReflex: 16, gkReach: 14 }
    },
    {
      id: 'gloves_vapor_grip',
      name: 'Yağışa Uygun Kaleci Eldiveni',
      price: 320000,
      desc: 'Yağmurda ve karda maksimum kavrama sağlayan kavisli parmak kesimi.',
      icon: '',
      badge: 'KAVRAMA',
      accentColor: '#57B8A5',
      stats: { gkReflex: 24, gkReach: 20 }
    },
    {
      id: 'gloves_reusch_attrakt',
      name: 'Esnek Bilekli Kaleci Eldiveni',
      price: 750000,
      desc: 'Sert şutları parmak uçlarıyla 90\'dan kornere çelen esnek kemikli teknoloji.',
      icon: '',
      badge: 'BARAJ',
      accentColor: '#57B8A5',
      stats: { gkReflex: 30, gkReach: 26, gkParry: 24 }
    },
    {
      id: 'gloves_titan_gold',
      name: 'Titan Pro 24K Altın Dikişli',
      price: 1500000,
      desc: 'Özel titanyum parmak zırhı ve 24K altın dikişli devasa kanat açıklığı.',
      icon: '',
      badge: 'DEVLEŞEN',
      accentColor: '#57B8A5',
      stats: { gkReflex: 38, gkReach: 34, gkParry: 32 }
    },
    {
      id: 'gloves_cyber_reflex',
      name: 'Cyber 2050 Biyonik Refleks Zırhı',
      price: 3800000,
      desc: 'Yapay zeka güdümlü mikro servo motorlu ve nano-yapışkanlı gelecek çağı eldiveni.',
      icon: '',
      badge: 'BİYONİK',
      accentColor: '#57B8A5',
      stats: { gkReflex: 50, gkReach: 44, gkParry: 46 }
    }
  ],
  hairs: [
    {
      id: 'hair_fade',
      name: 'Klasik Fade & Atletik Bandana',
      price: 0,
      desc: 'Modern sporcu saç kesimi ve teri tutan beyaz kafa bandı.',
      icon: '',
      badge: 'STANDART',
      accentColor: '#57B8A5',
      stats: { charisma: 0 }
    },
    {
      id: 'hair_buzz',
      name: 'Modern Asker Traşı (Buzz Cut)',
      price: 15000,
      desc: 'Net, sert ve tavizsiz kısa saç stili.',
      icon: '',
      badge: 'POPÜLER',
      accentColor: '#57B8A5',
      stats: { charisma: 5 }
    },
    {
      id: 'hair_samurai',
      name: 'Samuray Topuz & Ninja Bandı',
      price: 75000,
      desc: 'Tepede toplanmış saç ve sade bir saç bandı.',
      icon: '',
      badge: 'ÖZEL',
      accentColor: '#57B8A5',
      stats: { charisma: 14 }
    },
    {
      id: 'hair_platinum',
      name: 'Platin Sarı Saç',
      price: 220000,
      desc: 'Sahada anında fark edilen platin sarısı parlak yıldız stili.',
      icon: '',
      badge: 'YILDIZ',
      accentColor: '#57B8A5',
      stats: { charisma: 22 }
    },
    {
      id: 'hair_dreads',
      name: 'Rasta Örgülü Sporcu Saçı',
      price: 450000,
      desc: 'Saç bandı ve örgülü saç modeli.',
      icon: '',
      badge: 'SAMBA',
      accentColor: '#57B8A5',
      stats: { charisma: 28 }
    },
    {
      id: 'hair_afro',
      name: 'Kıvırcık Hacimli başarı Afro',
      price: 650000,
      desc: '1980lerin ve Brezilya sambacılarının ikonik afro saç stili.',
      icon: '',
      badge: 'KLASİK',
      accentColor: '#57B8A5',
      stats: { charisma: 32 }
    },
    {
      id: 'hair_goldcrown',
      name: 'Altın Taçlı Kral Saç Modeli',
      price: 2000000,
      desc: 'Kraliyet altın tacı ve altın parıltılı şampiyon saç tasarımı.',
      icon: '',
      badge: 'KRAL',
      accentColor: '#57B8A5',
      stats: { charisma: 50, wageBonus: 20 }
    }
  ],
  kits: [
    {
      id: 'kit_club',
      name: 'Kulüp Resmi Maç Forması',
      price: 0,
      desc: 'Mevcut kulübünün orijinal renkleri ve arması.',
      icon: '',
      badge: 'RESMÎ',
      accentColor: '#57B8A5',
      stats: { wageBonus: 0, charisma: 0 }
    },
    {
      id: 'kit_blackgold',
      name: 'Gece Siyahı & Altın V-Yaka Özel Kit',
      price: 300000,
      desc: 'Mat siyah kumaş üzerine 24K altın yaldızlı sponsor ve numara detayları.',
      icon: '',
      badge: 'VIP',
      accentColor: '#57B8A5',
      stats: { wageBonus: 18, charisma: 22 }
    },
    {
      id: 'kit_retro',
      name: '1990s Retro Nostalji Çubuklu Kit',
      price: 950000,
      desc: 'Futbolun altın çağının dikey nostaljik çizgileri ve vintage yaka.',
      icon: '',
      badge: 'RETRO',
      accentColor: '#57B8A5',
      stats: { wageBonus: 28, charisma: 30 }
    },
    {
      id: 'kit_cyber',
      name: 'Cyberpunk Hologram 2050 Kiti',
      price: 3000000,
      desc: 'Işık saçan dinamik devre hatlarına sahip geleceğin zırh forması.',
      icon: '',
      badge: 'GELECEK',
      accentColor: '#57B8A5',
      stats: { wageBonus: 45, charisma: 45 }
    },
    {
      id: 'kit_champions_gold',
      name: 'Kıta Kupası Altın Forması',
      price: 5500000,
      desc: 'Altın renkli ayrıntılara sahip özel forma.',
      icon: '',
      badge: 'ŞAMPİYON',
      accentColor: '#57B8A5',
      stats: { wageBonus: 65, charisma: 60 }
    }
  ]
};



// ==========================================================
// ANTİ-HİLE VE VERİ BÜTÜNLÜĞÜ MOTORU (ANTI-CHEAT ENGINE)
// İncele (DevTools / Console / LocalStorage) Manipülasyon Koruması
// ==========================================================
function stripInterfaceEmoji(value) {
  return String(value || '').replace(/(?:\p{Extended_Pictographic}|\p{Regional_Indicator}|\uFE0F|\u200D|\u20E3)/gu, '').trim();
}

class AntiCheatEngine {
  static SECRET_SALT = 'profootball3d-local-v2';
  static LEGACY_SALTS = [
    String.fromCharCode(102, 99, 95, 112, 114, 111, 95, 50, 48, 50, 54, 95, 113, 117, 97, 114, 101, 115, 109, 97, 95, 116, 114, 105, 118, 101, 108, 97, 95, 35, 57, 57, 50),
    String.fromCharCode(102, 99, 95, 112, 114, 111, 95, 50, 48, 50, 54, 95, 100, 305, 351, 32, 97, 121, 97, 107, 95, 116, 114, 105, 118, 101, 108, 97, 95, 35, 57, 57, 50)
  ];

  // HMAC tarzı tuzlanmış kriptografik imza üretimi
  static computeSignature(player, matchIdx, season, salt = this.SECRET_SALT) {
    if (!player) return '';
    const mVal = Number(player._rawMoney !== undefined ? player._rawMoney : player.money) || 0;
    const raw = `${player.id || ''}_${player.name || ''}_${player.overall || 75}_${mVal}_${player.wage || 15000}_${matchIdx || 0}_${season || 1}_${player.totalCareerGoals || 0}_${player.totalCareerSaves || 0}_${salt}`;
    let hash = 0x811c9dc5;
    for (let i = 0; i < raw.length; i++) {
      hash ^= raw.charCodeAt(i);
      hash = Math.imul ? Math.imul(hash, 0x01000193) : ((hash * 0x01000193) & 0xffffffff);
    }
    return (hash >>> 0).toString(16);
  }

  // Matematiksel olarak kazanılabilecek azami meşru bakiye tavanı
  static getMaxLegitimateMoney(player, matchIdx, season) {
    const totalMatches = Math.max(0, ((season || 1) - 1) * 6 + (matchIdx || 0));
    const maxStarting = 660000;
    const maxMatchEarnings = 600000; // En üst lig haftalık maaş + gol primi + MOTM
    const maxGoals = (player && player.totalCareerGoals) || 0;
    const maxSaves = (player && player.totalCareerSaves) || 0;
    return maxStarting + (totalMatches * maxMatchEarnings) + (maxGoals * 20000) + (maxSaves * 10000) + 500000;
  }

  // Hileli değerleri tespit et ve meşru sınıra geri çek
  static sanitizeAndVerify(player, matchIdx, season, savedSig) {
    if (!player) return false;
    let tampered = false;
    const maxAllowed = this.getMaxLegitimateMoney(player, matchIdx, season);
    let currentMoney = Number(player._rawMoney !== undefined ? player._rawMoney : player.money) || 0;

    // 1. Sayısal kontrol
    if (isNaN(currentMoney) || !isFinite(currentMoney) || currentMoney < 0) {
      currentMoney = 50000;
      tampered = true;
    }

    // 2. Matematiksel tavan aşımı kontrolü (Arkadaşın inceleden 999999999 yapması durumunda anında yakalar!)
    if (currentMoney > maxAllowed || currentMoney > 150000000) {
      console.warn(`[ANTI-CHEAT GÜVENLİK] Hileli bakiye (€${currentMoney.toLocaleString()}) tespit edildi! Meşru tavan (€${maxAllowed.toLocaleString()}) değerine sıfırlandı.`);
      currentMoney = maxAllowed;
      tampered = true;
    }

    // 3. İmza kontrolü (LocalStorage manipülasyonu)
    if (savedSig) {
      const expectedSig = this.computeSignature(player, matchIdx, season);
      const legacyMatch = this.LEGACY_SALTS.some(salt => savedSig === this.computeSignature(player, matchIdx, season, salt));
      if (savedSig !== expectedSig && !legacyMatch) {
        console.warn(`[ANTI-CHEAT GÜVENLİK] Veri imzası uyuşmazlığı tespit edildi! Kayıt dosyası dışarıdan değiştirilmiş.`);
        tampered = true;
        currentMoney = Math.min(currentMoney, maxAllowed);
      }
    }

    // 4. Yetenek OVR kontrolü
    if (player.overall > 99 || player.overall < 60) {
      player.overall = 75;
      tampered = true;
    }

    if (player._rawMoney !== undefined) {
      player._rawMoney = currentMoney;
    } else {
      player.money = currentMoney;
    }

    return tampered;
  }
}

class CareerManager {
  constructor() {
    this.player = null;
    this.season = 1;
    this.currentMatchIndex = 0;
    this.matchesPerSeason = 6;
    this.currentMatch = null;
    this._inLegitTransaction = false;
    this.firebaseDbUrl = 'https://futbol-62e5b-default-rtdb.firebaseio.com';
    this.cachedCloudPlayers = [];
    this.seasonStats = {
      matches: 0,
      goals: 0,
      assists: 0,
      saves: 0,
      cleanSheets: 0,
      totalRating: 0
    };
    this.history = [];
    this._lastCloudSyncAt = 0;
    this.loadProfile();
    this.initFirebaseLiveStream();
  }

  isValidPlayerEntry(p) {
    const isValid = Boolean(
      p &&
      typeof p === 'object' &&
      typeof p.id === 'string' &&
      p.id.trim().length > 0 &&
      typeof p.name === 'string' &&
      p.name.trim().length > 0 &&
      p.isRealPlayer !== false &&
      !String(p.id).startsWith('bot_')
    );
    if (isValid && p.club) p.club = migrateLegacyClubName(p.club);
    if (isValid) {
      const checkedName = window.cleanPlayerName ? window.cleanPlayerName(p.name) : { name: String(p.name), blocked: false };
      if (checkedName.blocked) return false;
      p.name = stripInterfaceEmoji(checkedName.name) || 'Oyuncu';
    }
    return isValid;
  }

  // Canlı Firebase Akışı (Erişim varsa anlık günceller, yoksa hatasız kapanır)
  initFirebaseLiveStream() {
    if (typeof window === 'undefined' || !window.EventSource) return;
    try {
      const streamUrl = `${this.firebaseDbUrl}/leaderboard.json`;
      const sse = new EventSource(streamUrl);
      sse.addEventListener('put', (e) => {
        try {
          const parsed = JSON.parse(e.data);
          if (parsed && parsed.data && typeof parsed.data === 'object' && !parsed.data.error) {
            const list = Object.values(parsed.data).filter(p => this.isValidPlayerEntry(p));
            if (list.length > 0) {
              this.cachedCloudPlayers = list;
              if (window.uiManager && window.uiManager.leaderboardModal && !window.uiManager.leaderboardModal.classList.contains('hidden')) {
                window.uiManager.renderLeaderboard(window.uiManager.currentLeaderboardFilter || 'money');
              }
            }
          }
        } catch (err) {}
      });
      sse.onerror = () => {
        try { sse.close(); } catch (_) {}
      };
    } catch (err) {}
  }

  hasSavedProfile() {
    return localStorage.getItem('fc_career_player') !== null;
  }

  createProfile(name, position, jerseyNumber, startingClubId = 'anadolu', preferredFoot = 'R') {
    const club = CLUBS_DATABASE[startingClubId] || CLUBS_DATABASE['anadolu'];
    const startingWage = (club.tier === 1) ? 15000 : (club.tier === 2 ? 65000 : 220000);
    const startingMoney = startingWage * 3; // Başlangıç birikimi

    this.player = {
      id: 'p_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36),
      name: stripInterfaceEmoji(name) || 'Yıldız Oyuncu',
      position: position, // 'ST' (Forvet), 'GK' (Kaleci), 'CAM' (Orta Saha)
      preferredFoot: preferredFoot || 'R', // 'R' (Sağ Ayak), 'L' (Sol Ayak)
      jerseyNumber: parseInt(jerseyNumber) || 10,
      clubId: club.id,
      overall: position === 'GK' ? 74 : 76,
      marketValue: 1500000,
      money: startingMoney,
      wage: startingWage,
      totalCareerGoals: 0,
      totalCareerSaves: 0,
      purchasedItems: ['ball_pro', 'boot_copa', 'hair_fade', 'kit_club', 'gloves_standard'],
      equippedBall: 'ball_pro',
      equippedBoot: 'boot_copa',
      equippedHair: 'hair_fade',
      equippedKit: 'kit_club',
      equippedGloves: 'gloves_standard',
      trophies: []
    };
    this.season = 1;
    this.currentMatchIndex = 0;
    this.resetSeasonStats();
    this._attachSecurityWatchdog();
    this.saveProfile();
    this.syncWithGlobalCloud(true);
  }

  setPreferredFoot(foot) {
    if (!this.player) return;
    this.player.preferredFoot = (foot === 'L' ? 'L' : 'R');
    this.saveProfile();
  }

  // Konsol ve incele üzerinden money manipülasyonunu engelleyen bekçi
  _attachSecurityWatchdog() {
    if (!this.player) return;
    const self = this;
    const rawVal = Number(this.player._rawMoney !== undefined ? this.player._rawMoney : this.player.money) || 0;
    this.player._rawMoney = rawVal;

    try {
      delete this.player.money;
    } catch (e) {}

    Object.defineProperty(this.player, 'money', {
      get() {
        return self.player._rawMoney;
      },
      set(val) {
        if (!self._inLegitTransaction) {
          console.error('[SECURITY ANTI-CHEAT] "İncele" veya F12 konsol üzerinden hileli para değiştirme engellendi!');
          if (window.uiManager && typeof window.uiManager.showSecurityToast === 'function') {
            window.uiManager.showSecurityToast(' HİLE ENGELİ: "İncele" veya konsol ile sınırsız para hilesi yapılamaz!');
          }
          return;
        }
        if (typeof val !== 'number' || isNaN(val) || !isFinite(val) || val < 0) return;
        const maxLegit = AntiCheatEngine.getMaxLegitimateMoney(self.player, self.currentMatchIndex, self.season);
        self.player._rawMoney = Math.min(Math.round(val), maxLegit);
      },
      enumerable: true,
      configurable: false
    });
  }

  // Meşru oyun içi kazanç/harcama işlemlerini onaylayan sarmalayıcı
  _executeTransaction(action) {
    this._inLegitTransaction = true;
    try {
      action();
    } finally {
      this._inLegitTransaction = false;
    }
  }

  loadProfile() {
    try {
      const data = localStorage.getItem('fc_career_player');
      if (data) {
        this.player = JSON.parse(data);
        if (!this.player.id) {
          this.player.id = 'p_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now().toString(36);
        }
        if (!this.player.preferredFoot) this.player.preferredFoot = 'R';
        if (this.player.money === undefined) this.player.money = 50000;
        if (!this.player.purchasedItems) this.player.purchasedItems = ['ball_pro', 'boot_copa', 'hair_fade', 'kit_club', 'gloves_standard'];
        if (!this.player.purchasedItems.includes('gloves_standard')) this.player.purchasedItems.push('gloves_standard');
        if (!this.player.equippedBall) this.player.equippedBall = 'ball_pro';
        if (!this.player.equippedBoot) this.player.equippedBoot = 'boot_copa';
        if (!this.player.equippedHair) this.player.equippedHair = 'hair_fade';
        if (!this.player.equippedKit) this.player.equippedKit = 'kit_club';
        if (!this.player.equippedGloves) this.player.equippedGloves = 'gloves_standard';

        this.season = parseInt(localStorage.getItem('fc_career_season')) || 1;
        this.currentMatchIndex = parseInt(localStorage.getItem('fc_career_match_idx')) || 0;
        const stats = localStorage.getItem('fc_career_season_stats');
        if (stats) this.seasonStats = JSON.parse(stats);

        // Anti-Cheat & İncele Manipülasyon Doğrulaması
        const savedSig = localStorage.getItem('fc_career_sig');
        const wasTampered = AntiCheatEngine.sanitizeAndVerify(this.player, this.currentMatchIndex, this.season, savedSig);
        if (wasTampered) {
          console.warn('[SECURITY] Hileli profil tespit edildi ve düzeltildi!');
          this.saveProfile();
          setTimeout(() => {
            if (window.uiManager && typeof window.uiManager.showSecurityToast === 'function') {
              window.uiManager.showSecurityToast(' Hileli bakiye meşru seviyeye çekildi ve kayıt dosyası korumaya alındı!');
            }
          }, 1200);
        }

        let profileMigrated = Boolean(savedSig && savedSig !== AntiCheatEngine.computeSignature(this.player, this.currentMatchIndex, this.season));
        const previousName = this.player.name;
        this.player.name = stripInterfaceEmoji(previousName) || 'Oyuncu';
        profileMigrated = profileMigrated || this.player.name !== previousName;
        const previousClubId = this.player.clubId;
        this.player.clubId = migrateLegacyClubId(previousClubId);
        profileMigrated = profileMigrated || this.player.clubId !== previousClubId;
        if (Array.isArray(this.player.trophies)) {
          const previousTrophies = this.player.trophies;
          this.player.trophies = previousTrophies.map(migrateLegacyTrophyId);
          profileMigrated = profileMigrated || this.player.trophies.some((trophy, index) => trophy !== previousTrophies[index]);
        }
        if (profileMigrated) this.saveProfile();

        // Yalnızca gerçek oyuncu önbelleğini koru, eski bot kayıtlarını temizle
        try {
          const cachedRaw = localStorage.getItem('fc_cached_cloud_players');
          if (cachedRaw) {
            const parsedCache = JSON.parse(cachedRaw);
            this.cachedCloudPlayers = (Array.isArray(parsedCache) ? parsedCache : []).filter(p => this.isValidPlayerEntry(p));
            localStorage.setItem('fc_cached_cloud_players', JSON.stringify(this.cachedCloudPlayers));
          } else {
            this.cachedCloudPlayers = [];
          }
        } catch (e) {
          this.cachedCloudPlayers = [];
        }

        this._attachSecurityWatchdog();
        this.syncWithGlobalCloud();
      }
    } catch (e) {
      console.warn("Kayıt yüklenemedi:", e);
    }
  }

  saveProfile() {
    if (!this.player) return;
    AntiCheatEngine.sanitizeAndVerify(this.player, this.currentMatchIndex, this.season);

    // Güvenlik imzası oluştur ve kaydet
    const sig = AntiCheatEngine.computeSignature(this.player, this.currentMatchIndex, this.season);
    localStorage.setItem('fc_career_sig', sig);

    localStorage.setItem('fc_career_player', JSON.stringify({
      ...this.player,
      money: this.player._rawMoney !== undefined ? this.player._rawMoney : this.player.money
    }));
    localStorage.setItem('fc_career_season', this.season.toString());
    localStorage.setItem('fc_career_match_idx', this.currentMatchIndex.toString());
    localStorage.setItem('fc_career_season_stats', JSON.stringify(this.seasonStats));
  }

  resetSeasonStats() {
    this.seasonStats = {
      matches: 0,
      goals: 0,
      assists: 0,
      saves: 0,
      cleanSheets: 0,
      totalRating: 0
    };
  }

  getCurrentClub() {
    if (!this.player) return CLUBS_DATABASE['anadolu'];
    return CLUBS_DATABASE[this.player.clubId] || CLUBS_DATABASE['anadolu'];
  }

  // ==========================================================
  // GERÇEKÇİ LİG EŞLEŞTİRMESİ & SENARYO OLUŞTURMA
  // ==========================================================
  generateNextMatch() {
    const club = this.getCurrentClub();
    const matchNum = this.currentMatchIndex + 1;

    // YALNIZCA OYUNCUNUN BULUNDUĞU LİGİN TAKIMLARINI SEÇ:
    const leagueRivals = Object.values(CLUBS_DATABASE).filter(c => c.tier === club.tier && c.id !== club.id);
    let chosenRival;
    if (leagueRivals.length > 0) {
      const rivalIdx = (this.season * 5 + matchNum) % leagueRivals.length;
      chosenRival = leagueRivals[rivalIdx];
    } else {
      chosenRival = { name: 'Rakip FK', badge: '', colors: { primary: '#34495e' } };
    }

    // Rakibin bu maçta atacağı gol hedefi (Biz de gol yiyelim mantığı: 0, 1 veya 2 gol)
    const targetAwayGoals = (club.tier === 1) ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 3);

    let scenarios = [];
    if (this.player.position === 'GK') {
      // Kaleci Senaryoları
      const pool = [
        { type: 'penalty', title: '90. Dakika Penaltı Kurtarışı!', distance: 11, spotX: 0, wall: 0, desc: 'Rakip forvet topun başında! [A/D] ile yere atla veya [A/D + Space] ile 90\'a uç!' },
        { type: 'freekick', title: '21 Metre Sol Çapraz Frikik', distance: 21, spotX: -5.0, wall: 4, desc: 'Sol çaprazdan baraj üstü tehlikeli falso! Köşeyi kapat ve devleş!' },
        { type: 'freekick', title: '24 Metre Sağ Çapraz (falsolu vuruş Kavis)', distance: 24, spotX: 6.2, wall: 4, desc: 'Sağdan kalenin 90\'ına sert kavis geliyor! [D + Space] ile uç!' },
        { type: 'freekick', title: '28 Metre uzun mesafe vuruşu Vuruşu!', distance: 28, spotX: -8.5, wall: 5, desc: 'Çok sert mermi gibi geliyor! Zamanlamanı iyi ayarla ve çel!' },
        { type: 'freekick', title: '18 Metre Ceza Yayı Karşıdan Frikik', distance: 18, spotX: 0, wall: 4, desc: 'Çok yakın mesafe! Barajın üstünden düşen topu üst direkte tokatla!' },
        { type: 'penalty', title: 'Kupa Maçı Penaltı Düellosu', distance: 11, spotX: 0, wall: 0, desc: 'Baskı altında soğukkanlı kal! Doğru köşeye uzan!' },
        { type: 'freekick', title: '19 Metre Dar Açı Frikik', distance: 19, spotX: 7.8, wall: 3, desc: 'Dar açıdan doğrudan kaleye sert vuruş geliyor! Direk dibini koru!' },
        { type: 'freekick', title: '30 Metre Knuckleball / Bomba Şut', distance: 30, spotX: 2.0, wall: 5, desc: 'Havada yön değiştiren mermi! Reflekslerini konuştur!' }
      ];
      scenarios = pool.sort(() => 0.5 - Math.random()).slice(0, 4);
    } else {
      // Forvet ve Orta Saha Senaryoları
      const pool = [
        { type: 'penalty', title: 'Hakem Penaltı Noktasını Gösterdi!', distance: 11, spotX: 0, wall: 0, desc: 'Soğukkanlı kal, kaleciyi ters köşeye yatır veya 90\'a as!' },
        { type: 'freekick', title: '17 Metre Ceza Sahası Çizgisi Frikik', distance: 17, spotX: -3.5, wall: 3, desc: 'Ceza yayı önü çok yakın mesafe! Barajın üstünden köşeye bırak!' },
        { type: 'freekick', title: '20 Metre Ceza Yayı Karşıdan Vuruş', distance: 20, spotX: 0, wall: 4, desc: 'Tam karşıdan net bir frikik fırsatı! Barajı aşırtıp köşeye tak!' },
        { type: 'freekick', title: '22 Metre Sol Çapraz Serbest Vuruş', distance: 22, spotX: -5.5, wall: 4, desc: 'Sol çaprazdan sağ köşeye nefis bir plase veya sert falso gönder!' },
        { type: 'freekick', title: '24 Metre Sağ Çapraz (Trivela & Kavis)', distance: 24, spotX: 6.2, wall: 4, desc: 'Sağ çaprazdan dış ayak trivelayla [G] veya falsolu kaleciyi çaresiz bırak!' },
        { type: 'freekick', title: '28 Metre uzun mesafe vuruşu Vuruşu!', distance: 28, spotX: -8.5, wall: 5, desc: 'Sol açık açıdan barajın dışından ters kavisle 90\'a Vuruş yolla!' },
        { type: 'freekick', title: '30 Metre Uzak Mesafe Bomba Şut', distance: 30, spotX: 2.0, wall: 5, desc: 'Çok uzak mesafe! Maksimum güçle tavana veya direk dibine sert şut çıkar!' },
        { type: 'freekick', title: '19 Metre Dar Açı Frikik', distance: 19, spotX: 7.8, wall: 3, desc: 'Sağ dar açıdan ön direğe sert veya uzak direğin 90\'ına aşırtma vur!' },
        { type: 'freekick', title: '90+3 Son Dakika Galibiyet Frikiki', distance: 26, spotX: -4.0, wall: 4, desc: 'Tüm stat nefesini tuttu! Barajın üstünden köşeye falsola ve maçı bitir!' },
        { type: 'penalty', title: 'Kupa Finali Seri Penaltı', distance: 11, spotX: 0, wall: 0, desc: 'Tarihi an! Çatala mermiyi gönder ve kupayı getir!' }
      ];
      scenarios = pool.sort(() => 0.5 - Math.random()).slice(0, 4);
    }

    this.currentMatch = {
      matchNumber: matchNum,
      homeTeam: club.name,
      awayTeam: chosenRival.name,
      awayClub: chosenRival,
      scenarios: scenarios,
      currentScenarioIdx: 0,
      goalsThisMatch: 0,
      assistsThisMatch: 0,
      savesThisMatch: 0,
      matchScoreHome: 0,
      matchScoreAway: 0,
      targetAwayGoals: targetAwayGoals,
      awayGoalsConceded: 0
    };

    return this.currentMatch;
  }

  recordScenarioSuccess(type) {
    if (!this.currentMatch) return;
    if (type === 'goal') {
      this.currentMatch.goalsThisMatch++;
      this.currentMatch.matchScoreHome++;
      this.seasonStats.goals++;
      if (this.player) this.player.totalCareerGoals++;
    } else if (type === 'save') {
      this.currentMatch.savesThisMatch++;
      this.seasonStats.saves++;
      if (this.player) this.player.totalCareerSaves++;
    } else if (type === 'assist') {
      this.currentMatch.assistsThisMatch++;
      this.seasonStats.assists++;
    }
  }

  // RAKİP KONTRA ATAKLA GOL ATMA SİMÜLASYONU ("Biz de gol yiyelim")
  triggerOpponentGoalCheck() {
    if (!this.currentMatch) return null;
    if (this.currentMatch.awayGoalsConceded < this.currentMatch.targetAwayGoals) {
      this.currentMatch.matchScoreAway++;
      this.currentMatch.awayGoalsConceded++;
      return {
        conceded: true,
        rival: this.currentMatch.awayTeam,
        homeScore: this.currentMatch.matchScoreHome,
        awayScore: this.currentMatch.matchScoreAway
      };
    }
    return null;
  }

  // ==========================================================
  // TURNUVA MAÇI SENARYOLARI OLUŞTUR
  // ==========================================================
  generateTournamentMatch(homeName, awayName, stageTitle) {
    let scenarios = [];
    if (this.player && this.player.position === 'GK') {
      const pool = [
        { type: 'penalty', title: `${stageTitle} - Kritik Penaltı!`, distance: 11, spotX: 0, wall: 0, desc: 'Turnuva kader anı! [A/D] ile yere atla veya [A/D + Space] ile 90\'a uzan!' },
        { type: 'freekick', title: `${stageTitle} - Baraj Üstü Frikik`, distance: 22, spotX: -4.5, wall: 4, desc: 'Kritik dakikalar! Barajın üstünden süzülen topu 90\'dan çıkar!' },
        { type: 'freekick', title: `${stageTitle} - 26 Metre Sert Şut`, distance: 26, spotX: 5.5, wall: 4, desc: 'Rakip yıldız sağdan köşeye sert vuruyor! Zamanlamayı ayarla ve tokatla!' },
        { type: 'penalty', title: `${stageTitle} - Seri Penaltı Kurtarışı!`, distance: 11, spotX: 0, wall: 0, desc: 'Büyük kupaya giden yolda son penaltı! Devleş ve kurtar!' }
      ];
      scenarios = pool;
    } else {
      const pool = [
        { type: 'freekick', title: `${stageTitle} - 20 Metre Ceza Yayı Karşıdan`, distance: 20, spotX: 0, wall: 4, desc: 'Harika bir frikik fırsatı! Barajı aşırtıp 90\'a as!' },
        { type: 'freekick', title: `${stageTitle} - 24 Metre Sol Çapraz`, distance: 24, spotX: -6.0, wall: 4, desc: 'Sol çaprazdan ters köşeye öldürücü kavis gönder!' },
        { type: 'freekick', title: `${stageTitle} - 28 Metre Sert vuruş Şut`, distance: 28, spotX: 3.5, wall: 5, desc: 'Uzak mesafe! Mermi hızında bir vuruşla kaleciyi çaresiz bırak!' },
        { type: 'penalty', title: `${stageTitle} - Tarihi Penaltı Vuruşu!`, distance: 11, spotX: 0, wall: 0, desc: 'Kupanın kaderi bu vuruşa bağlı! Çatala mermiyi gönder!' }
      ];
      scenarios = pool;
    }

    const targetAwayGoals = Math.floor(Math.random() * 2);

    this.currentMatch = {
      isTournament: true,
      stageTitle: stageTitle,
      matchNumber: stageTitle,
      homeTeam: homeName,
      awayTeam: awayName,
      scenarios: scenarios,
      currentScenarioIdx: 0,
      goalsThisMatch: 0,
      assistsThisMatch: 0,
      savesThisMatch: 0,
      matchScoreHome: 0,
      matchScoreAway: 0,
      targetAwayGoals: targetAwayGoals,
      awayGoalsConceded: 0
    };

    return this.currentMatch;
  }

  // ==========================================================
  // MAÇ SONU: MAAŞ, PRİMLER VE KAZANÇ HESAPLAMA
  // ==========================================================
  finishMatch(isTournament = false) {
    if (!this.currentMatch) return null;
    this.seasonStats.matches++;

    // Rakibin kalan hedef gollerini ekle
    while (this.currentMatch.awayGoalsConceded < this.currentMatch.targetAwayGoals) {
      this.currentMatch.matchScoreAway++;
      this.currentMatch.awayGoalsConceded++;
    }

    const homeScore = this.currentMatch.matchScoreHome;
    const awayScore = this.currentMatch.matchScoreAway;
    const isWin = homeScore > awayScore;
    const isDraw = homeScore === awayScore;

    // Maç puanı hesapla (5.0 - 10.0 arası)
    let matchRating = 6.0;
    if (this.player.position === 'GK') {
      matchRating += (this.currentMatch.savesThisMatch * 1.3);
      if (awayScore === 0) matchRating += 1.2;
    } else {
      matchRating += (this.currentMatch.goalsThisMatch * 1.2) + (this.currentMatch.assistsThisMatch * 0.7);
      if (isWin) matchRating += 0.6;
    }
    matchRating = Math.min(10.0, Math.max(5.0, Number(matchRating.toFixed(1))));
    this.seasonStats.totalRating += matchRating;

    // OVR Gelişimi
    if (matchRating >= 8.2) {
      this.player.overall = Math.min(99, this.player.overall + 1);
      this.player.marketValue += Math.round(this.player.marketValue * 0.12);
    }

    // ========================================================
    // MAAŞ & PRİM KAZANÇLARI (HAFTALIK MAAŞ SİSTEMİ)
    // ========================================================
    // Her maç performans primi alınır; tam haftalık maaş ise 2 maçta bir (haftalık periyotta) yatar!
    const isPayday = isTournament ? false : ((this.currentMatchIndex % 2 === 1) || (this.currentMatchIndex + 1 >= this.matchesPerSeason));
    const weeklyWage = this.player.wage || 25000;
    const baseWage = isPayday ? weeklyWage : 0;

    // Kuşanılan formadan gelen maaş prim çarpanı
    const bonusStats = this.getPlayerBonusStats();
    const wageMultiplier = 1 + ((bonusStats.wageBonus || 0) / 100);

    const goalBonus = this.currentMatch.goalsThisMatch * (isTournament ? 25000 : 15000);
    const saveBonus = this.currentMatch.savesThisMatch * (isTournament ? 20000 : 12000);
    const winBonus = isWin ? (isTournament ? 75000 : 35000) : (isDraw ? 15000 : 0);
    const cleanSheetBonus = (awayScore === 0) ? (isTournament ? 50000 : 30000) : 0;
    const motmBonus = (matchRating >= 8.5) ? (isTournament ? 40000 : 25000) : 0;

    const baseEarned = baseWage + goalBonus + saveBonus + winBonus + cleanSheetBonus + motmBonus;
    const totalEarnedThisMatch = Math.round(baseEarned * wageMultiplier);
    this._executeTransaction(() => {
      this.player.money += totalEarnedThisMatch;
    });

    const summary = {
      isTournament: isTournament,
      matchNum: this.currentMatch.matchNumber,
      homeTeam: this.currentMatch.homeTeam,
      awayTeam: this.currentMatch.awayTeam,
      homeScore: homeScore,
      awayScore: awayScore,
      goals: this.currentMatch.goalsThisMatch,
      saves: this.currentMatch.savesThisMatch,
      rating: matchRating,
      motm: matchRating >= 8.5,
      isWin: isWin,
      isDraw: isDraw,
      earnings: {
        baseWage,
        weeklyWage,
        isPayday,
        goalBonus,
        saveBonus,
        winBonus,
        cleanSheetBonus,
        motmBonus,
        totalEarned: totalEarnedThisMatch,
        currentWallet: this.player.money
      }
    };

    if (!isTournament) {
      this.currentMatchIndex++;
    }
    this.saveProfile();
    this.syncWithGlobalCloud();

    const isSeasonEnd = !isTournament && (this.currentMatchIndex >= this.matchesPerSeason);
    return { summary, isSeasonEnd };
  }

  // ==========================================================
  // OYUNCUNUN TÜM KUŞANDIĞI EKİPMANLARIN BONUS STATLARINI HESAPLA
  // ==========================================================
  getPlayerBonusStats() {
    const stats = {
      shotPower: 0,
      curve: 0,
      trivela: 0,
      accuracy: 0,
      ballSpeed: 0,
      dipKnuckle: 0,
      gkReflex: 0,
      gkReach: 0,
      gkParry: 0,
      wageBonus: 0,
      charisma: 0
    };
    if (!this.player) return stats;

    const equipped = [
      { cat: 'balls', id: this.player.equippedBall },
      { cat: 'boots', id: this.player.equippedBoot },
      { cat: 'gloves', id: this.player.equippedGloves },
      { cat: 'hairs', id: this.player.equippedHair },
      { cat: 'kits', id: this.player.equippedKit }
    ];

    equipped.forEach(itemInfo => {
      if (!itemInfo.id) return;
      const list = STORE_CATALOG[itemInfo.cat] || [];
      const item = list.find(it => it.id === itemInfo.id);
      if (item && item.stats) {
        for (const [k, v] of Object.entries(item.stats)) {
          if (stats[k] !== undefined) {
            stats[k] += v;
          } else {
            stats[k] = v;
          }
        }
      }
    });

    return stats;
  }

  // ==========================================================
  // MAĞAZA VE EKİPMAN İŞLEMLERİ (SHOP SYSTEM)
  // ==========================================================
  getStoreCatalog() {
    return STORE_CATALOG;
  }

  buyItem(category, itemId) {
    if (!this.player) return { success: false, msg: 'Oyuncu bulunamadı.' };
    const items = STORE_CATALOG[category] || [];
    const item = items.find(it => it.id === itemId);
    if (!item) return { success: false, msg: 'Ürün bulunamadı.' };

    if (this.player.purchasedItems.includes(itemId)) {
      this.equipItem(category, itemId);
      return { success: true, msg: `${item.name} kuşanıldı!`, equipped: true };
    }

    if (this.player.money < item.price) {
      const diff = item.price - this.player.money;
      return {
        success: false,
        msg: `Yetersiz bakiye! Bu ürünü almak için €${diff.toLocaleString('tr-TR')} daha maaş biriktirmelisin.`
      };
    }

    // Satın Al (Anti-cheat korumalı işlem)
    this._executeTransaction(() => {
      this.player.money -= item.price;
    });
    this.player.purchasedItems.push(itemId);
    this.equipItem(category, itemId);
    this.saveProfile();
    this.syncWithGlobalCloud();

    return {
      success: true,
      msg: `Tebrikler! ${item.name} satın alındı ve kuşanıldı!`,
      equipped: true,
      newWallet: this.player.money
    };
  }

  equipItem(category, itemId) {
    if (!this.player) return false;
    if (!this.player.purchasedItems.includes(itemId)) return false;

    if (category === 'balls') this.player.equippedBall = itemId;
    else if (category === 'boots') this.player.equippedBoot = itemId;
    else if (category === 'hairs') this.player.equippedHair = itemId;
    else if (category === 'kits') this.player.equippedKit = itemId;
    else if (category === 'gloves') this.player.equippedGloves = itemId;

    this.saveProfile();
    return true;
  }

  // ==========================================================
  // GERÇEK BULUT LİDERLİK TABLOSU SENKRONİZASYONU (GLOBAL CLOUD SYNC)
  // Sitedeki gerçek oyuncuları birleştirir, botları geriye atar!
  // ==========================================================
  async syncWithGlobalCloud(force = false) {
    if (!this.player) return;
    const now = Date.now();
    if (!force && this._lastCloudSyncAt && (now - this._lastCloudSyncAt) < 10000) {
      return;
    }
    this._lastCloudSyncAt = now;
    try {
      const payload = {
        id: this.player.id,
        name: this.player.name,
        club: this.getCurrentClub().name,
        ovr: this.player.overall,
        money: this.player.money,
        matches: (this.season - 1) * this.matchesPerSeason + this.currentMatchIndex,
        goals: this.player.totalCareerGoals || 0,
        saves: this.player.totalCareerSaves || 0,
        position: this.player.position,
        country: '',
        lastSeen: Date.now(),
        isRealPlayer: true
      };

      if (typeof navigator !== 'undefined' && !navigator.onLine) return;

      const res = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ player: payload })
      }).catch(() => null);

      if (res && res.ok) {
        const json = await res.json().catch(() => null);
        if (json && json.success && Array.isArray(json.players)) {
          this.lastLeaderboardConnection = true;
          const validPlayers = json.players.filter(p => this.isValidPlayerEntry(p));
          this.cachedCloudPlayers = validPlayers;
          try { localStorage.setItem('fc_cached_cloud_players', JSON.stringify(validPlayers)); } catch (e) {}
        }
      }
    } catch (err) {
      console.warn('Bulut senkronizasyonu hatası:', err);
    }
  }

  async fetchGlobalLeaderboard(filter = 'money') {
    this.lastLeaderboardConnection = false;
    // 1. Son 10 sn içinde eşitlenmediyse güncel profilimizi buluta yaz
    await this.syncWithGlobalCloud(false);

    let cloudPlayers = [];
    try {
      // 0. Firebase Realtime Database üzerinden oku
      if (this.firebaseDbUrl) {
        try {
          const fbRes = await fetch(`${this.firebaseDbUrl}/leaderboard.json?t=${Date.now()}`).catch(() => null);
          if (fbRes && fbRes.ok) {
            this.lastLeaderboardConnection = true;
            const fbObj = await fbRes.json();
            if (fbObj && typeof fbObj === 'object' && !fbObj.error) {
              cloudPlayers = Object.values(fbObj).filter(p => this.isValidPlayerEntry(p));
            }
          }
        } catch (e) {}
      }

      // 1. Vercel API üzerinden oku (Firebase boşsa veya yoksa)
      if (cloudPlayers.length === 0) {
        let res = await fetch(`/api/leaderboard?t=${Date.now()}`).catch(() => null);
        if (res && res.ok) {
          const json = await res.json();
          if (json.success && Array.isArray(json.players)) {
            this.lastLeaderboardConnection = json.source !== 'memory' || json.success;
            cloudPlayers = json.players.filter(p => this.isValidPlayerEntry(p));
          }
        }
      }


    } catch (e) {
      console.warn("Bulut liderlik okuma hatası:", e);
    }

    if (cloudPlayers.length > 0) {
      this.cachedCloudPlayers = cloudPlayers;
      try {
        localStorage.setItem('fc_cached_cloud_players', JSON.stringify(cloudPlayers));
      } catch (e) {}
    } else {
      const localCached = localStorage.getItem('fc_cached_cloud_players');
      if (localCached) {
        try {
          const parsed = JSON.parse(localCached);
          this.cachedCloudPlayers = (Array.isArray(parsed) ? parsed : []).filter(p => this.isValidPlayerEntry(p));
        } catch (e) {}
      }
    }

    return this.getLeaderboard(filter);
  }

  // ==========================================================
  // LİDERLİK TABLOSU (LEADERBOARD: YALNIZCA GERÇEK OYUNCULAR)
  // Sıfır Bot! Oyunu 2 kişi oynadıysa tam 2 kişi görünür!
  // ==========================================================
  getLeaderboard(filter = 'money') {
    let userEntry = null;
    if (this.player) {
      const club = this.getCurrentClub();
      userEntry = {
        id: this.player.id,
        name: `${this.player.name} (SEN)`,
        club: club ? club.name : 'Kıyı Ligi',
        ovr: this.player.overall || 75,
        money: this.player.money || 0,
        country: '',
        isUser: true,
        isRealPlayer: true
      };
    } else {
      userEntry = {
        id: 'guest_user',
        name: 'Yıldız Adayı (SEN)',
        club: 'Kıyı Ligi',
        ovr: 75,
        money: 50000,
        country: '',
        isUser: true,
        isRealPlayer: true
      };
    }

    // 2. Buluttan veya WebRTC'den gelen diğer GERÇEK oyuncular (Asla bot yok!)
    const currentId = this.player ? this.player.id : 'guest_user';
    const otherRealPlayers = (this.cachedCloudPlayers || [])
      .filter(p => this.isValidPlayerEntry(p) && p.id !== currentId)
      .map(p => ({
        ...p,
        isUser: false,
        isRealPlayer: true
      }));

    // 3. Birleştir: YALNIZCA GERÇEK OYUNCULAR!
    let combinedList = [userEntry, ...otherRealPlayers];

    // Sıralama
    if (filter === 'money') {
      // En Çok Para (En zengin futbolcular)
      combinedList.sort((a, b) => b.money - a.money);
    } else if (filter === 'ovr') {
      // En Yüksek Overall
      combinedList.sort((a, b) => b.ovr - a.ovr || b.money - a.money);
    } else {
      // HEPSİ: Hem Overall hem Para birleşik puanı (Composite Score)
      combinedList.sort((a, b) => {
        const scoreA = (a.ovr * 1500000) + a.money;
        const scoreB = (b.ovr * 1500000) + b.money;
        return scoreB - scoreA;
      });
    }

    return combinedList.map((entry, index) => ({
      rank: index + 1,
      ...entry
    }));
  }

  // WebRTC P2P üzerinden gelen gerçek arkadaş verisini liderliğe ekle
  addOrUpdateOnlinePeer(peerProfile) {
    if (!peerProfile || !peerProfile.name) return;
    if (this.player && (peerProfile.id === this.player.id || peerProfile.name === this.player.name)) return;

    if (!this.cachedCloudPlayers) this.cachedCloudPlayers = [];
    const cleanPeer = {
      id: peerProfile.id || 'peer_' + Date.now(),
      name: peerProfile.name,
      club: peerProfile.club || 'Sarı Kanarya SK',
      ovr: Math.max(60, Math.min(99, parseInt(peerProfile.ovr) || 75)),
      money: Math.max(0, parseInt(peerProfile.money) || 50000),
      country: '',
      isRealPlayer: true,
      lastSeen: Date.now()
    };

    const idx = this.cachedCloudPlayers.findIndex(p => p.id === cleanPeer.id || p.name === cleanPeer.name);
    if (idx >= 0) {
      this.cachedCloudPlayers[idx] = cleanPeer;
    } else {
      this.cachedCloudPlayers.push(cleanPeer);
    }

    try {
      localStorage.setItem('fc_cached_cloud_players', JSON.stringify(this.cachedCloudPlayers));
    } catch (e) {}

    this.syncWithGlobalCloud();
  }

  // ==========================================================
  // SEZON BİTTİĞİNDE TRANSFER TEKLİFLERİ ÜRET (LİGLERE GÖRE)
  // ==========================================================
  getClubWeeklyWage(club) {
    if (!club || !this.player) return 0;
    const overall = Math.max(60, Math.min(99, Number(this.player.overall) || 60));
    const tierMultiplier = club.tier === 3 ? 2.5 : (club.tier === 2 ? 1.2 : 0.4);
    const ovrMultiplier = Math.pow(overall / 60, 3);
    return Math.round(club.reputation * 1000 * tierMultiplier * ovrMultiplier);
  }

  generateTransferOffers() {
    const avgRating = this.seasonStats.matches > 0 
      ? (this.seasonStats.totalRating / this.seasonStats.matches).toFixed(1)
      : 7.2;

    const currentClub = this.getCurrentClub();
    const offers = [];

    // 1. Mevcut Kulüpten Sözleşme Yenileme Teklifi
    const renewalRaise = avgRating >= 7.5 ? 1.45 : 1.15;
    const renewalWage = Math.max(
      Math.round(this.player.wage * renewalRaise),
      Math.round(this.getClubWeeklyWage(currentClub) * (avgRating >= 7.5 ? 1.15 : 1))
    );
    offers.push({
      club: currentClub,
      type: 'renewal',
      headline: `${currentClub.name} Sözleşme Uzatmak İstiyor!`,
      weeklyWage: renewalWage,
      status: `Mevcut Kulübün (${currentClub.league})`,
      promise: 'Takım Kaptanı & 10 Numara Liderlik',
      desc: 'Kulüp performansından son derece memnun. Maaşına sağlam zam yaparak seni takımda tutmak istiyor.'
    });

    // 2. Dış Kulüplerden Transfer Teklifleri
    const availableClubs = Object.values(CLUBS_DATABASE).filter(c => c.id !== currentClub.id);

    // Başarılı oyuncular üst lig kulüplerinden transfer teklifi alabilir.
    // Kıyı Ligi oyuncuları başarılı olduğunda Kıta Ligi kulüplerinden teklif alabilir.
    let targetClubs = [];
    if (currentClub.tier === 1) {
      if (avgRating >= 7.2) {
        // Kıyı Ligi teklifleri
        targetClubs = availableClubs.filter(c => c.tier === 2);
      } else {
        // Gelişim Ligi diğer iddialı takımlar
        targetClubs = availableClubs.filter(c => c.tier === 1);
      }
    } else if (currentClub.tier === 2) {
      if (avgRating >= 8.2 && this.player.overall >= 80) {
        // Kıta Ligi kulüpleri
        targetClubs = availableClubs.filter(c => c.tier === 3);
      } else {
        // Diğer Kıyı Ligi büyükleri
        targetClubs = availableClubs.filter(c => c.tier === 2);
      }
    } else {
      // Avrupa Devi
      targetClubs = availableClubs.filter(c => c.tier === 3);
    }

    // Karıştır ve 4 farklı takımdan teklif çıkar
    const shuffled = targetClubs.sort(() => 0.5 - Math.random()).slice(0, 4);

    shuffled.forEach(club => {
      const performanceRaise = 1.3 + Math.random() * 0.5;
      const offeredWage = Math.max(
        Math.round(this.player.wage * performanceRaise),
        this.getClubWeeklyWage(club)
      );

      offers.push({
        club: club,
        type: 'transfer',
        headline: `${club.name} Transfer teklifi gönderdi!`,
        weeklyWage: offeredWage,
        status: `${club.league}`,
        promise: this.player.position === 'GK' ? 'Kaleci rotasyonunda yer alma hedefi' : 'İlk 11 için rekabet',
        desc: `${club.name} teknik heyeti ve yönetimi seni kadrosuna katmak için her türlü fedakarlığa hazır!`
      });
    });

    return {
      avgRating,
      stats: { ...this.seasonStats },
      offers
    };
  }

  // ==========================================================
  // İSTEDİĞİ KULÜPLE ANLAŞMA & TRANSFER TALEBİ SİSTEMİ
  // ==========================================================
  getAllClubsForTransfer() {
    if (!this.player) return [];
    const currentClub = this.getCurrentClub();
    const ovr = this.player.overall;

    return Object.values(CLUBS_DATABASE).map(club => {
      let minOvrNeeded = 60;
      if (club.tier === 1) {
        minOvrNeeded = club.reputation >= 66 ? 68 : 64;
      } else if (club.tier === 2) {
        minOvrNeeded = club.reputation >= 80 ? 79 : (club.reputation >= 75 ? 74 : 71);
      } else {
        // Kıta Ligi kulüpleri
        minOvrNeeded = club.reputation >= 94 ? 88 : 84;
      }

      const offeredWage = this.getClubWeeklyWage(club);

      const isCurrent = (club.id === currentClub.id);
      const isEligible = (ovr >= minOvrNeeded);
      const ovrDiff = minOvrNeeded - ovr;

      return {
        ...club,
        minOvrNeeded,
        offeredWage,
        isCurrent,
        isEligible,
        ovrDiff
      };
    });
  }

  requestTransferToClub(targetClubId) {
    if (!this.player) return { success: false, msg: 'Oyuncu profili bulunamadı.' };
    const club = CLUBS_DATABASE[targetClubId];
    if (!club) return { success: false, msg: 'Kulüp bulunamadı.' };
    if (club.id === this.player.clubId) {
      return { success: false, msg: 'Zaten bu kulüpte forma giyiyorsun!' };
    }

    const clubsList = this.getAllClubsForTransfer();
    const clubInfo = clubsList.find(c => c.id === targetClubId);

    if (!clubInfo || !clubInfo.isEligible) {
      const neededOvr = clubInfo ? clubInfo.minOvrNeeded : 75;
      const diff = clubInfo ? clubInfo.ovrDiff : 5;
      return {
        success: false,
        neededOvr: neededOvr,
        msg: `${club.badge} ${club.name} Menajeri: "Yeteneğin dikkat çekici ancak kulübümüzün seviyesi için en az ${neededOvr} OVR olmalısın! (${diff} OVR daha gelişmelisin)"`
      };
    }

    // Transfer kabul edildi!
    this.acceptTransfer(club.id, clubInfo.offeredWage);
    return {
      success: true,
      club: club,
      wage: clubInfo.offeredWage,
      msg: ` ANLAŞMA SAĞLANDI! ${club.badge} ${club.name} ile haftalık €${clubInfo.offeredWage.toLocaleString('tr-TR')} bedelle resmi sözleşme imzaladın!`
    };
  }

  acceptTransfer(clubId, newWage) {
    if (!this.player) return;
    const oldClub = this.getCurrentClub();
    this.player.clubId = clubId;
    if (newWage) this.player.wage = newWage;

    this.history.push({
      season: this.season,
      club: oldClub.name,
      stats: { ...this.seasonStats }
    });

    this.season++;
    this.currentMatchIndex = 0;
    this.resetSeasonStats();
    this.saveProfile();
  }

  // ==========================================================
  // KUPA VE TURNUVA SİSTEMİ (DATA-DRIVEN TOURNAMENT ENGINE)
  // ==========================================================
  initTournament(tournId = 'world_series') {
    const config = TOURNAMENTS_CONFIG[tournId] || TOURNAMENTS_CONFIG['world_series'];
    const currentClub = this.getCurrentClub();

    // Takımları oluştur
    const teams = config.teams.map(t => {
      if (t.id === 'my_club') {
        return {
          ...t,
          name: currentClub.name,
          flag: currentClub.badge,
          ovr: this.player ? this.player.overall : 78
        };
      }
      return { ...t };
    });

    const standings = teams.map(t => ({
      ...t,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      gf: 0,
      ga: 0,
      gd: 0,
      pts: 0
    }));

    this.activeTournament = {
      id: config.id,
      name: config.name,
      badge: config.badge,
      type: config.type,
      groupName: config.groupName,
      stages: config.stages,
      currentStageIdx: 0,
      teams: teams,
      standings: standings,
      prizeMoney: config.prizeMoney,
      trophyId: config.trophyId,
      trophyName: config.trophyName,
      status: 'in_progress', // 'in_progress', 'won', 'eliminated'
      knockoutTree: [
        { stage: 'Çeyrek Final', userMatch: { home: teams[0].name, away: 'Hollanda ', played: false, winner: null } },
        { stage: 'Yarı Final', userMatch: { home: teams[0].name, away: 'Fransa ', played: false, winner: null } },
        { stage: 'FİNAL', userMatch: { home: teams[0].name, away: 'Brezilya ', played: false, winner: null } }
      ]
    };

    this.saveTournament();
    return this.activeTournament;
  }

  saveTournament() {
    if (this.activeTournament) {
      try {
        localStorage.setItem('fc_active_tournament', JSON.stringify(this.activeTournament));
      } catch (e) {}
    }
  }

  loadTournament() {
    let migrated = false;
    try {
      const data = localStorage.getItem('fc_active_tournament');
      if (data) {
        this.activeTournament = JSON.parse(data);
        if (this.activeTournament && typeof this.activeTournament === 'object') {
          const tournament = this.activeTournament;
          const originalTournament = JSON.stringify(tournament);
          const tournamentId = migrateLegacyTournamentId(tournament.id);
          const config = TOURNAMENTS_CONFIG[tournamentId];
          if (config) {
            migrated = tournament.id !== config.id || tournament.name !== config.name;
            tournament.id = config.id;
            tournament.name = config.name;
            tournament.badge = config.badge;
            tournament.trophyId = config.trophyId;
            tournament.trophyName = config.trophyName;
          }
          if (Array.isArray(tournament.teams)) {
            tournament.teams = tournament.teams.map(team => this.migrateTournamentTeam(team));
          }
          if (Array.isArray(tournament.standings)) {
            tournament.standings = tournament.standings.map(team => this.migrateTournamentTeam(team));
          }
          if (Array.isArray(tournament.knockoutTree)) {
            tournament.knockoutTree.forEach(round => {
              const match = round && round.userMatch;
              if (!match) return;
              ['home', 'away', 'winner'].forEach(key => {
                if (typeof match[key] === 'string') {
                  const nextName = migrateLegacyClubName(match[key]);
                  if (nextName !== match[key]) {
                    match[key] = nextName;
                    migrated = true;
                  }
                }
              });
            });
          }
          if (tournament.trophyId) tournament.trophyId = migrateLegacyTrophyId(tournament.trophyId);
          migrated = migrated || JSON.stringify(tournament) !== originalTournament;
        }
      }
    } catch (e) {}
    if (!this.activeTournament) {
      this.initTournament('world_series');
    } else if (migrated) {
      this.saveTournament();
    }
    return this.activeTournament;
  }

  migrateTournamentTeam(team) {
    if (!team || typeof team !== 'object' || team.id === 'my_club') return team;
    const clubId = migrateLegacyClubId(team.id);
    const club = CLUBS_DATABASE[clubId];
    if (!club) {
      const name = migrateLegacyClubName(team.name);
      if (name !== team.name) return { ...team, name };
      return team;
    }
    return { ...team, id: club.id, name: club.name, flag: club.badge };
  }

  getTournamentData() {
    if (!this.activeTournament) {
      this.loadTournament();
    }
    // Sıralama: En yüksek Puan, ardından Averaj
    this.activeTournament.standings.sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
    return this.activeTournament;
  }

  recordTournamentMatchResult(myScore, oppScore) {
    if (!this.activeTournament) this.initTournament('world_series');
    const tourn = this.activeTournament;
    const stageIdx = tourn.currentStageIdx;
    const isWin = myScore > oppScore;
    const isDraw = myScore === oppScore;

    if (stageIdx < 3) {
      // Grup Aşaması Maçı
      const userTeam = tourn.standings.find(t => t.isUserTeam) || tourn.standings[0];
      const otherTeams = tourn.standings.filter(t => !t.isUserTeam);
      const currentOpp = otherTeams[stageIdx] || otherTeams[0];

      // Kullanıcı skorunu işle
      userTeam.played++;
      userTeam.gf += myScore;
      userTeam.ga += oppScore;
      userTeam.gd = userTeam.gf - userTeam.ga;
      if (isWin) { userTeam.won++; userTeam.pts += 3; }
      else if (isDraw) { userTeam.drawn++; userTeam.pts += 1; }
      else { userTeam.lost++; }

      // Rakip skoru işle
      currentOpp.played++;
      currentOpp.gf += oppScore;
      currentOpp.ga += myScore;
      currentOpp.gd = currentOpp.gf - currentOpp.ga;
      if (isWin) { currentOpp.lost++; }
      else if (isDraw) { currentOpp.drawn++; currentOpp.pts += 1; }
      else { currentOpp.won++; currentOpp.pts += 3; }

      // Gruptaki diğer maçın simülasyonu
      const remaining = otherTeams.filter(t => t.id !== currentOpp.id);
      if (remaining.length >= 2) {
        const s1 = Math.floor(Math.random() * 3);
        const s2 = Math.floor(Math.random() * 3);
        remaining[0].played++; remaining[0].gf += s1; remaining[0].ga += s2; remaining[0].gd = remaining[0].gf - remaining[0].ga;
        remaining[1].played++; remaining[1].gf += s2; remaining[1].ga += s1; remaining[1].gd = remaining[1].gf - remaining[1].ga;
        if (s1 > s2) remaining[0].pts += 3;
        else if (s1 === s2) { remaining[0].pts += 1; remaining[1].pts += 1; }
        else remaining[1].pts += 3;
      }

      tourn.currentStageIdx++;
      if (tourn.currentStageIdx === 3) {
        // Grup bitti! İlk 2'ye girdi mi kontrol et
        tourn.standings.sort((a, b) => b.pts - a.pts || b.gd - a.gd);
        const rank = tourn.standings.findIndex(t => t.isUserTeam);
        if (rank > 1) {
          tourn.status = 'eliminated';
          this.saveTournament();
          return { status: 'eliminated', msg: 'Gruptan çıkamadın! Turnuvaya veda ettin.' };
        }
      }
      this.saveTournament();
      return { status: 'advanced_group', currentStage: tourn.stages[tourn.currentStageIdx] };
    } else {
      // Eleme Turları (Knockout: Çeyrek / Yarı / Final)
      const knockoutIdx = stageIdx - 3;
      if (!isWin) {
        tourn.status = 'eliminated';
        this.saveTournament();
        return { status: 'eliminated', msg: 'Eleme turunda mağlup olarak elendin!' };
      }

      if (tourn.knockoutTree[knockoutIdx]) {
        tourn.knockoutTree[knockoutIdx].userMatch.played = true;
        tourn.knockoutTree[knockoutIdx].userMatch.winner = tourn.knockoutTree[knockoutIdx].userMatch.home;
      }

      tourn.currentStageIdx++;
      if (tourn.currentStageIdx >= tourn.stages.length) {
        // ŞAMPİYON OLUNDU! KUPA KALDIRILDI!
        tourn.status = 'won';
        if (this.player) {
          if (!this.player.trophies) this.player.trophies = [];
          if (!this.player.trophies.includes(tourn.trophyId)) {
            this.player.trophies.push(tourn.trophyId);
          }
          this._executeTransaction(() => {
            this.player.money += tourn.prizeMoney;
          });
        }
        if (window.gameSound) window.gameSound.playTrophyFanfare();
        this.saveProfile();
        this.saveTournament();
        this.syncWithGlobalCloud();
        return {
          status: 'champion',
          trophyName: tourn.trophyName,
          prize: tourn.prizeMoney,
          msg: ` ŞAMPİYON! ${tourn.trophyName} KUPASINI MÜZENE GÖTÜRDÜN VE €${tourn.prizeMoney.toLocaleString('tr-TR')} KAZANDIN!`
        };
      }

      this.saveTournament();
      return { status: 'advanced_knockout', currentStage: tourn.stages[tourn.currentStageIdx] };
    }
  }
}

// ==========================================================
// KUPA VE TURNUVA MİMARİSİ (TOURNAMENTS CONFIG DATABASE)
// ==========================================================
const TOURNAMENTS_CONFIG = {
  world_series: {
    id: 'world_series',
    name: 'Dünya Turnuvası',
    badge: 'DT',
    type: 'international',
    groupName: 'Grup J',
    teams: [
      { id: 'turkey', name: 'Türkiye', flag: '', ovr: 82, isUserTeam: true },
      { id: 'brazil', name: 'Brezilya', flag: '', ovr: 88 },
      { id: 'morocco', name: 'Fas', flag: '', ovr: 81 },
      { id: 'japan', name: 'Japonya', flag: '', ovr: 79 }
    ],
    stages: ['Grup Maçı 1', 'Grup Maçı 2', 'Grup Maçı 3', 'Çeyrek Final', 'Yarı Final', 'FİNAL'],
    prizeMoney: 25000000,
    trophyId: 'trophy_world_series',
    trophyName: 'Dünya Turnuvası Kupası'
  },
  continental_circuit: {
    id: 'continental_circuit',
    name: 'Kıta Kupası',
    badge: 'KK',
    type: 'club',
    groupName: 'Grup H',
    teams: [
      { id: 'my_club', name: 'Kulübün', flag: '', ovr: 80, isUserTeam: true },
      { id: 'crownvale', name: CLUBS_DATABASE.crownvale.name, flag: CLUBS_DATABASE.crownvale.badge, ovr: 96 },
      { id: 'silverfjord', name: CLUBS_DATABASE.silverfjord.name, flag: CLUBS_DATABASE.silverfjord.badge, ovr: 95 },
      { id: 'marrowick', name: CLUBS_DATABASE.marrowick.name, flag: CLUBS_DATABASE.marrowick.badge, ovr: 90 }
    ],
    stages: ['Grup Maçı 1', 'Grup Maçı 2', 'Grup Maçı 3', 'Yarı Final', 'Final'],
    prizeMoney: 18000000,
    trophyId: 'trophy_continental',
    trophyName: 'Kıta Kupası'
  }
};

const LEGACY_GAME_DATA = Object.freeze({
  '57ye0h': {"id": "kizilca", "name": "Kül Rüzgarı FK"},
  'yu48e7': {"id": "kizilca", "name": "Kül Rüzgarı FK"},
  '4q3g8d': {"id": "kizilca", "name": "Kül Rüzgarı FK"},
  'mfkgdt': {"id": "yosunvadi", "name": "Yosun Vadi SK"},
  'udza9b': {"id": "yosunvadi", "name": "Yosun Vadi SK"},
  '1u13s8z': {"id": "derinkorfez", "name": "Derin Körfez FK"},
  'cu2s0b': {"id": "derinkorfez", "name": "Derin Körfez FK"},
  '18bdlr1': {"id": "kiyifeneri", "name": "Kıyı Feneri SK"},
  '12aytvq': {"id": "kiyifeneri", "name": "Kıyı Feneri SK"},
  '8xo5j9': {"id": "kiyifeneri", "name": "Kıyı Feneri SK"},
  '1e9cpua': {"id": "goktasi", "name": "Göktaşı FK"},
  '18u1yu1': {"id": "goktasi", "name": "Göktaşı FK"},
  'wfd4g': {"id": "goktasi", "name": "Göktaşı FK"},
  '28fipc': {"id": "ovayolu", "name": "Ova Yolu SK"},
  'u58v5k': {"id": "ovayolu", "name": "Ova Yolu SK"},
  'jt3p1z': {"id": "kayain", "name": "Kaya Ormanı FK"},
  '1qgn329': {"id": "kayain", "name": "Kaya Ormanı FK"},
  'ee16rf': {"id": "yelkan", "name": "Yelken Taşı SK"},
  'qggqee': {"id": "yelkan", "name": "Yelken Taşı SK"},
  'jbx7qu': {"id": "yelkan", "name": "Yelken Taşı SK"},
  '1y3cqvn': {"id": "ufukdagi", "name": "Ufuk Dağı FK"},
  'e5vrg7': {"id": "ufukdagi", "name": "Ufuk Dağı FK"},
  'ail10j': {"id": "ufukdagi", "name": "Ufuk Dağı FK"},
  '1bgu4fn': {"id": "koralatlas", "name": "Koral Atlas SK"},
  '1p2s8n9': {"id": "koralatlas", "name": "Koral Atlas SK"},
  '1w6rsq4': {"id": "inciki", "name": "İnci Kıyı FK"},
  '5jbp7z': {"id": "inciki", "name": "İnci Kıyı FK"},
  '19in20': {"id": "inciki", "name": "İnci Kıyı FK"},
  'ae394b': {"id": "gecetas", "name": "Gecetaşı SK"},
  '1us34ra': {"id": "gecetas", "name": "Gecetaşı SK"},
  '1n7z9iz': {"id": "gecetas", "name": "Gecetaşı SK"},
  '1imzqp1': {"id": "kuzeysaz", "name": "Kuzey Sazı FK"},
  'intoqf': {"id": "kuzeysaz", "name": "Kuzey Sazı FK"},
  '1piwbi8': {"id": "rota7", "name": "Rota Yedi SK"},
  '1p0d14x': {"id": "rota7", "name": "Rota Yedi SK"},
  '1jav9bs': {"id": "rota7", "name": "Rota Yedi SK"},
  'uedv7k': {"id": "ayisigi", "name": "Ay Işığı FK"},
  '179vorx': {"id": "ayisigi", "name": "Ay Işığı FK"},
  'itzcqn': {"id": "inciliman", "name": "İnci Liman SK"},
  'hw7gv3': {"id": "inciliman", "name": "İnci Liman SK"},
  'yz83pu': {"id": "inciliman", "name": "İnci Liman SK"},
  '1hv04gk': {"id": "morcin", "name": "Mor Çınar FK"},
  '9luo3p': {"id": "morcin", "name": "Mor Çınar FK"},
  '1ryhx69': {"id": "morcin", "name": "Mor Çınar FK"},
  'r6pzbf': {"id": "gundusu", "name": "Gün Düşü SK"},
  '19u9jby': {"id": "gundusu", "name": "Gün Düşü SK"},
  'm5wbyb': {"id": "tasyeli", "name": "Taş Yeli FK"},
  '16n012v': {"id": "tasyeli", "name": "Taş Yeli FK"},
  '1nroh6b': {"id": "suyolu", "name": "Su Yolu SK"},
  'iqsow9': {"id": "suyolu", "name": "Su Yolu SK"},
  '7jnq07': {"id": "suyolu", "name": "Su Yolu SK"},
  '17nwl6b': {"id": "bozkiray", "name": "Bozkır Ayı FK"},
  '1bx30k3': {"id": "bozkiray", "name": "Bozkır Ayı FK"},
  '1pqvw7n': {"id": "siscayi", "name": "Sis Çayı SK"},
  'soy6r9': {"id": "siscayi", "name": "Sis Çayı SK"},
  '6bj2ig': {"id": "siscayi", "name": "Sis Çayı SK"},
  '1883vn7': {"id": "koztasi", "name": "Köz Taşı FK"},
  'hcf77f': {"id": "koztasi", "name": "Köz Taşı FK"},
  '1gcsi03': {"id": "koztasi", "name": "Köz Taşı FK"},
  '1x5113j': {"id": "kumzambagi", "name": "Kum Zambağı SK"},
  '64540s': {"id": "kumzambagi", "name": "Kum Zambağı SK"},
  'ab60vr': {"id": "buzdagi", "name": "Buz Dağı FK"},
  '6civ0z': {"id": "buzdagi", "name": "Buz Dağı FK"},
  'x5nw31': {"id": "adasesi", "name": "Ada Sesi SK"},
  '7xbl0f': {"id": "adasesi", "name": "Ada Sesi SK"},
  't1ujd5': {"id": "adasesi", "name": "Ada Sesi SK"},
  '1cb9goa': {"id": "zeytindali", "name": "Zeytin Dalı FK"},
  'd6ca9b': {"id": "zeytindali", "name": "Zeytin Dalı FK"},
  'fbibat': {"id": "gumusirmak", "name": "Gümüş Irmak SK"},
  'pj0zfv': {"id": "gumusirmak", "name": "Gümüş Irmak SK"},
  'o3cy5t': {"id": "gumusirmak", "name": "Gümüş Irmak SK"},
  'v7h5ww': {"id": "crownvale", "name": "Crownvale Athletic"},
  '1f0wcqp': {"id": "crownvale", "name": "Crownvale Athletic"},
  '1hiveja': {"id": "crownvale", "name": "Crownvale Athletic"},
  '19jf3y8': {"id": "silverfjord", "name": "Silverfjord FC"},
  '1l5u93m': {"id": "silverfjord", "name": "Silverfjord FC"},
  '1rgtvie': {"id": "silverfjord", "name": "Silverfjord FC"},
  'pugqv2': {"id": "nordhafen", "name": "Nordhafen 04"},
  '1krkbr9': {"id": "nordhafen", "name": "Nordhafen 04"},
  'vdpth3': {"id": "nordhafen", "name": "Nordhafen 04"},
  'g41z1u': {"id": "nordhafen", "name": "Nordhafen 04"},
  'klk0ch': {"id": "verdantia", "name": "Verdantia Sporting"},
  '1kwxxuy': {"id": "verdantia", "name": "Verdantia Sporting"},
  't7i72m': {"id": "solmera", "name": "Solmera United"},
  'kvqp2w': {"id": "solmera", "name": "Solmera United"},
  't8iast': {"id": "stonebridge", "name": "Stonebridge FC"},
  '1bejrwb': {"id": "stonebridge", "name": "Stonebridge FC"},
  'szj98p': {"id": "meridian", "name": "Meridian SC"},
  '1uxgpdc': {"id": "meridian", "name": "Meridian SC"},
  '1li0nv7': {"id": "meridian", "name": "Meridian SC"},
  'e99izt': {"id": "vantagrove", "name": "Vanta Grove FC"},
  'nbt9cz': {"id": "vantagrove", "name": "Vanta Grove FC"},
  'cz0gg4': {"id": "vantagrove", "name": "Vanta Grove FC"},
  '1ycax5r': {"id": "marrowick", "name": "Marrowick AC"},
  't4iyox': {"id": "marrowick", "name": "Marrowick AC"},
  'c3pf3z': {"id": "amberfall", "name": "Amberfall 05"},
  '1wrzwl': {"id": "amberfall", "name": "Amberfall 05"},
  '17s4pei': {"id": "amberfall", "name": "Amberfall 05"},
  '7yn3zq': {"id": "cobaltbay", "name": "Cobalt Bay FC"},
  '9j6al9': {"id": "cobaltbay", "name": "Cobalt Bay FC"},
  'kcjr2n': {"id": "cobaltbay", "name": "Cobalt Bay FC"},
  '15s2gio': {"tournament": "world_series"},
  'q04wgl': {"tournament": "continental_circuit"},
  '1q4yi8r': {"trophy": "trophy_world_series"},
  'tqqreg': {"trophy": "trophy_continental"},
  '7s1yp5': {"trophy": "trophy_coastal_league"}
});

function legacyGameData(value) {
  let hash = 2166136261;
  for (const character of String(value || '').toLowerCase()) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  let encoded = (hash >>> 0).toString(36);
  return LEGACY_GAME_DATA[encoded] || null;
}

function migrateLegacyClubId(value) {
  if (CLUBS_DATABASE[value]) return value;
  const legacy = legacyGameData(value);
  return legacy && legacy.id ? legacy.id : value;
}

function migrateLegacyClubName(value) {
  const legacy = legacyGameData(value);
  return legacy && legacy.name ? legacy.name : value;
}

function migrateLegacyTournamentId(value) {
  const legacy = legacyGameData(value);
  return legacy && legacy.tournament ? legacy.tournament : value;
}

function migrateLegacyTrophyId(value) {
  const legacy = legacyGameData(value);
  return legacy && legacy.trophy ? legacy.trophy : value;
}

window.careerManager = new CareerManager();
