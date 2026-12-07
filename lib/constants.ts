export const EVENT = {
  brand: "Rami ZeeZ",
  name: "Kashmir Tour",
  tagline: "Four days through Neelum Valley",
  // The trip runs 17–20 Dec; `date` is day one, `endDate` keeps it off the
  // "past events" pile until it's actually over.
  date: "2026-12-17",
  endDate: "2026-12-20",
  dateLabel: "17–20 December 2026",
  dateShort: "17–20 Dec",
  dayLabel: "Four days",
  // Countdown runs to the Lahore departure.
  startsAt: "2026-12-17T21:00:00+05:00",
  timeLabel: "Departs 9:00 PM, 17 Dec",
  locationLabel: "Neelum Valley, AJK",
  // Seats on the trip, shared across both pickup points.
  totalSlots: 40,
  // Cosmetic badge only — there's no early-bird price on this one.
  earlyBirdCutoff: "2026-12-10",
  metaBlurb:
    "Muzaffarabad, Kutton, Keran, Sharda, Kel and Arangkel, with bedazzling, canvas painting, board games, a movie night and sky lanterns along the way.",
  whatsappBusinessNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_BUSINESS_NUMBER || "923397777234",
  whatsappBusinessDisplay: "+92 339 7777 234",
};

/**
 * Where guests board. Seats are capped by the trip rather than the pickup
 * point, so both carry the full count and lib/slots.ts enforces the total.
 */
export const SHOW_TIMES = [
  {
    id: "lahore",
    label: "Lahore",
    emoji: "🚌",
    note: "17 Dec, 9:00 PM",
    capacity: 40,
  },
  {
    id: "islamabad",
    label: "Islamabad",
    emoji: "🚐",
    note: "18 Dec, around 5:00 AM",
    capacity: 40,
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

/** "Lahore — 17 Dec, 9:00 PM", for confirmations and WhatsApp. */
export function showTimeFull(id: string | null | undefined) {
  const show = SHOW_TIMES.find((s) => s.id === id);
  return show ? `${show.label} — ${show.note}` : (id ?? "—");
}

/** Where the bus goes, in order. */
export const ROUTE = [
  "Murree Expressway",
  "Kohala",
  "AJK",
  "Muzaffarabad",
  "Patikka Waterfall",
  "Kutton",
  "Keran",
  "Dowarian",
  "Sharda",
  "Kel",
  "Arangkel",
  "Dhani Waterfall",
] as const;

/** What the pass covers, beyond the seat. */
export const INCLUDED = [
  { emoji: "🍳", label: "3 breakfasts" },
  { emoji: "🍽", label: "2 dinners" },
  { emoji: "☕", label: "Refreshments on the bus" },
] as const;

/** What we run on the way — the Rami ZeeZ bit of the trip. */
export const EXPERIENCE = [
  { emoji: "💎", label: "Bedazzling" },
  { emoji: "🎨", label: "Canvas Painting" },
  { emoji: "💌", label: "Heart to Heart" },
  { emoji: "🎲", label: "Board Games" },
  { emoji: "🎬", label: "Movie Night" },
  { emoji: "🪩", label: "Social Music Night" },
  { emoji: "🏮", label: "Sky Lanterns" },
] as const;

export type GroupType = "single" | "duo" | "couple";

/**
 * Prices depend on where you board — the Islamabad pickup skips the first
 * leg, so it's cheaper. A duo is two single seats; a couple pays the
 * couple rate.
 */
export const PRICING: Record<ShowTimeId, Record<GroupType, number>> = {
  lahore: { single: 22500, duo: 45000, couple: 53000 },
  islamabad: { single: 20000, duo: 40000, couple: 49000 },
};

/** What a pass costs from a given pickup. Unknown pickup falls back to Lahore. */
export function pricingFor(pickup: string | null | undefined) {
  return PRICING[(pickup as ShowTimeId) ?? "lahore"] ?? PRICING.lahore;
}

/** Cheapest seat on the trip, for "from PKR …" copy. */
export const LOWEST_PRICE = Math.min(
  ...Object.values(PRICING).map((tier) => tier.single)
);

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
  explorer: { emoji: "🏔", label: "Explorer" },
  coupleGoals: { emoji: "❤️", label: "Couple Goals" },
  quizChampion: { emoji: "👑", label: "Quiz Champion" },
};
