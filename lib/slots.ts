import { supabaseAdmin, isSupabaseAdminConfigured } from "./supabase-admin";
import { EVENT, SHOW_TIMES, type ShowTimeId } from "./constants";

type BookedRow = { num_participants: number; show_time: string | null };

export type ShowAvailability = {
  id: ShowTimeId;
  label: string;
  emoji: string;
  note: string;
  capacity: number;
  taken: number;
  remaining: number;
  soldOut: boolean;
};

async function fetchBookedRows(): Promise<BookedRow[] | null> {
  if (!isSupabaseAdminConfigured || !supabaseAdmin) return null;

  const { data, error } = await supabaseAdmin
    .from("bookings")
    .select("num_participants, show_time");

  if (error || !data) return null;
  return data as BookedRow[];
}

function seatsTaken(rows: BookedRow[], showTime?: string) {
  return rows
    .filter((row) => (showTime ? row.show_time === showTime : true))
    .reduce((sum, row) => sum + row.num_participants, 0);
}

/** Seats taken across the whole trip. */
export async function getSlotAvailability() {
  const total = EVENT.totalSlots;
  const rows = await fetchBookedRows();
  if (!rows) return { taken: 0, total };

  return { taken: seatsTaken(rows), total };
}

/**
 * Seats left at each pickup point. The bus is the real limit, so a pickup
 * never offers more than the trip has left, whatever its own capacity says.
 */
export async function getShowAvailability(): Promise<ShowAvailability[]> {
  const rows = (await fetchBookedRows()) || [];
  const tripRemaining = Math.max(0, EVENT.totalSlots - seatsTaken(rows));

  return SHOW_TIMES.map((show) => {
    const taken = seatsTaken(rows, show.id);
    const remaining = Math.min(
      Math.max(0, show.capacity - taken),
      tripRemaining
    );

    return {
      id: show.id,
      label: show.label,
      emoji: show.emoji,
      note: show.note,
      capacity: Math.min(show.capacity, EVENT.totalSlots),
      taken,
      remaining,
      soldOut: remaining <= 0,
    };
  });
}

/** Server-side guard: can the trip still take that many seats? */
export async function canSeat(showTime: string, seats: number) {
  const shows = await getShowAvailability();
  const show = shows.find((s) => s.id === showTime);
  if (!show) return { ok: false as const, reason: "Unknown pickup point." };
  if (show.remaining < seats) {
    return {
      ok: false as const,
      reason:
        show.remaining === 0
          ? "The trip is full — message us and we'll tell you if a seat frees up."
          : `Only ${show.remaining} seat${
              show.remaining === 1 ? "" : "s"
            } left on the trip.`,
    };
  }
  return { ok: true as const };
}
