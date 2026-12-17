export const EVENT = {
  brand: "Rami ZeeZ",
  name: "Hook & Loop",
  tagline: "A cozy evening of crochet & acoustic tunes",
  date: "2026-12-22",
  dateLabel: "Tuesday, 22nd December 2026",
  dateShort: "22 Dec",
  dayLabel: "Tuesday",
  startsAt: "2026-12-22T16:00:00+05:00",
  timeLabel: "4:00 PM – 6:00 PM",
  locationLabel: "L'espresso, Islamabad",
  // Limited seating at the café.
  totalSlots: 20,
  // Early-bird pricing runs to the end of 20 Dec in Pakistan; after that the
  // regular price applies, enforced server-side in lib/pricing.ts.
  earlyBirdEndsAt: "2026-12-21T00:00:00+05:00",
  earlyBirdLabel: "20th December",
  earlyBirdShort: "20 Dec",
  regularFromLabel: "21st December",
  regularFromShort: "21 Dec",
  metaBlurb:
    "Two hours of crochet and live acoustic sets, kit provided, with a drink of your choice in hand.",
  whatsappBusinessNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER || "923397777234",
  whatsappBusinessDisplay: "+92 339 7777 234",
};

/**
 * The sittings guests can book. There's only one this time, so the booking
 * flow skips the picker and selects it for them.
 */
export const SHOW_TIMES = [
  {
    id: "main",
    label: "4:00 PM – 6:00 PM",
    emoji: "🧶",
    note: "One sitting, 20 seats",
    capacity: 20,
  },
] as const;

export type ShowTimeId = (typeof SHOW_TIMES)[number]["id"];

export const SHOW_TIME_IDS = SHOW_TIMES.map((s) => s.id) as [
  ShowTimeId,
  ...ShowTimeId[],
];

// Widened from the tuple, so the length check below isn't a literal comparison.
const ALL_SESSIONS: readonly (typeof SHOW_TIMES)[number][] = SHOW_TIMES;

/** Set when there's nothing to pick, so the booking flow can skip the step. */
export const SINGLE_SESSION = ALL_SESSIONS.length === 1 ? ALL_SESSIONS[0] : null;

/** Falls back to the stored value so bookings from past events still read. */
export function showTimeLabel(id: string | null | undefined) {
  return SHOW_TIMES.find((s) => s.id === id)?.label ?? id ?? "—";
}

export function showTimeNote(id: string | null | undefined) {
  return SHOW_TIMES.find((s) => s.id === id)?.note ?? "";
}

/** "4:00 PM – 6:00 PM — One sitting", for confirmations and WhatsApp. */
export function showTimeFull(id: string | null | undefined) {
  const show = SHOW_TIMES.find((s) => s.id === id);
  return show ? `${show.label} — ${show.note}` : (id ?? "—");
}

/** What the ticket covers, beyond the seat. */
export const INCLUDED = [
  { emoji: "🧶", label: "Crochet kit provided" },
  { emoji: "☕", label: "Drink of your choice" },
  { emoji: "🎸", label: "Live acoustic set" },
] as const;

export type GroupType = "single" | "duo" | "couple";

export const PRICING_TIERS = {
  earlyBird: { single: 2000, duo: 4000, couple: 4000 },
  regular: { single: 2200, duo: 4400, couple: 4400 },
} as const;

export function isEarlyBird(at: Date | string | number = Date.now()) {
  return new Date(at).getTime() < new Date(EVENT.earlyBirdEndsAt).getTime();
}

/** Prices as they stand at `at` — early-bird before the cutoff, regular after. */
export function pricing(at: Date | string | number = Date.now()) {
  return isEarlyBird(at) ? PRICING_TIERS.earlyBird : PRICING_TIERS.regular;
}

export const GROUP_MEME: Record<GroupType, { emoji: string; title: string }> = {
  single: {
    emoji: "👤",
    title: "Solo Traveller",
  },
  duo: {
    emoji: "👬",
    title: "Dosti Squad",
  },
  couple: {
    emoji: "❤️",
    title: "Couple Goals",
  },
};

export const FUN_QUESTIONS = [
  { key: "saysSorryFirst", emoji: "❤️", label: "Who says “Sorry” first?" },
  { key: "startsArguments", emoji: "😂", label: "Who starts the arguments?" },
  { key: "teaOrCoffee", emoji: "☕", label: "Tea or Coffee?" },
  { key: "favoriteSong", emoji: "🎤", label: "Your current favorite song?" },
  { key: "comfortFood", emoji: "🍕", label: "Favorite comfort food?" },
  { key: "movieOrNetflix", emoji: "🎬", label: "Movie or Netflix?" },
  { key: "repliesLate", emoji: "😴", label: "Who replies late?" },
] as const;

export const PAYMENT_METHODS = [
  "Bank Transfer",
  "Easypaisa",
  "JazzCash",
  "Nayapay",
] as const;

export const RELATIONSHIP_DURATIONS = [
  "Less than 6 Months",
  "6-12 Months",
  "1-3 Years",
  "3+ Years",
] as const;

export const BADGES = {
  earlyBird: { emoji: "💜", label: "Early Bird" },
  coffeeLover: { emoji: "☕", label: "Coffee Lover" },
  maker: { emoji: "🧶", label: "Maker" },
  coupleGoals: { emoji: "❤️", label: "Couple Goals" },
  quizChampion: { emoji: "👑", label: "Quiz Champion" },
};
