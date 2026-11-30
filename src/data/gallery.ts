export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'paint' | 'ppf' | 'interior' | 'macro';
  categoryLabel: string;
  image: string;
  description: string;
  vehicle: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Комплекс керамики и восстановительной полировки",
    category: "paint",
    categoryLabel: "Полировка и керамика",
    image: "./images/hero-porsche.jpg",
    vehicle: "Porsche 911 GT3 RS",
    description: "Многоступенчатая полировка кузова с удалением рисок и нанесением 3 слоёв керамического покрытия 9H."
  },
  {
    id: "gal-2",
    title: "Тотальная оклейка полиуретановой плёнкой PPF",
    category: "ppf",
    categoryLabel: "Антигравийная защита",
    image: "./images/ppf-wrapping.jpg",
    vehicle: "Mercedes-AMG GT",
    description: "Полная защита кузова глянцевым полиуретаном толщиной 200 микрон с подворотом всех краёв."
  },
  {
    id: "gal-3",
    title: "Нанесение кварцевого нанопокрытия",
    category: "paint",
    categoryLabel: "Керамика",
    image: "./images/ceramic-coating.jpg",
    vehicle: "Porsche 911 Carrera",
    description: "Нанесение гидрофобного керамического слоя с зеркальным оптическим блеском."
  },
  {
    id: "gal-4",
    title: "Очистка и керамическая защита дисков и суппортов",
    category: "macro",
    categoryLabel: "Детализация",
    image: "./images/macro-wheel.jpg",
    vehicle: "BMW M8 Competition",
    description: "Глубокая очистка кованых дисков и обработка термостойким кварцевым составом 1000°C."
  },
  {
    id: "gal-5",
    title: "Прецизионная полировка под контрольным светом",
    category: "paint",
    categoryLabel: "Полировка",
    image: "./images/detailing-polishing.jpg",
    vehicle: "Audi RS6 Avant",
    description: "Антиголограммная полировка эксцентриковой машинкой под линейным теплым LED-спектром."
  },
  {
    id: "gal-6",
    title: "Реставрация и керамика салона из кожи Nappa",
    category: "interior",
    categoryLabel: "Интерьер",
    image: "./images/interior-detailing.jpg",
    vehicle: "Porsche Panamera Turbo",
    description: "Деликатная химчистка, увлажнение кожи органическими бальзамами и гидрофобный барьер."
  },
  {
    id: "gal-7",
    title: "Шлифовка, полировка и бронирование оптики",
    category: "macro",
    categoryLabel: "Оптика",
    image: "./images/macro-headlight.jpg",
    vehicle: "Mercedes-Benz S-Class",
    description: "Устранение микросколов с фар и консервация оптическим полиуретаном с UV-фильтром."
  },
  {
    id: "gal-8",
    title: "Финишная инспекция в студийном боксе",
    category: "all",
    categoryLabel: "Студия ZEUS",
    image: "./images/studio-interior.jpg",
    vehicle: "ZEUS Studio Bay",
    description: "Идеальная чистота рабочего пространства, хирургический свет и контроль каждого квадратного сантиметра."
  },
  {
    id: "gal-9",
    title: "Готовый автомобиль после полного цикла детейлинга",
    category: "all",
    categoryLabel: "Финальный результат",
    image: "./images/final-hero-car.jpg",
    vehicle: "Mercedes-AMG GT Black Series",
    description: "Безупречный глубокий цвет, гидрофобный барьер и защита всех внешних элементов."
  }
];
