import { pricingFor, type GroupType } from "./constants";

/**
 * What this booking costs. The pickup point sets the rate, so the server
 * recomputes it from the stored pickup rather than trusting the form.
 */
export function computeTicket(
  groupType: GroupType,
  numParticipants: number,
  pickup: string | null | undefined
) {
  const tier = pricingFor(pickup);

  if (groupType === "couple") {
    return { ticketType: "Couple Pass", amount: tier.couple };
  }
  if (groupType === "duo") {
    return { ticketType: "Duo Pass", amount: tier.duo };
  }
  void numParticipants;
  return { ticketType: "Single Pass", amount: tier.single };
}
