/**
 * Конфигурация студии ZEUS DETAILING
 * Все контактные данные и ссылки централизованы в этом файле.
 * Для подключения реального телефона или Telegram достаточно заполнить соответствующие поля.
 */

export interface StudioConfig {
  name: string;
  tagline: string;
  subtagline: string;
  address: {
    street: string;
    full: string;
    city?: string;
    note?: string;
    // Координаты для карты (Клара Цеткин, 53)
    coords: {
      lat: number;
      lng: number;
    };
    routeLinks: {
      yandex: string;
      google: string;
      twoGis: string;
    };
  };
  contacts: {
    phone: string | null; // e.g. "+7 (999) 000-00-00"
    phoneClean: string | null; // e.g. "+79990000000"
    telegram: string | null; // e.g. "zeus_detailing" or "https://t.me/zeus_detailing"
    whatsapp: string | null; // e.g. "https://wa.me/79990000000"
    instagram: string | null; // e.g. "zeus.detailing"
    workingHours: string;
  };
}

export const STUDIO_CONFIG: StudioConfig = {
  name: "ZEUS DETAILING",
  tagline: "ИСКУССТВО СОВЕРШЕНСТВА АВТОМОБИЛЯ",
  subtagline: "Профессиональный детейлинг. Защита. Безупречный внешний вид.",
  address: {
    street: "Клара Цеткин, 53",
    full: "ул. Клара Цеткин, 53",
    note: "Закрытый охраняемый детейлинг-бокс, заезд по предварительной записи",
    coords: {
      // Геолокация (Клара Цеткин 53)
      lat: 55.8239,
      lng: 37.4984,
    },
    routeLinks: {
      yandex: "https://yandex.ru/maps/?text=" + encodeURIComponent("Клара Цеткин, 53"),
      google: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Клара Цеткин, 53"),
      twoGis: "https://2gis.ru/search/" + encodeURIComponent("Клара Цеткин 53"),
    }
  },
  contacts: {
    // Если телефон или мессенджер пока не указаны пользователем, сайт мягко открывает модальное окно онлайн-записи
    phone: null,
    phoneClean: null,
    telegram: null, // "zeus_detailing",
    whatsapp: null,
    instagram: null,
    workingHours: "Ежедневно: 10:00 — 21:00 (по предварительной записи)",
  }
};
