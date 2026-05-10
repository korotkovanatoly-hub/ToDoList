// places.js — 50 мест мечты (с фото и ссылками)

const PLACES = [
  {
    id: 1,
    title: "Desire Riviera Maya Resort",
    location: "Ривьера-Майя", country: "Мексика", category: "adults",
    bestMonth: "Февраль", magnet: "Luxury lifestyle resort", wow: 10, priority: 1,
    description: "Легендарный курорт для взрослых на берегу Карибского моря. Полная свобода, роскошный сервис, нудистские пляжи и незабываемая атмосфера единомышленников со всего мира.",
    lat: 20.6296, lng: -87.0739, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80", url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200", caption: "Карибский бассейн" },
      { thumb: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80", url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200", caption: "Тропический пляж" }
    ],
    links: [
      { icon: "🌐", label: "Официальный сайт", url: "https://www.desireresorts.com/desire-riviera-maya-resort/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Desire+Riviera+Maya+Resort" }
    ]
  },
  {
    id: 2,
    title: "Desire Pearl Resort",
    location: "Пуэрто-Морелос", country: "Мексика", category: "adults",
    bestMonth: "Февраль", magnet: "Lifestyle resort", wow: 10, priority: 1,
    description: "Бутиковый курорт для пар с атмосферой полной свободы. Частный пляж, изысканная кухня, интимная обстановка и тщательно подобранная аудитория.",
    lat: 20.8432, lng: -86.8744, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80", url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200", caption: "Luxury pool resort" },
      { thumb: "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=400&q=80", url: "https://images.unsplash.com/photo-1540202404-1b927e27fa8b?w=1200", caption: "Caribbean coast" }
    ],
    links: [
      { icon: "🌐", label: "Официальный сайт", url: "https://www.desireresorts.com/desire-pearl-resort/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Desire+Pearl+Resort+Puerto+Morelos" }
    ]
  },
  {
    id: 3,
    title: "Hidden Beach Resort",
    location: "Исла-Мухерес", country: "Мексика", category: "adults",
    bestMonth: "Февраль", magnet: "Nude resort", wow: 9, priority: 1,
    description: "Скрытый рай для нудистов в джунглях у моря. Уединённость, дикая природа и абсолютная свобода. Один из самых известных au naturel курортов в мире.",
    lat: 21.2302, lng: -86.7443, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80", url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200", caption: "Джунгли у моря" },
      { thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200", caption: "Карибский пляж" }
    ],
    links: [
      { icon: "🌐", label: "Официальный сайт", url: "https://www.hiddenbeachresort.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Hidden+Beach+Resort+Mexico" }
    ]
  },
  {
    id: 4,
    title: "Ibiza",
    location: "Балеарские острова", country: "Испания", category: "adults",
    bestMonth: "Июнь–Сентябрь", magnet: "Party & lifestyle", wow: 10, priority: 1,
    description: "Мировая столица клубной культуры. Sunset at Café del Mar, вечеринки в Pacha и Amnesia, белые деревни Dalt Vila и кристальное Средиземное море.",
    lat: 38.9067, lng: 1.4206, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200", caption: "Ibiza sunset" },
      { thumb: "https://images.unsplash.com/photo-1504681869696-d977211a5f4c?w=400&q=80", url: "https://images.unsplash.com/photo-1504681869696-d977211a5f4c?w=1200", caption: "Old town Dalt Vila" }
    ],
    links: [
      { icon: "📖", label: "Wikivoyage", url: "https://en.wikivoyage.org/wiki/Ibiza" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Ibiza,Spain" },
      { icon: "🎵", label: "Resident Advisor", url: "https://ra.co/regions/ibiza" }
    ]
  },
  {
    id: 5,
    title: "Formentera",
    location: "Балеарские острова", country: "Испания", category: "adults",
    bestMonth: "Июнь–Сентябрь", magnet: "Freedom island", wow: 9, priority: 2,
    description: "Маленький дикий остров рядом с Ибицей. Прозрачное море цвета аквамарина, нудистские пляжи, богемная атмосфера и абсолютный покой.",
    lat: 38.7059, lng: 1.4638, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1601581875309-fdb372cef5c1?w=400&q=80", url: "https://images.unsplash.com/photo-1601581875309-fdb372cef5c1?w=1200", caption: "Formentera turquoise sea" },
      { thumb: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=400&q=80", url: "https://images.unsplash.com/photo-1534430480872-3498386e7856?w=1200", caption: "Mediterranean beach" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Formentera" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Formentera,Spain" }
    ]
  },
  {
    id: 6,
    title: "Cap d'Agde",
    location: "Лангедок", country: "Франция", category: "adults",
    bestMonth: "Июль–Август", magnet: "Naturist city", wow: 9, priority: 2,
    description: "Крупнейший нудистский город в мире — полноценный курорт с магазинами, ресторанами, ночными клубами и пляжами, где дресс-код не приветствуется.",
    lat: 43.2806, lng: 3.5154, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1533761163628-c4d1d8571b28?w=400&q=80", url: "https://images.unsplash.com/photo-1533761163628-c4d1d8571b28?w=1200", caption: "Средиземноморское побережье" },
      { thumb: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=400&q=80", url: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=1200", caption: "French Riviera beach" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Cap_d%27Agde" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Cap+d'Agde,France" }
    ]
  },
  {
    id: 7,
    title: "Île du Levant",
    location: "Прованс", country: "Франция", category: "adults",
    bestMonth: "Июль–Август", magnet: "Naturist island", wow: 8, priority: 2,
    description: "Остров у побережья Прованса, где нудизм — норма жизни с 1931 года. Пиния, лаванда, средиземноморский воздух и абсолютная свобода.",
    lat: 43.0197, lng: 6.4658, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=400&q=80", url: "https://images.unsplash.com/photo-1499678329028-101435549a4e?w=1200", caption: "Provence coast" },
      { thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&q=80", url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200", caption: "French island" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/%C3%8Ele_du_Levant" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Ile+du+Levant,France" }
    ]
  },
  {
    id: 8,
    title: "Côte d'Azur",
    location: "Лазурный берег", country: "Франция", category: "adults",
    bestMonth: "Июль–Август", magnet: "Glamour & beaches", wow: 9, priority: 2,
    description: "Ницца, Канны, Монако, Антиб и Сен-Тропе. Яхты миллиардеров, пляжные клубы, казино и самое красивое побережье Европы.",
    lat: 43.7102, lng: 7.2620, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=400&q=80", url: "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?w=1200", caption: "Nice promenade" },
      { thumb: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=400&q=80", url: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=1200", caption: "Monaco harbour" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/French_Riviera" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Cote+d+Azur,France" }
    ]
  },
  {
    id: 9,
    title: "Spicy Island (Istria)",
    location: "Истрия", country: "Хорватия", category: "adults",
    bestMonth: "Июль", magnet: "Lifestyle festival", wow: 9, priority: 1,
    description: "Ежегодный lifestyle-фестиваль на полуострове Истрия. Природа, свобода, международная тусовка единомышленников и хорватское лето во всём великолепии.",
    lat: 45.2042, lng: 13.6372, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1555990793-da11153b2473?w=400&q=80", url: "https://images.unsplash.com/photo-1555990793-da11153b2473?w=1200", caption: "Istria coast" },
      { thumb: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&q=80", url: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1200", caption: "Croatian Adriatic" }
    ],
    links: [
      { icon: "🌐", label: "Spicy Island", url: "https://spicyisland.eu/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Istria,Croatia" }
    ]
  },
  {
    id: 10,
    title: "Hvar",
    location: "Далмация", country: "Хорватия", category: "adults",
    bestMonth: "Июль", magnet: "Party island", wow: 9, priority: 2,
    description: "Самый модный остров Хорватии. Средневековый город, лавандовые поля, клубы Carpe Diem и ночная жизнь до рассвета на Адриатике.",
    lat: 43.1729, lng: 16.4412, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1555990793-da11153b2473?w=400&q=80", url: "https://images.unsplash.com/photo-1555990793-da11153b2473?w=1200", caption: "Hvar old town" },
      { thumb: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=400&q=80", url: "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=1200", caption: "Dalmatia coast" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Hvar" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Hvar,Croatia" }
    ]
  },
  {
    id: 11,
    title: "Dubrovnik",
    location: "Далмация", country: "Хорватия", category: "universal",
    bestMonth: "Июнь–Сентябрь", magnet: "Pearl of Adriatic", wow: 10, priority: 1,
    description: "Жемчужина Адриатики. Старый город-крепость в списке UNESCO, стены вдоль моря, Game of Thrones локации и бесконечное лазурное море.",
    lat: 42.6507, lng: 18.0944, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=400&q=80", url: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200", caption: "Дубровник с воздуха" },
      { thumb: "https://images.unsplash.com/photo-1475856033578-31ea2e95699c?w=400&q=80", url: "https://images.unsplash.com/photo-1475856033578-31ea2e95699c?w=1200", caption: "Старые стены" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Dubrovnik" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Dubrovnik,Croatia" }
    ]
  },
  {
    id: 12,
    title: "Burning Man",
    location: "Пустыня Блэк-Рок", country: "США", category: "universal",
    bestMonth: "Август–Сентябрь", magnet: "Festival of life", wow: 10, priority: 1,
    description: "Самый грандиозный фестиваль в мире. Арт-инсталляции, радикальная свобода, 70 000 человек в пустыне и сжигание Man — опыт, который меняет жизнь.",
    lat: 40.7864, lng: -119.2065, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200", caption: "Nevada desert" },
      { thumb: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&q=80", url: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=1200", caption: "Festival fire art" }
    ],
    links: [
      { icon: "🌐", label: "Официальный сайт", url: "https://burningman.org/" },
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Burning_Man" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Black+Rock+Desert,Nevada" }
    ]
  },
  {
    id: 13,
    title: "Гранд-Каньон",
    location: "Аризона", country: "США", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Natural wonder", wow: 10, priority: 1,
    description: "Одно из семи природных чудес света. 446 км длиной, 1600 м глубиной — масштаб, навсегда меняющий восприятие мира.",
    lat: 36.1069, lng: -112.1129, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=400&q=80", url: "https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=1200", caption: "Гранд-Каньон на рассвете" },
      { thumb: "https://images.unsplash.com/photo-1527549405763-7a77ef41cc11?w=400&q=80", url: "https://images.unsplash.com/photo-1527549405763-7a77ef41cc11?w=1200", caption: "South Rim panorama" }
    ],
    links: [
      { icon: "🌐", label: "Нацпарк", url: "https://www.nps.gov/grca/index.htm" },
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Grand_Canyon" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Grand+Canyon,Arizona" }
    ]
  },
  {
    id: 14,
    title: "Йосемити",
    location: "Калифорния", country: "США", category: "universal",
    bestMonth: "Май–Июнь", magnet: "Iconic national park", wow: 10, priority: 1,
    description: "Водопады, гигантские секвойи и скальные монолиты El Capitan и Half Dome. Сердце американской дикой природы и мекка скалолазов.",
    lat: 37.8651, lng: -119.5383, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=400&q=80", url: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=1200", caption: "El Capitan" },
      { thumb: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=400&q=80", url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200", caption: "Yosemite Falls" }
    ],
    links: [
      { icon: "🌐", label: "Нацпарк", url: "https://www.nps.gov/yose/index.htm" },
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Yosemite_National_Park" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Yosemite+National+Park" }
    ]
  },
  {
    id: 15,
    title: "Лас-Вегас",
    location: "Невада", country: "США", category: "universal",
    bestMonth: "Октябрь–Ноябрь", magnet: "Entertainment capital", wow: 9, priority: 2,
    description: "Столица мирового развлечения. Strip, казино мирового класса, шоу Cirque du Soleil, лучшие рестораны и nightlife планеты.",
    lat: 36.1699, lng: -115.1398, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=400&q=80", url: "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?w=1200", caption: "Las Vegas Strip ночью" },
      { thumb: "https://images.unsplash.com/photo-1581351721010-8cf859cb14a4?w=400&q=80", url: "https://images.unsplash.com/photo-1581351721010-8cf859cb14a4?w=1200", caption: "Nevada skyline" }
    ],
    links: [
      { icon: "🌐", label: "Visit Las Vegas", url: "https://www.visitlasvegas.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Las+Vegas+Strip" }
    ]
  },
  {
    id: 16,
    title: "US Open (теннис)",
    location: "Нью-Йорк", country: "США", category: "universal",
    bestMonth: "Август–Сентябрь", magnet: "Grand Slam", wow: 9, priority: 1,
    description: "Один из четырёх турниров Большого Шлема в США. Атмосфера Arthur Ashe Stadium, Нью-Йорк августовским вечером — непередаваемое зрелище.",
    lat: 40.7498, lng: -73.8463, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400&q=80", url: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1200", caption: "Теннисный корт" },
      { thumb: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=400&q=80", url: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=1200", caption: "Stadium atmosphere" }
    ],
    links: [
      { icon: "🌐", label: "Официальный сайт", url: "https://www.usopen.org/" },
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/US_Open_(tennis)" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=USTA+Billie+Jean+King+National+Tennis+Center" }
    ]
  },
  {
    id: 17,
    title: "Ниагарский водопад",
    location: "Онтарио / Нью-Йорк", country: "Канада / США", category: "universal",
    bestMonth: "Июнь–Август", magnet: "Iconic waterfall", wow: 9, priority: 2,
    description: "Самый мощный водопад Северной Америки — 57 миллионов литров воды в минуту. Сила природы, которую нужно почувствовать вживую.",
    lat: 43.0962, lng: -79.0377, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1489447068241-b3490214e879?w=400&q=80", url: "https://images.unsplash.com/photo-1489447068241-b3490214e879?w=1200", caption: "Ниагара — вид сверху" },
      { thumb: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80", url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200", caption: "Horseshoe Falls" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Niagara_Falls" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Niagara+Falls" }
    ]
  },
  {
    id: 18,
    title: "SpaceX Launch (Кейп-Канаверал)",
    location: "Флорида", country: "США", category: "universal",
    bestMonth: "Любой", magnet: "Rocket launch live", wow: 10, priority: 1,
    description: "Наблюдать живой запуск ракеты SpaceX Falcon 9 или Starship — один из самых мощных эмоциональных опытов нашего времени. Земля дрожит.",
    lat: 28.5721, lng: -80.6480, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=400&q=80", url: "https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=1200", caption: "Rocket launch" },
      { thumb: "https://images.unsplash.com/photo-1517976547714-720226b864c1?w=400&q=80", url: "https://images.unsplash.com/photo-1517976547714-720226b864c1?w=1200", caption: "Space Coast Florida" }
    ],
    links: [
      { icon: "🚀", label: "SpaceX", url: "https://www.spacex.com/launches/" },
      { icon: "🌐", label: "NASA Kennedy", url: "https://www.kennedyspacecenter.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Cape+Canaveral,Florida" }
    ]
  },
  {
    id: 19,
    title: "Нью-Йорк",
    location: "Нью-Йорк", country: "США", category: "universal",
    bestMonth: "Сентябрь–Ноябрь", magnet: "City that never sleeps", wow: 10, priority: 1,
    description: "Центр мира. Манхэттен, Бруклинский мост, MOMA, Central Park и Бродвей — классика, которую нужно прожить, а не посмотреть.",
    lat: 40.7128, lng: -74.0060, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1522083165195-3424ed129620?w=400&q=80", url: "https://images.unsplash.com/photo-1522083165195-3424ed129620?w=1200", caption: "Manhattan skyline" },
      { thumb: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&q=80", url: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200", caption: "Brooklyn Bridge" }
    ],
    links: [
      { icon: "🌐", label: "NYC Tourism", url: "https://www.nycgo.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=New+York+City" }
    ]
  },
  {
    id: 20,
    title: "Гавайи (Мауи)",
    location: "Гавайи", country: "США", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Paradise island", wow: 10, priority: 1,
    description: "Road to Hana, вулкан Халеакала на рассвете, пляж Kaanapali и ощущение настоящего рая на земле. Самый красивый остров Гавайского архипелага.",
    lat: 20.7984, lng: -156.3319, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200", caption: "Maui beach" },
      { thumb: "https://images.unsplash.com/photo-1542259009477-d625272157b7?w=400&q=80", url: "https://images.unsplash.com/photo-1542259009477-d625272157b7?w=1200", caption: "Haleakala sunrise" }
    ],
    links: [
      { icon: "🌐", label: "Go Hawaii", url: "https://www.gohawaii.com/islands/maui" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Maui,Hawaii" }
    ]
  },
  {
    id: 21,
    title: "Гавайи (Большой остров)",
    location: "Гавайи", country: "США", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Active volcano", wow: 10, priority: 1,
    description: "Действующий вулкан Килауэа, чёрные лавовые пляжи, звёздочёты на Мауна-Кеа (4200 м) и место рождения гавайской культуры.",
    lat: 19.5429, lng: -155.6659, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=400&q=80", url: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=1200", caption: "Kilauea volcano" },
      { thumb: "https://images.unsplash.com/photo-1504871045834-f55f18c5c89f?w=400&q=80", url: "https://images.unsplash.com/photo-1504871045834-f55f18c5c89f?w=1200", caption: "Black sand beach" }
    ],
    links: [
      { icon: "🌐", label: "Нацпарк вулканов", url: "https://www.nps.gov/havo/index.htm" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Hawaii+Volcanoes+National+Park" }
    ]
  },
  {
    id: 22,
    title: "Канкун / Тулум",
    location: "Кинтана-Роо", country: "Мексика", category: "universal",
    bestMonth: "Февраль–Март", magnet: "Caribbean & Mayan ruins", wow: 9, priority: 2,
    description: "Тулум — руины майя над Карибским морем, ценоты в джунглях, бохо-отели. Микс древней цивилизации, природы и современного стиля.",
    lat: 20.2114, lng: -87.4654, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=400&q=80", url: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?w=1200", caption: "Tulum ruины" },
      { thumb: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=400&q=80", url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1200", caption: "Caribbean cenote" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia Tulum", url: "https://en.wikipedia.org/wiki/Tulum" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Tulum,Mexico" }
    ]
  },
  {
    id: 23,
    title: "Чичен-Ица",
    location: "Юкатан", country: "Мексика", category: "universal",
    bestMonth: "Декабрь–Апрель", magnet: "Ancient wonder", wow: 9, priority: 2,
    description: "Одно из Новых семи чудес света. Пирамида Кукулькана — шедевр астрономической и строительной мысли цивилизации майя.",
    lat: 20.6843, lng: -88.5678, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=400&q=80", url: "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=1200", caption: "Пирамида Кукулькана" },
      { thumb: "https://images.unsplash.com/photo-1558346547-5f1f09a5f36d?w=400&q=80", url: "https://images.unsplash.com/photo-1558346547-5f1f09a5f36d?w=1200", caption: "Chichen Itza ruins" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Chichen_Itza" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Chichen+Itza,Mexico" }
    ]
  },
  {
    id: 24,
    title: "Рио-де-Жанейро",
    location: "Рио-де-Жанейро", country: "Бразилия", category: "universal",
    bestMonth: "Февраль", magnet: "Carnival & beaches", wow: 10, priority: 1,
    description: "Карнавал, Копакабана, Ипанема, Христос-Искупитель и Сахарная голова — город, который живёт по своим законам красоты и страсти.",
    lat: -22.9068, lng: -43.1729, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=400&q=80", url: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1200", caption: "Христос-Искупитель" },
      { thumb: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=400&q=80", url: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?w=1200", caption: "Ipanema beach" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Rio_de_Janeiro" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Rio+de+Janeiro,Brazil" }
    ]
  },
  {
    id: 25,
    title: "Водопад Игуасу",
    location: "Парана", country: "Бразилия / Аргентина", category: "universal",
    bestMonth: "Март–Апрель", magnet: "Greatest waterfall system", wow: 10, priority: 1,
    description: "275 водопадов, высота до 80 метров, радуги в тумане. Элеонора Рузвельт при виде них сказала: 'Бедная Ниагара'. Самые впечатляющие водопады Земли.",
    lat: -25.6953, lng: -54.4367, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200", caption: "Iguazu panorama" },
      { thumb: "https://images.unsplash.com/photo-1574482620826-97427c07c6ad?w=400&q=80", url: "https://images.unsplash.com/photo-1574482620826-97427c07c6ad?w=1200", caption: "Devil's Throat" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Iguazu_Falls" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Iguazu+Falls" }
    ]
  },
  {
    id: 26,
    title: "Патагония (Торрес-дель-Пайне)",
    location: "Магальянес", country: "Чили", category: "universal",
    bestMonth: "Ноябрь–Март", magnet: "End of the world", wow: 10, priority: 1,
    description: "Гранитные башни, бирюзовые ледники, гуанако и одиночество на краю света. Один из красивейших ландшафтов планеты.",
    lat: -50.9423, lng: -73.4068, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80", url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200", caption: "Torres del Paine" },
      { thumb: "https://images.unsplash.com/photo-1531761535209-180857e963b9?w=400&q=80", url: "https://images.unsplash.com/photo-1531761535209-180857e963b9?w=1200", caption: "Patagonia glacier" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Torres_del_Paine_National_Park" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Torres+del+Paine" }
    ]
  },
  {
    id: 27,
    title: "Мачу-Пикчу",
    location: "Куско", country: "Перу", category: "universal",
    bestMonth: "Май–Октябрь", magnet: "Lost city of Inca", wow: 10, priority: 1,
    description: "Затерянный город инков в облаках Анд. Тропа инков, восход над руинами, туман над горами — мистика и величие в одном месте.",
    lat: -13.1631, lng: -72.5450, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&q=80", url: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1200", caption: "Мачу-Пикчу на рассвете" },
      { thumb: "https://images.unsplash.com/photo-1580502304784-8985b7eb7260?w=400&q=80", url: "https://images.unsplash.com/photo-1580502304784-8985b7eb7260?w=1200", caption: "Inca ruins Andes" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Machu_Picchu" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Machu+Picchu,Peru" }
    ]
  },
  {
    id: 28,
    title: "Озеро Титикака",
    location: "Пуно", country: "Перу / Боливия", category: "universal",
    bestMonth: "Май–Октябрь", magnet: "Floating islands", wow: 8, priority: 3,
    description: "Самое высокогорное судоходное озеро мира (3812 м над уровнем моря). Плавающие тростниковые острова народа Урос — живая история.",
    lat: -15.8402, lng: -69.3542, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1553444836-bc6c8d340d56?w=400&q=80", url: "https://images.unsplash.com/photo-1553444836-bc6c8d340d56?w=1200", caption: "Lake Titicaca" },
      { thumb: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=400&q=80", url: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200", caption: "Floating islands Uros" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Lake_Titicaca" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Lake+Titicaca" }
    ]
  },
  {
    id: 29,
    title: "Соляные равнины Уюни",
    location: "Потосі", country: "Боливия", category: "universal",
    bestMonth: "Январь–Март", magnet: "World's largest mirror", wow: 10, priority: 1,
    description: "10 582 кв. км соли — крупнейшее соляное плато мира. В сезон дождей превращается в идеальное зеркало, отражающее небо. Сюрреализм наяву.",
    lat: -20.1338, lng: -67.4891, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1547558902-c0a862b9d2b7?w=400&q=80", url: "https://images.unsplash.com/photo-1547558902-c0a862b9d2b7?w=1200", caption: "Salar de Uyuni reflection" },
      { thumb: "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=400&q=80", url: "https://images.unsplash.com/photo-1518639192441-8fce0a366e2e?w=1200", caption: "Bolivian salt flat" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Salar_de_Uyuni" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Salar+de+Uyuni,Bolivia" }
    ]
  },
  {
    id: 30,
    title: "Галапагосские острова",
    location: "Галапагос", country: "Эквадор", category: "universal",
    bestMonth: "Декабрь–Май", magnet: "Darwin's islands", wow: 10, priority: 1,
    description: "Острова Дарвина — морские игуаны, гигантские черепахи, голубоногие олуши и акулы. Живая лаборатория эволюции в Тихом океане.",
    lat: -0.9537, lng: -90.9656, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=400&q=80", url: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=1200", caption: "Galapagos sea lion" },
      { thumb: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=400&q=80", url: "https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=1200", caption: "Giant tortoise" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Gal%C3%A1pagos_Islands" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Galapagos+Islands" }
    ]
  },
  {
    id: 31,
    title: "Антарктида (круиз)",
    location: "Антарктика", country: "Антарктида", category: "universal",
    bestMonth: "Ноябрь–Март", magnet: "Last frontier", wow: 10, priority: 1,
    description: "Последний нетронутый континент Земли. Гигантские айсберги, пингвины-императоры, полярный день и тишина, которой нет нигде больше.",
    lat: -65.0, lng: -64.0, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=400&q=80", url: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1200", caption: "Antarctic icebergs" },
      { thumb: "https://images.unsplash.com/photo-1551244072-5d12893278bc?w=400&q=80", url: "https://images.unsplash.com/photo-1551244072-5d12893278bc?w=1200", caption: "Emperor penguins" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Antarctica" },
      { icon: "🚢", label: "Hurtigruten", url: "https://www.hurtigruten.com/en-us/expeditions/destinations/antarctica/" }
    ]
  },
  {
    id: 32,
    title: "Лондон",
    location: "Лондон", country: "Великобритания", category: "universal",
    bestMonth: "Май–Июнь", magnet: "World capital", wow: 9, priority: 2,
    description: "Тауэрский мост, Букингемский дворец, Notting Hill, The Shard и лучшие музеи мира. Великий город с тысячелетней историей и современным характером.",
    lat: 51.5074, lng: -0.1278, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80", url: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200", caption: "Tower Bridge" },
      { thumb: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80", url: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200", caption: "Big Ben at sunset" }
    ],
    links: [
      { icon: "🌐", label: "Visit London", url: "https://www.visitlondon.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=London,UK" }
    ]
  },
  {
    id: 33,
    title: "Шотландия (Хайленд)",
    location: "Хайленд", country: "Великобритания", category: "universal",
    bestMonth: "Май–Июнь", magnet: "Mystical highlands", wow: 9, priority: 2,
    description: "Замки над туманными озёрами, вересковые пустоши, Лох-Несс и дикие Гебридские острова. Средневековая романтика в первозданной природе.",
    lat: 57.1241, lng: -4.4720, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200", caption: "Scottish Highlands" },
      { thumb: "https://images.unsplash.com/photo-1505081598304-8b6fdb1a1c41?w=400&q=80", url: "https://images.unsplash.com/photo-1505081598304-8b6fdb1a1c41?w=1200", caption: "Eilean Donan Castle" }
    ],
    links: [
      { icon: "🌐", label: "Visit Scotland", url: "https://www.visitscotland.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Scottish+Highlands" }
    ]
  },
  {
    id: 34,
    title: "Ирландия",
    location: "Коннахт / Мунстер", country: "Ирландия", category: "universal",
    bestMonth: "Май–Июнь", magnet: "Wild Atlantic Way", wow: 8, priority: 3,
    description: "Утёсы Мохер, Wild Atlantic Way, пабы Дублина и бесконечные зелёные холмы. Медленная магия кельтского острова.",
    lat: 52.9715, lng: -9.4309, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=400&q=80", url: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1200", caption: "Cliffs of Moher" },
      { thumb: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=400&q=80", url: "https://images.unsplash.com/photo-1564959130747-897fb406b9af?w=1200", caption: "Irish countryside" }
    ],
    links: [
      { icon: "🌐", label: "Discover Ireland", url: "https://www.ireland.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Cliffs+of+Moher,Ireland" }
    ]
  },
  {
    id: 35,
    title: "Сидней",
    location: "Новый Южный Уэльс", country: "Австралия", category: "universal",
    bestMonth: "Январь", magnet: "Opera House & Harbour", wow: 10, priority: 1,
    description: "Опера, Харбор-Бридж, Бонди-Бич — один из красивейших городов мира. Живой, космополитичный, у океана.",
    lat: -33.8688, lng: 151.2093, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&q=80", url: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1200", caption: "Sydney Opera House" },
      { thumb: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?w=400&q=80", url: "https://images.unsplash.com/photo-1524293581917-878a6d017c71?w=1200", caption: "Bondi Beach" }
    ],
    links: [
      { icon: "🌐", label: "Destination NSW", url: "https://www.destinationnsw.com.au/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Sydney,Australia" }
    ]
  },
  {
    id: 36,
    title: "Australian Open (теннис)",
    location: "Мельбурн", country: "Австралия", category: "universal",
    bestMonth: "Январь", magnet: "Grand Slam", wow: 9, priority: 1,
    description: "Первый турнир Большого Шлема в году. Melbourne Park, Rod Laver Arena, летний зной и лучший теннис планеты в начале года.",
    lat: -37.8202, lng: 144.9799, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=400&q=80", url: "https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=1200", caption: "Tennis Grand Slam" },
      { thumb: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=400&q=80", url: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=1200", caption: "Melbourne skyline" }
    ],
    links: [
      { icon: "🌐", label: "Australian Open", url: "https://ausopen.com/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Melbourne+Park,Australia" }
    ]
  },
  {
    id: 37,
    title: "Большой Барьерный риф",
    location: "Квинсленд", country: "Австралия", category: "universal",
    bestMonth: "Июнь–Октябрь", magnet: "World's largest reef", wow: 10, priority: 1,
    description: "Крупнейшая коралловая система мира — видна из космоса. Дайвинг среди 9000 видов морских существ у берегов Квинсленда.",
    lat: -18.2861, lng: 147.7, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80", url: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200", caption: "Great Barrier Reef" },
      { thumb: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=400&q=80", url: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=1200", caption: "Coral diving" }
    ],
    links: [
      { icon: "🌐", label: "GBRMPA", url: "https://www.gbrmpa.gov.au/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Great+Barrier+Reef,Australia" }
    ]
  },
  {
    id: 38,
    title: "Улуру",
    location: "Северная территория", country: "Австралия", category: "universal",
    bestMonth: "Апрель–Октябрь", magnet: "Sacred monolith", wow: 9, priority: 2,
    description: "Священный монолит аборигенов в сердце Австралии. Закат превращает песчаник в пылающий оранжевый. Духовное и геологическое чудо.",
    lat: -25.3444, lng: 131.0369, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=400&q=80", url: "https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=1200", caption: "Uluru at sunset" },
      { thumb: "https://images.unsplash.com/photo-1544988484-1bf21b9d0e44?w=400&q=80", url: "https://images.unsplash.com/photo-1544988484-1bf21b9d0e44?w=1200", caption: "Australian outback" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Uluru" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Uluru,Australia" }
    ]
  },
  {
    id: 39,
    title: "Прага",
    location: "Богемия", country: "Чехия", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Fairy tale city", wow: 9, priority: 2,
    description: "Пражский Град, Карлов мост над Влтавой и средневековые кварталы — самый красивый город Центральной Европы.",
    lat: 50.0755, lng: 14.4378, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=400&q=80", url: "https://images.unsplash.com/photo-1541849546-216549ae216d?w=1200", caption: "Прага с высоты" },
      { thumb: "https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=400&q=80", url: "https://images.unsplash.com/photo-1592906209472-a36b1f3782ef?w=1200", caption: "Charles Bridge" }
    ],
    links: [
      { icon: "🌐", label: "Prague tourism", url: "https://www.prague.eu/en" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Prague,Czech+Republic" }
    ]
  },
  {
    id: 40,
    title: "Вена",
    location: "Австрия", country: "Австрия", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Imperial grandeur", wow: 9, priority: 2,
    description: "Хофбург, Шёнбрунн, венский Штаатсопер, Сецессион и лучшие кофейни мира. Величественная имперская столица.",
    lat: 48.2082, lng: 16.3738, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=400&q=80", url: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=1200", caption: "Schönbrunn Palace" },
      { thumb: "https://images.unsplash.com/photo-1619961602105-16fa2a5465c3?w=400&q=80", url: "https://images.unsplash.com/photo-1619961602105-16fa2a5465c3?w=1200", caption: "Vienna opera" }
    ],
    links: [
      { icon: "🌐", label: "Wien tourism", url: "https://www.wien.info/en" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Vienna,Austria" }
    ]
  },
  {
    id: 41,
    title: "Будапешт",
    location: "Центральная Венгрия", country: "Венгрия", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Pearl of Danube", wow: 9, priority: 2,
    description: "Купальни Сечени, Цепной мост, руин-бары и Рыбацкий бастион. Будапешт каждый раз удивляет — самый недооценённый город Европы.",
    lat: 47.4979, lng: 19.0402, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&q=80", url: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200", caption: "Budapest at night" },
      { thumb: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400&q=80", url: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=1200", caption: "Chain Bridge Danube" }
    ],
    links: [
      { icon: "🌐", label: "Budapest tourism", url: "https://www.budapestinfo.hu/en" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Budapest,Hungary" }
    ]
  },
  {
    id: 42,
    title: "Краков",
    location: "Малопольское воеводство", country: "Польша", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Historic royal city", wow: 8, priority: 3,
    description: "Вавельский замок, Рыночная площадь, Казимеж и недалеко — Освенцим. Город с тысячелетней историей, который не отпускает.",
    lat: 50.0647, lng: 19.9450, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1562832135-14a35d25edef?w=400&q=80", url: "https://images.unsplash.com/photo-1562832135-14a35d25edef?w=1200", caption: "Краков — замок Вавель" },
      { thumb: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&q=80", url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200", caption: "Krakow main square" }
    ],
    links: [
      { icon: "🌐", label: "Kraków tourism", url: "https://www.krakow.pl/english/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Krakow,Poland" }
    ]
  },
  {
    id: 43,
    title: "Токио",
    location: "Канто", country: "Япония", category: "universal",
    bestMonth: "Март–Апрель", magnet: "City of future", wow: 10, priority: 1,
    description: "Сакура, рёканы, Синдзюку, аниме-районы и лучшая еда в мире. Токио — самый совершенный мегаполис на планете.",
    lat: 35.6762, lng: 139.6503, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80", url: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=1200", caption: "Токио на закате" },
      { thumb: "https://images.unsplash.com/photo-1490761668535-35497054bece?w=400&q=80", url: "https://images.unsplash.com/photo-1490761668535-35497054bece?w=1200", caption: "Shibuya crossing" }
    ],
    links: [
      { icon: "🌐", label: "Tokyo tourism", url: "https://www.gotokyo.org/en/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Tokyo,Japan" }
    ]
  },
  {
    id: 44,
    title: "Киото",
    location: "Кансай", country: "Япония", category: "universal",
    bestMonth: "Март–Апрель", magnet: "Ancient Japan", wow: 10, priority: 1,
    description: "1000 храмов, гейши Гиона, бамбуковый лес Арасияма, золотой Кинкакудзи и сезон сакуры. Душа традиционной Японии.",
    lat: 35.0116, lng: 135.7681, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80", url: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200", caption: "Fushimi Inari" },
      { thumb: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&q=80", url: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200", caption: "Arashiyama bamboo" }
    ],
    links: [
      { icon: "🌐", label: "Kyoto tourism", url: "https://kyoto.travel/en" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Kyoto,Japan" }
    ]
  },
  {
    id: 45,
    title: "Фудзияма",
    location: "Сидзуока / Яманаси", country: "Япония", category: "universal",
    bestMonth: "Июль–Август", magnet: "Sacred peak", wow: 10, priority: 1,
    description: "Священная гора Японии (3776 м). Восхождение на рассвете или созерцание с озера Кавагути — самая узнаваемая вершина в мире.",
    lat: 35.3606, lng: 138.7274, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&q=80", url: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=1200", caption: "Фудзияма в облаках" },
      { thumb: "https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=400&q=80", url: "https://images.unsplash.com/photo-1542640244-7e672d6cef4e?w=1200", caption: "Mount Fuji lake view" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Mount_Fuji" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Mount+Fuji,Japan" }
    ]
  },
  {
    id: 46,
    title: "Сеул",
    location: "Столичный регион", country: "Южная Корея", category: "universal",
    bestMonth: "Октябрь–Ноябрь", magnet: "K-culture metropolis", wow: 9, priority: 2,
    description: "Ганнам, дворец Кёнбоккун, уличная еда Мёндона и ночная жизнь Хондэ. Корейская волна K-pop и K-еда на максимуме.",
    lat: 37.5665, lng: 126.9780, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400&q=80", url: "https://images.unsplash.com/photo-1538485399081-7191377e8241?w=1200", caption: "Seoul skyline" },
      { thumb: "https://images.unsplash.com/photo-1517154421773-0855edd8b24a?w=400&q=80", url: "https://images.unsplash.com/photo-1517154421773-0855edd8b24a?w=1200", caption: "Gyeongbokgung Palace" }
    ],
    links: [
      { icon: "🌐", label: "Visit Seoul", url: "https://english.visitseoul.net/" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Seoul,South+Korea" }
    ]
  },
  {
    id: 47,
    title: "Санторини",
    location: "Киклады", country: "Греция", category: "universal",
    bestMonth: "Май–Июнь", magnet: "Iconic sunset", wow: 10, priority: 1,
    description: "Белые домики над синей кальдерой вулкана, закат в Ойе и чёрные вулканические пляжи. Самый узнаваемый пейзаж в мире.",
    lat: 36.3932, lng: 25.4615, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&q=80", url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200", caption: "Oia sunset Santorini" },
      { thumb: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=400&q=80", url: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200", caption: "Blue domes" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Santorini" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Santorini,Greece" }
    ]
  },
  {
    id: 48,
    title: "Миконос",
    location: "Киклады", country: "Греция", category: "universal",
    bestMonth: "Июнь–Август", magnet: "Glamour island", wow: 9, priority: 2,
    description: "Ветряные мельницы, пляж Paradise, тусовка Little Venice и ночная жизнь Хоры. Гламурный остров с богемной атмосферой.",
    lat: 37.4467, lng: 25.3289, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=400&q=80", url: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200", caption: "Mykonos windmills" },
      { thumb: "https://images.unsplash.com/photo-1504512485720-92d9d11e22b7?w=400&q=80", url: "https://images.unsplash.com/photo-1504512485720-92d9d11e22b7?w=1200", caption: "Greek island beach" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Mykonos" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Mykonos,Greece" }
    ]
  },
  {
    id: 49,
    title: "Крит (Самария)",
    location: "Крит", country: "Греция", category: "universal",
    bestMonth: "Апрель–Октябрь", magnet: "Ancient Crete", wow: 8, priority: 3,
    description: "Ущелье Самария (18 км пешего маршрута), дворец Кносс, пляжи Балос и Грамвуса. Самый большой и разнообразный греческий остров.",
    lat: 35.2401, lng: 24.8093, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1558959355-c1bcb9f3ca33?w=400&q=80", url: "https://images.unsplash.com/photo-1558959355-c1bcb9f3ca33?w=1200", caption: "Balos lagoon Crete" },
      { thumb: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=400&q=80", url: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1200", caption: "Samaria Gorge" }
    ],
    links: [
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Crete" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Crete,Greece" }
    ]
  },
  {
    id: 50,
    title: "Афины",
    location: "Аттика", country: "Греция", category: "universal",
    bestMonth: "Апрель–Май", magnet: "Cradle of civilization",  wow: 9, priority: 2,
    description: "Акрополь и Парфенон над городом, Плака, уличная еда и вино на закате. Колыбель европейской цивилизации.",
    lat: 37.9838, lng: 23.7275, visited: false,
    photos: [
      { thumb: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=400&q=80", url: "https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200", caption: "Athens skyline" },
      { thumb: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?w=400&q=80", url: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?w=1200", caption: "Акрополь" }
    ],
    links: [
      { icon: "🌐", label: "Visit Athens", url: "https://www.thisisathens.org/" },
      { icon: "📖", label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Athens" },
      { icon: "📍", label: "Google Maps", url: "https://maps.google.com/?q=Athens,Greece" }
    ]
  }
];
