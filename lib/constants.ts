export const ALLERGENS = {
  "1": "Obilniny obsahujúce lepok",
  "2": "Kôrovce",
  "3": "Vajcia",
  "4": "Ryby",
  "5": "Arašidy",
  "6": "Sójové zrná",
  "7": "Mlieko",
  "8": "Orechy",
  "9": "Zeler",
  "10": "Horčica",
  "11": "Sezam",
  "12": "Oxid siričitý a siričitany",
  "13": "Vlčí bôb",
  "14": "Mäkkýše",
} as const;

export const ORDER_STATUS_LABELS = {
  NEW: "Nová",
  ACCEPTED: "Prijatá",
  PREPARING: "Pripravuje sa",
  READY_FOR_PICKUP: "Pripravená na odber",
  OUT_FOR_DELIVERY: "Na ceste",
  COMPLETED: "Dokončená",
  CANCELLED: "Zrušená",
  REJECTED: "Odmietnutá",
} as const;

export const PAYMENT_METHOD_LABELS = {
  CASH: "Hotovosť",
  CARD_ON_DELIVERY: "Kartou pri prevzatí",
  ONLINE_CARD: "Online kartou",
} as const;

export const ORDER_TYPE_LABELS = {
  PICKUP: "Osobný odber",
  DELIVERY: "Rozvoz",
} as const;

export const STATION_LABELS = {
  KITCHEN: "Kuchyňa",
  PIZZA: "Pizzeria",
  BAR: "Bar",
  DELIVERY: "Rozvoz",
} as const;

export const NAVIGATION_LINKS = [
  { href: "/", label: "Domov" },
  { href: "/denne-menu", label: "Denné menu" },
  { href: "/menu", label: "Menu" },
  { href: "/pizza", label: "Pizza" },
  { href: "/objednat", label: "Objednať" },
  { href: "/rezervacia", label: "Rezervácia" },
  { href: "/kontakt", label: "Kontakt" },
];

export const ADMIN_NAVIGATION_LINKS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/objednavky", label: "Objednávky" },
  { href: "/admin/jedla", label: "Jedlá" },
  { href: "/admin/denne-menu", label: "Denné menu" },
  { href: "/admin/rezervacie", label: "Rezervácie" },
  { href: "/admin/rozvozove-zony", label: "Rozvozové zóny" },
  { href: "/kuchyna", label: "Kuchyňa" },
  { href: "/rozvoz", label: "Rozvoz" },
];
