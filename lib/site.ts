export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Chef", href: "#chef" },
  { label: "Menu", href: "#menu" },
  { label: "Contact", href: "#contact" },
];

export type Dish = {
  name: string;
  note: string;
  price: string;
  tag: "nigiri" | "maki" | "grill" | "small";
};

export const dishes: Dish[] = [
  { name: "Otoro nigiri", note: "fatty bluefin, aged soy", price: "180", tag: "nigiri" },
  { name: "Hamachi nigiri", note: "yellowtail, yuzu kosho", price: "120", tag: "nigiri" },
  { name: "Hotate nigiri", note: "Hokkaido scallop, sea salt", price: "130", tag: "nigiri" },
  { name: "Ebi nigiri", note: "sweet prawn, shiso", price: "95", tag: "nigiri" },
  { name: "Hush roll", note: "salmon, avocado, toasted sesame", price: "210", tag: "maki" },
  { name: "Spicy tuna maki", note: "chilli oil, spring onion", price: "165", tag: "maki" },
  { name: "Yuzu maki", note: "sea bream, yuzu, cucumber", price: "175", tag: "maki" },
  { name: "Kappa maki", note: "cucumber, sesame, nori", price: "85", tag: "maki" },
  { name: "Bincho salmon", note: "charcoal grilled, citrus salt", price: "240", tag: "grill" },
  { name: "Miso black cod", note: "48-hour marinade", price: "290", tag: "grill" },
  { name: "Chicken tsukune", note: "skewer, cured yolk", price: "140", tag: "grill" },
  { name: "Edamame", note: "sea salt, shichimi", price: "55", tag: "small" },
  { name: "Miso soup", note: "wakame, tofu, dashi", price: "45", tag: "small" },
  { name: "Wakame salad", note: "sesame dressing", price: "65", tag: "small" },
];

export const hours = [
  { day: "Tuesday — Thursday", time: "12:00 — 23:30" },
  { day: "Friday — Saturday", time: "12:00 — 00:30" },
  { day: "Sunday", time: "13:00 — 23:00" },
  { day: "Monday", time: "Closed" },
];
