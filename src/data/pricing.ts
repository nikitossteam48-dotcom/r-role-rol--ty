export type CarClassId = 'class1' | 'class2' | 'class3';

export interface CarClassInfo {
  id: CarClassId;
  name: string;
  badge: string;
  examples: string;
  factor: number;
}

export const CAR_CLASSES: CarClassInfo[] = [
  {
    id: 'class1',
    name: 'Класс I',
    badge: 'Спорткупе и седаны',
    examples: 'Porsche 911 / 718, BMW M3/M4/5, Mercedes-Benz C/E-Class, Audi RS5',
    factor: 1.0,
  },
  {
    id: 'class2',
    name: 'Класс II',
    badge: 'Кроссоверы и спортбэки',
    examples: 'Porsche Macan / Panamera, BMW X5/X6, Mercedes-Benz GLE, Audi Q7/Q8',
    factor: 1.2,
  },
  {
    id: 'class3',
    name: 'Класс III',
    badge: 'Премиум SUV и Long',
    examples: 'Porsche Cayenne, Mercedes G-Class / GLS, Range Rover, Rolls-Royce, Bentley',
    factor: 1.45,
  },
];

export interface ServicePrice {
  serviceId: string;
  title: string;
  prices: {
    class1: number;
    class2: number;
    class3: number;
  };
  duration: string;
  warranty: string;
}

export const DETAILED_PRICING: ServicePrice[] = [
  {
    serviceId: "wash",
    title: "Детейлинг-мойка 3-фазная",
    prices: { class1: 5500, class2: 6500, class3: 8000 },
    duration: "2.5–3 часа",
    warranty: "Безупречная чистота"
  },
  {
    serviceId: "polishing",
    title: "Восстановительная полировка кузова",
    prices: { class1: 35000, class2: 42000, class3: 52000 },
    duration: "1–2 дня",
    warranty: "Удаление до 95% микрорисок"
  },
  {
    serviceId: "ceramic",
    title: "Керамическое покрытие 9H (2+1 слоя)",
    prices: { class1: 45000, class2: 55000, class3: 68000 },
    duration: "1–2 дня",
    warranty: "Гарантия блеска и гидрофоба до 24 мес."
  },
  {
    serviceId: "ppf-front",
    title: "Оклейка «Зон риска» плёнкой PPF (200 мкм)",
    prices: { class1: 120000, class2: 140000, class3: 165000 },
    duration: "2–3 дня",
    warranty: "Гарантия на полиуретан 5–10 лет"
  },
  {
    serviceId: "ppf-full",
    title: "Полная оклейка кузова полиуретаном PPF",
    prices: { class1: 260000, class2: 295000, class3: 345000 },
    duration: "3–5 дней",
    warranty: "100% защита от сколов, гарантия до 10 лет"
  },
  {
    serviceId: "interior",
    title: "Комплексная химчистка салона + озонирование",
    prices: { class1: 22000, class2: 26000, class3: 32000 },
    duration: "1 день",
    warranty: "Стерильность и заводской матовый тон"
  },
  {
    serviceId: "leather",
    title: "Керамическая защита и уход за кожей Nappa",
    prices: { class1: 16000, class2: 20000, class3: 25000 },
    duration: "4–6 часов",
    warranty: "Защита от окрашивания и заломов 12 мес."
  },
  {
    serviceId: "headlights",
    title: "Восстановление и бронирование оптики PPF",
    prices: { class1: 12000, class2: 14000, class3: 16000 },
    duration: "3–4 часа",
    warranty: "Защита от сколов и выгорания"
  },
  {
    serviceId: "wheels-glass",
    title: "Антидождь в круг + термокерамика дисков",
    prices: { class1: 18000, class2: 22000, class3: 26000 },
    duration: "4–5 часов",
    warranty: "Гидрофобный эффект до 12 мес."
  }
];

export interface PackageOffer {
  id: string;
  name: string;
  tag: string;
  popular?: boolean;
  description: string;
  features: string[];
  duration: string;
  prices: {
    class1: number;
    class2: number;
    class3: number;
  };
  discountBadge: string;
}

export const PACKAGES: PackageOffer[] = [
  {
    id: "new-car",
    name: "Новый Автомобиль (New Car Protection)",
    tag: "Базовый защитный комплекс",
    description: "Комплексная защита ключевых уязвимых зон нового автомобиля сразу после выезда из салона.",
    features: [
      "Детейлинг-мойка и деконтаминация ЛКП",
      "Оклейка «Зон риска» полиуретаном PPF (капот, бампер, фары, зеркала, стойки)",
      "Нанесение 2 слоев гидрофобной керамики на неоклеенные элементы кузова",
      "Покрытие «Антидождь» на лобовое стекло и переднюю полусферу",
      "Защитная консервация кожи и текстиля салона"
    ],
    duration: "2–3 дня",
    prices: { class1: 155000, class2: 185000, class3: 220000 },
    discountBadge: "Выгода до 25 000 ₽"
  },
  {
    id: "total-protection",
    name: "Total Armor (Абсолютная Защита)",
    tag: "Максимальный бескомпромиссный уровень",
    popular: true,
    description: "Тотальное бронирование всего кузова самозатягивающимся полиуретаном TopCoat и гидрофобная консервация всех поверхностей.",
    features: [
      "Подготовительная финишная полировка кузова перед оклейкой",
      "100% оклейка кузова полиуретановой плёнкой PPF (толщина 200–215 мкм)",
      "Подворот всех краёв без видимых стыков и швов",
      "Керамическое покрытие по плёнке для зеркального глянца и самоочищения",
      "Антидождь на все стёкла автомобиля (включая люк/панораму)",
      "Термокерамика на колёсные диски и тормозные суппорты (1000°C)",
      "Керамика кожи интерьера (защита от окрашивания джинсами)"
    ],
    duration: "4–5 дней",
    prices: { class1: 310000, class2: 355000, class3: 410000 },
    discountBadge: "Выгода до 45 000 ₽"
  },
  {
    id: "revival-gloss",
    name: "Revival & Gloss (Возрождение и Глянец)",
    tag: "Для автомобилей с пробегом",
    description: "Глубокая реставрация внешнего вида, удаление рисок, царапин и глубокая чистка интерьера до состояния нового.",
    features: [
      "Деконтаминация ЛКП синтетической глиной и удаление битума",
      "3-этапная восстановительная полировка с антиголограммной доводкой",
      "Нанесение 3 слоев керамики 9H + гидрофобный TopCoat",
      "Шлифовка, полировка и оклейка бронеплёнкой фар",
      "Глубокая химчистка салона с озонированием и консервацией пластика",
      "Питание и кондиционирование кожи натуральными бальзамами"
    ],
    duration: "2–3 дня",
    prices: { class1: 95000, class2: 115000, class3: 135000 },
    discountBadge: "Выгода до 20 000 ₽"
  }
];
