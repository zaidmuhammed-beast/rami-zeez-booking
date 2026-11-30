import { PRICING, type GroupType } from "./constants";

/** The server recomputes this on submit, so the amount is never client-set. */
export function computeTicket(groupType: GroupType, numParticipants: number) {
  if (groupType === "couple") {
    return { ticketType: "Couple Pass", amount: PRICING.couple };
  }
  if (groupType === "duo") {
    return { ticketType: "Duo Pass", amount: PRICING.duo };
  }
  void numParticipants;
  return { ticketType: "Single Pass", amount: PRICING.single };
}
