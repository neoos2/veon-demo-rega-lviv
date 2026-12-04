// Facts: veon/client.json only. Phones: tel value + display format «098 444 12 40».
export const phones = [
  { tel: "+380984441240", show: "098 444 12 40" },
  { tel: "+380979568617", show: "097 956 86 17" },
  { tel: "+380322902606", show: "032 290 26 06" },
] as const;
export const mainPhone = phones[0];
export const telegram = "https://t.me/regaschool";
export const email = "rega.drivingschool@gmail.com";
export const legal = "ФОП Рега Т. П.";
export const places = [
  { n: "1", street: "вул. Стрийська, 199", note: "територія стадіону «Арена Львів»", zip: "79031", map: "Стрийська 199 Львів" },
  { n: "2", street: "вул. Єрошенка, 28", note: "", zip: "79039", map: "Єрошенка 28 Львів" },
];
export const startPoints = ["Шувар", "Південний", "Новий Львів", "Арена Львів", "Липинського", "Фабрік", "King Cross", "Victoria Gardens", "Аквапарк", "Чорновола"];
export const socials = [
  { name: "Facebook", url: "https://www.facebook.com/rega.lviv/" },
  { name: "Instagram", url: "https://www.instagram.com/rega_school/" },
  { name: "YouTube", url: "https://www.youtube.com/@rega.school" },
  { name: "TikTok", url: "https://www.tiktok.com/@rega_driving_school" },
  { name: "Telegram", url: "https://t.me/regaschool" },
];
export interface Program { name: string; format: string; hours: string; unit: string; }
export interface Start { id: string; label: string; lead: string; programs: Program[]; next: string; }
export const starts: Start[] = [
  { id: "none", label: "Без посвідчення", lead: "Теорія в групі чи онлайн і практика на майданчику та в місті.", next: "Основний курс",
    programs: [{ name: "Початковий курс + категорія Б «Start level»", format: "Теорія в групі чи онлайн + практика. Авто з АКПП або МКПП", hours: "40", unit: "год практики" }] },
  { id: "licence", label: "Є права", lead: "Для водіїв з посвідченням, які хочуть почуватися впевненіше.", next: "Level 1",
    programs: [
      { name: "Початковий курс", format: "Для водіїв без досвіду керування. Від 8 занять", hours: "16", unit: "год" },
      { name: "Основний курс", format: "Для водіїв з невеликим досвідом. Від 5 занять", hours: "10", unit: "год" },
      { name: "Тренінг «Парковка та маневрування»", format: "Групове заняття до 5 авто, на авто клієнта", hours: "1,5", unit: "год" },
      { name: "Зимовий курс", format: "3 заняття", hours: "6", unit: "год" },
    ] },
  { id: "mastery", label: "Більше майстерності", lead: "Контраварійна й спортивна підготовка на закритому майданчику.", next: "Карпатське кільце",
    programs: [
      { name: "Професійний курс, Level 1", format: "Контраварійна підготовка. 3 заняття", hours: "4,5", unit: "год" },
      { name: "Професійний курс, Level 2", format: "Для тих, хто завершив Level 1. 3 заняття", hours: "4,5", unit: "год" },
      { name: "Спортивні тренування в міні-групі", format: "Формат «два на два»", hours: "2", unit: "год" },
      { name: "Карпатське кільце", format: "Заняття-подорож, 1 день. Маршрут обирає клієнт", hours: "6", unit: "год" },
    ] },
  { id: "teen", label: "Підліток", lead: "Навчання на закритому майданчику під наглядом досвідченого фахівця.", next: "Початковий курс",
    programs: [{ name: "Junior driving", format: "Підлітковий курс. 5 занять на закритому майданчику", hours: "10", unit: "год" }] },
  { id: "moto", label: "Мотоцикл", lead: "Від першого досвіду до рівня впевненого професіонала.", next: "Мотосекція",
    programs: [
      { name: "Початковий мотокурс", format: "5 занять по 2 год. Відкриття категорії A", hours: "10", unit: "год" },
      { name: "Moto city", format: "1 заняття в міському трафіку з радіозв’язком", hours: "2", unit: "год" },
      { name: "Професійний мотокурс", format: "3 заняття", hours: "4,5", unit: "год" },
    ] },
];
