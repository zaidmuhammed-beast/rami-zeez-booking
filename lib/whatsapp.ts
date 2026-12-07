import { EVENT, INCLUDED, showTimeFull } from "./constants";
import type { Booking } from "./types";

function toWaNumber(raw: string) {
  return raw.replace(/[^\d]/g, "");
}

export function buildWaLink(phone: string, message: string) {
  const number = toWaNumber(phone);
  const text = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${text}`;
}

export function customerToBusinessLink(
  booking: Pick<Booking, "booking_ref" | "primary_name" | "ticket_type" | "show_time">
) {
  const message = `Hi ${EVENT.brand}! 👋 I just booked my spot for ${EVENT.name}.\n\nName: ${booking.primary_name}\nBooking Ref: ${booking.booking_ref}\nPickup: ${showTimeFull(booking.show_time)}\nTicket: ${booking.ticket_type}\n\nHere's my payment screenshot for confirmation!`;
  return buildWaLink(EVENT.whatsappBusinessNumber, message);
}

export function confirmationTemplate(booking: Booking) {
  return `🏔 Welcome to ${EVENT.name} — ${EVENT.tagline}!

Your booking has been confirmed.
📅 Dates: ${EVENT.dateLabel}
🚌 Your pickup: ${showTimeFull(booking.show_time)}
📍 Where: ${EVENT.locationLabel}
🎟 Ticket Type: ${booking.ticket_type}

Included:
${INCLUDED.map((i) => `${i.emoji} ${i.label}`).join("\n")}

Bring:
🪪 Your CNIC
🧥 Warm clothes — it's December up there
🎉 Good Vibes

See you there! 💜

Booking Ref: ${booking.booking_ref}`;
}

export function adminToCustomerLink(booking: Booking) {
  const target = booking.primary_whatsapp || booking.primary_phone;
  return buildWaLink(target, confirmationTemplate(booking));
}

export function businessChatLink(prefill?: string) {
  return buildWaLink(
    EVENT.whatsappBusinessNumber,
    prefill || `Hi ${EVENT.brand}! I have a question about ${EVENT.name} 🏔`
  );
}
