// journeys.js — 16 эпических путешествий

const JOURNEYS = [
  // ===================== ADULTS ONLY =====================
  {
    id: 1,
    title: "Mexico Lifestyle Resorts",
    type: "Adults Only",
    bestMonth: "Февраль",
    duration: "2–3 недели",
    description: "Маршрут по легендарным lifestyle-курортам Мексики. Карибское побережье, абсолютная свобода, роскошный сервис и единомышленники со всего мира. Лучший старт года.",
    placeIds: [1, 2, 3],
    completed: false
  },
  {
    id: 2,
    title: "Mediterranean Freedom Route",
    type: "Adults Only",
    bestMonth: "Июнь–Сентябрь",
    duration: "2–3 недели",
    description: "Ибица и Форментера — два острова свободы на Балеарах. Вечеринки мирового класса, нудистские пляжи, прозрачное море и атмосфера, которую не найти больше нигде.",
    placeIds: [4, 5],
    completed: false
  },
  {
    id: 3,
    title: "South France Naturist Route",
    type: "Adults Only",
    bestMonth: "Июль–Август",
    duration: "2–3 недели",
    description: "Лучшие naturist-направления Южной Франции. От крупнейшего нудистского города Cap d'Agde до острова свободы Île du Levant и гламурного Лазурного берега.",
    placeIds: [6, 7, 8],
    completed: false
  },
  {
    id: 4,
    title: "Croatia Lifestyle Journey",
    type: "Adults Only",
    bestMonth: "Июль",
    duration: "3–4 недели",
    description: "Хорватское лето во всём великолепии. Lifestyle-фестиваль Spicy Island в Истрии, легендарный Хвар с вечеринками до рассвета и жемчужина Дубровник.",
    placeIds: [9, 10, 11],
    completed: false
  },

  // ===================== UNIVERSAL =====================
  {
    id: 5,
    title: "USA West Mega Road Trip + Burning Man",
    type: "Universal",
    bestMonth: "Август–Сентябрь",
    duration: "4 недели",
    description: "Эпический роуд-трип по западному побережью США. Гранд-Каньон, Йосемити, Лас-Вегас — и финал сезона на Burning Man в пустыне Блэк-Рок. Американская мечта в одном маршруте.",
    placeIds: [12, 13, 14, 15],
    completed: false
  },
  {
    id: 6,
    title: "USA East + US Open + Niagara + SpaceX",
    type: "Universal",
    bestMonth: "Август–Сентябрь",
    duration: "3–4 недели",
    description: "Восточное побережье USA по-крупному. Нью-Йорк, US Open на Arthur Ashe Stadium, Ниагарский водопад и живой запуск ракеты SpaceX во Флориде.",
    placeIds: [16, 17, 18, 19],
    completed: false
  },
  {
    id: 7,
    title: "Hawaii Expedition",
    type: "Universal",
    bestMonth: "Апрель–Май",
    duration: "2–3 недели",
    description: "Полное погружение в гавайский архипелаг. Мауи с Road to Hana и рассветом на Халеакала, затем Большой остров с действующим вулканом и обсерваторией на Мауна-Кеа.",
    placeIds: [20, 21],
    completed: false
  },
  {
    id: 8,
    title: "Mexico Cultural Journey",
    type: "Universal",
    bestMonth: "Февраль–Март",
    duration: "3 недели",
    description: "Культурная глубина Мексики. Тулум — руины майя над морем и ценоты, Канкун для отдыха, и Чичен-Ица — Новое чудо света. Магия древней цивилизации.",
    placeIds: [22, 23],
    completed: false
  },
  {
    id: 9,
    title: "Brazil + Iguazu + Patagonia",
    type: "Universal",
    bestMonth: "Февраль–Апрель",
    duration: "4–5 недель",
    description: "Грандиозное южноамериканское путешествие. Рио-де-Жанейро на карнавале, водопады Игуасу — чудо природы, и Патагония на краю света с башнями Торрес-дель-Пайне.",
    placeIds: [24, 25, 26],
    completed: false
  },
  {
    id: 10,
    title: "Peru + Bolivia + Galápagos",
    type: "Universal",
    bestMonth: "Май–Октябрь",
    duration: "4–5 недель",
    description: "Магия Анд и Пасифика. Мачу-Пикчу — затерянный город инков, Озеро Титикака и Уюни — соляное зеркало мира, и Галапагосы — острова Дарвина с дикой природой.",
    placeIds: [27, 28, 29, 30],
    completed: false
  },
  {
    id: 11,
    title: "Antarctica Expedition",
    type: "Universal",
    bestMonth: "Ноябрь–Март",
    duration: "2–3 недели",
    description: "Экспедиция на последний нетронутый континент. Ледники, айсберги, пингвины-императоры и полярный день. Место, которое меняет представление о планете навсегда.",
    placeIds: [31],
    completed: false
  },
  {
    id: 12,
    title: "UK + Ireland Grand Tour",
    type: "Universal",
    bestMonth: "Май–Июнь",
    duration: "3–4 недели",
    description: "Большое путешествие по Британским островам. Лондон — мировая столица, мистические Шотландские Хайленды с замками над озёрами, и дикая Ирландия с утёсами Мохер.",
    placeIds: [32, 33, 34],
    completed: false
  },
  {
    id: 13,
    title: "Australia Grand Tour + Australian Open",
    type: "Universal",
    bestMonth: "Январь",
    duration: "4–5 недель",
    description: "Полный тур по Австралии. Сидней и Australian Open в Мельбурне, Большой Барьерный риф на севере и священный монолит Улуру в сердце континента.",
    placeIds: [35, 36, 37, 38],
    completed: false
  },
  {
    id: 14,
    title: "Central Europe Grand Tour",
    type: "Universal",
    bestMonth: "Апрель–Май",
    duration: "3–4 недели",
    description: "Культурный тур по жемчужинам Центральной Европы. Сказочная Прага, имперская Вена, удивительный Будапешт и королевский Краков. Четыре великих города за один маршрут.",
    placeIds: [39, 40, 41, 42],
    completed: false
  },
  {
    id: 15,
    title: "Japan + South Korea Grand Tour",
    type: "Universal",
    bestMonth: "Март–Апрель",
    duration: "4 недели",
    description: "Восточноазиатский Grand Tour. Токио и Киото во время сакуры, восхождение на священную Фудзияму и Seoul с его K-культурой, едой и ночной жизнью.",
    placeIds: [43, 44, 45, 46],
    completed: false
  },
  {
    id: 16,
    title: "Greece Islands Escape",
    type: "Universal",
    bestMonth: "Май–Июнь",
    duration: "3 недели",
    description: "Побег на греческие острова. Санторини с закатом, которого не забыть, гламурный Миконос, дикий Крит с ущельем Самария и Афины — колыбель цивилизации.",
    placeIds: [47, 48, 49, 50],
    completed: false
  }
];
