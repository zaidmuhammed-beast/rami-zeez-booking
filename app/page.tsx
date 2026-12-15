import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { Mascot } from "@/components/ui/Mascot";
import { SlotProgress } from "@/components/ui/SlotProgress";
import { PaintBackdrop } from "@/components/landing/PaintBackdrop";
import { Countdown } from "@/components/landing/Countdown";
import { FactCard } from "@/components/landing/FactCard";
import { TicketCard } from "@/components/landing/TicketCard";
import { CookingHero } from "@/components/landing/CookingHero";
import { EventTile } from "@/components/events/EventTile";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { getSlotAvailability, getShowAvailability } from "@/lib/slots";
import { upcomingEvents, pastEvents } from "@/lib/events";
import {
  EVENT,
  EXPERIENCE,
  INCLUDED,
  LOWEST_PRICE,
  PRICING,
  ROUTE,
} from "@/lib/constants";
import { formatPkr } from "@/lib/format";
import { businessChatLink } from "@/lib/whatsapp";

// Keep the seat counts reasonably live without hitting Supabase on every visit.
export const revalidate = 30;

const MARQUEE_WORDS = [
  "NEELUM VALLEY",
  "ARANGKEL",
  "SHARDA",
  "40 SEATS ONLY",
  "17–20 DEC 2026",
];

/** Last word cool, the rest warm — reads as one wordmark for any event name. */
function Wordmark({ name }: { name: string }) {
  const words = name.split(" ");
  const tail = words.pop();
  return (
    <>
      {words.length > 0 && <span className="hue-text">{words.join(" ")} </span>}
      <span className="hue-text-cool">{tail}</span>
    </>
  );
}

export default async function Home() {
  const upcoming = upcomingEvents();
  const past = pastEvents();
  // Everything event-specific below hangs off this: with nothing on sale the
  // page switches to the cooking hero rather than pushing a finished event.
  const onSale = upcoming.find((e) => e.status === "booking_open");
  const inTheWorks = upcoming.filter((e) => e.status !== "booking_open");

  if (!onSale) {
    return (
      <div className="flex-1">
        <SiteHeader />
        <CookingHero />

        {inTheWorks.length > 0 && (
          <section className="mx-auto max-w-5xl px-6 py-10">
            <h2 className="font-display text-sm uppercase tracking-[0.2em] text-rz-cream/50 mb-4">
              On the menu
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {inTheWorks.map((event) => (
                <EventTile key={event.slug} event={event} />
              ))}
            </div>
          </section>
        )}

        {past.length > 0 && (
          <section className="mx-auto max-w-5xl px-6 py-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
              What we&apos;ve thrown
            </h2>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {past.map((event) => (
                <EventTile key={event.slug} event={event} past />
              ))}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-6 pb-20 text-center">
          <GlassCard strong className="relative overflow-hidden p-8 sm:p-10">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-hue-pink via-hue-yellow to-hue-sky"
            />
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
              Don&apos;t miss the next one 🔔
            </h2>
            <p className="text-rz-cream/75 mb-8">
              Seats go fast and we announce here first.
            </p>
            <a
              href={businessChatLink(
                `Hi ${EVENT.brand}! Let me know when your next event drops 🔔`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base"
            >
              🔔 Tell me first
            </a>
          </GlassCard>
        </section>

        <SiteFooter />
      </div>
    );
  }

  const { taken, total } = await getSlotAvailability();
  const pickups = await getShowAvailability();
  const soldOut = taken >= total;

  const facts = [
    { emoji: "📅", label: "Dates", value: onSale.dateLabel, note: EVENT.dayLabel },
    {
      emoji: "🚌",
      label: "Departure",
      value: "9:00 PM, 17 Dec",
      note: "Lahore · Islamabad 5:00 AM",
    },
    { emoji: "📍", label: "Where", value: onSale.locationLabel },
    {
      emoji: "🎟",
      label: "Passes",
      value: `From ${LOWEST_PRICE.toLocaleString("en-PK")} PKR`,
      note: "Islamabad pickup",
    },
  ].filter((f): f is typeof f & { value: string } => Boolean(f.value));

  return (
    <div className="flex-1">
      <SiteHeader />

      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden">
        <PaintBackdrop />

        <div className="relative mx-auto max-w-6xl px-6 pt-14 pb-10 md:pt-20 md:pb-14 grid md:grid-cols-[1.05fr_0.95fr] gap-10 items-center">
          <div className="text-center md:text-left">
            <span className="chip mb-6">
              {onSale.emoji} {EVENT.brand} presents
            </span>

            <h1 className="font-display font-extrabold leading-[1.02] tracking-tight text-4xl sm:text-5xl md:text-6xl">
              <Wordmark name={onSale.name} />
            </h1>

            <p className="mt-4 font-display text-xl sm:text-2xl font-bold text-rz-cream/90">
              {onSale.tagline}
            </p>
            <span
              aria-hidden
              className="animate-brush-in mt-3 block h-1.5 w-40 rounded-full bg-gradient-to-r from-hue-pink via-hue-sky to-hue-mint mx-auto md:mx-0"
            />

            <p className="mt-6 text-lg text-rz-cream/80 max-w-xl mx-auto md:mx-0">
              {onSale.description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/book" className="btn-primary text-base">
                {soldOut ? "🎟 Join the waitlist" : "🎟 Book Your Seat"}
              </Link>
              <a
                href={businessChatLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost text-base"
              >
                💬 Questions? Chat on WhatsApp
              </a>
            </div>

            <p className="mt-5 flex flex-wrap gap-2 justify-center md:justify-start">
              <span className="chip border-hue-mint/50 text-hue-mint">
                {`🎟 Solo ${formatPkr(PRICING.lahore.single)} from Lahore · ${formatPkr(
                  PRICING.islamabad.single
                )} from Islamabad`}
              </span>
              <span className="chip">{`🏔 ${EVENT.totalSlots} seats only`}</span>
            </p>

            <p className="mt-4 text-sm text-rz-cream/60">
              {EVENT.whatsappBusinessDisplay}
            </p>
            <p className="mt-3 text-sm">
              <Link
                href="/events"
                className="text-rz-cream/70 underline underline-offset-4 decoration-white/25 hover:text-rz-cream transition"
              >
                📅 See all upcoming events
              </Link>
            </p>
          </div>

          <div className="flex justify-center">
            <div className="relative">
              <span
                aria-hidden
                className="absolute inset-0 m-auto h-48 w-48 md:h-64 md:w-64 rounded-full bg-gradient-to-br from-hue-pink/40 via-hue-sky/30 to-hue-mint/40 blur-2xl"
              />
              <Mascot
                size={280}
                float
                preload
                className="relative w-44 sm:w-56 md:w-[280px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Event details */}
      <section className="mx-auto max-w-6xl px-6 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map((fact) => (
            <FactCard key={fact.label} {...fact} />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- Countdown + seats */}
      <section className="mx-auto max-w-6xl px-6 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-5">
          <GlassCard className="p-6">
            <p className="text-sm text-rz-cream/70 mb-3">Bus leaves in…</p>
            <Countdown target={EVENT.startsAt} />
          </GlassCard>

          <GlassCard className="p-6 flex flex-col justify-center">
            <SlotProgress taken={taken} total={total} />
            <p className="mt-3 text-xs text-rz-cream/55">
              {`${total} seats on the trip, shared across both pickup points.`}
            </p>
          </GlassCard>
        </div>

        {/* Where you board. Both pickups draw on the same 40 seats. */}
        <div className="mt-5 grid sm:grid-cols-2 gap-4">
          {pickups.map((pickup) => (
            <GlassCard
              key={pickup.id}
              className={`p-6 flex items-center justify-between gap-4 ${
                pickup.soldOut ? "opacity-60" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="font-display text-xl font-extrabold leading-tight">
                  {pickup.emoji} {pickup.label}
                </p>
                <p className="text-sm text-rz-cream/70 mt-1">{pickup.note}</p>
                <p className="text-sm text-rz-cream/90 mt-1">
                  {`Solo ${formatPkr(PRICING[pickup.id].single)} · Couple ${formatPkr(
                    PRICING[pickup.id].couple
                  )}`}
                </p>
              </div>
              <span
                className={`chip text-xs shrink-0 ${
                  pickup.soldOut
                    ? "text-rz-cream/50"
                    : pickup.remaining <= 10
                    ? "border-rz-amber-400/50 text-rz-amber-400"
                    : "border-hue-mint/40 text-hue-mint"
                }`}
              >
                {pickup.soldOut ? "Full" : `${pickup.remaining} seats left`}
              </span>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* -------------------------------------------------------------- Route */}
      <section className="mx-auto max-w-6xl px-6 pb-4">
        <GlassCard className="relative overflow-hidden p-7 sm:p-9">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-hue-sky via-rz-purple-400 to-hue-mint"
          />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
            Where we&apos;re going
          </h2>
          <p className="mt-3 text-center text-rz-cream/70">
            {`${ROUTE.length} stops, Lahore to the top of the valley and back.`}
          </p>

          <ol className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
            {ROUTE.map((stop, i) => (
              <li key={stop} className="flex items-center gap-2">
                <span className="chip gap-2 text-sm">
                  <span className="font-display text-xs font-bold text-rz-amber-400">
                    {i + 1}
                  </span>
                  {stop}
                </span>
                {i < ROUTE.length - 1 && (
                  <span aria-hidden className="text-hue-pink/70">
                    →
                  </span>
                )}
              </li>
            ))}
          </ol>
        </GlassCard>
      </section>

      {/* ------------------------------------------------------------ Marquee */}
      <section
        aria-hidden
        className="overflow-hidden py-4 border-y border-white/10 bg-white/[0.04]"
      >
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {MARQUEE_WORDS.map((word) => (
                <span
                  key={`${copy}-${word}`}
                  className="font-display font-extrabold text-lg sm:text-xl text-rz-cream/45 px-6 whitespace-nowrap"
                >
                  {word}
                  <span className="text-hue-pink"> ●</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------- The experience */}
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
          The Rami ZeeZ Experience
        </h2>
        <p className="mt-3 text-center text-rz-cream/70">
          The valley is the backdrop. This is what we bring with us.
        </p>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {EXPERIENCE.map((item) => (
            <GlassCard
              key={item.label}
              className="p-6 flex flex-col items-center text-center gap-3 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.14]"
            >
              <span className="text-3xl">{item.emoji}</span>
              <p className="font-display font-bold leading-snug">{item.label}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* --------------------------------------------------------- Included */}
      <section className="mx-auto max-w-4xl px-6 pb-4">
        <GlassCard className="relative overflow-hidden p-7 sm:p-9">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-hue-yellow via-hue-coral to-hue-pink"
          />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
            What&apos;s included
          </h2>
          <p className="mt-3 text-center text-rz-cream/70">
            Food on us, both ways.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {INCLUDED.map((item) => (
              <div
                key={item.label}
                className="glass rounded-2xl p-5 flex items-center gap-3 sm:flex-col sm:text-center"
              >
                <span className="text-3xl">{item.emoji}</span>
                <p className="font-display font-bold leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* ------------------------------------------------------------ Tickets */}
      <section id="tickets" className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-center">
          Pick your pass
        </h2>
        <p className="mt-3 text-center text-rz-cream/70">
          {`Prices below are from Lahore. Board at Islamabad and it's less — ${EVENT.totalSlots} seats across the trip.`}
        </p>

        <div className="mt-10 grid sm:grid-cols-3 gap-5">
          <TicketCard
            emoji="👤"
            name="Solo"
            seats="1 seat"
            price={PRICING.lahore.single}
            note={`${formatPkr(PRICING.islamabad.single)} from Islamabad`}
            accent="from-hue-sky to-hue-mint"
            perks={[
              "Your seat on the bus, both ways",
              "3 breakfasts, 2 dinners, refreshments",
              `${ROUTE.length} stops up the Neelum Valley`,
            ]}
          />
          <TicketCard
            emoji="👬"
            name="Duo"
            seats="2 seats — two friends"
            price={PRICING.lahore.duo}
            note={`${formatPkr(PRICING.islamabad.duo)} from Islamabad`}
            accent="from-hue-yellow to-hue-mint"
            highlight
            tag="2 × solo"
            perks={[
              "Two seats, booked together",
              "3 breakfasts, 2 dinners, refreshments",
              `${ROUTE.length} stops up the Neelum Valley`,
            ]}
          />
          <TicketCard
            emoji="❤️"
            name="Couple"
            seats="2 seats — a couple"
            price={PRICING.lahore.couple}
            note={`${formatPkr(PRICING.islamabad.couple)} from Islamabad`}
            accent="from-hue-pink to-hue-coral"
            perks={[
              "Two seats, travelling as a pair",
              "3 breakfasts, 2 dinners, refreshments",
              `${ROUTE.length} stops up the Neelum Valley`,
            ]}
          />
        </div>

        <p className="mt-6 text-center text-xs text-rz-cream/50">
          Payment by bank transfer or wallet — upload your screenshot at the end
          of booking and we confirm on WhatsApp.
        </p>
      </section>

      {/* ------------------------------------------------------------ Next up */}
      {inTheWorks.length > 0 && (
        <section className="mx-auto max-w-5xl px-6 pb-12">
          <h2 className="font-display text-sm uppercase tracking-[0.2em] text-rz-cream/50 mb-4 text-center">
            Next up
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {inTheWorks.map((event) => (
              <EventTile key={event.slug} event={event} />
            ))}
          </div>
        </section>
      )}

      {/* ---------------------------------------------------------- Final CTA */}
      <section className="mx-auto max-w-3xl px-6 pb-20 text-center">
        <GlassCard strong className="relative overflow-hidden p-8 sm:p-10">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-hue-sky via-rz-purple-400 to-hue-mint"
          />
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
            {soldOut ? "The bus is full 🙌" : "Grab a seat 🏔"}
          </h2>
          <p className="text-rz-cream/75 mb-8">
            {`${onSale.dateLabel} · ${onSale.timeLabel} · ${onSale.locationLabel}.`}
            {soldOut
              ? " Message us and we'll let you know if one frees up."
              : ` Only ${total} seats, and December fills fast.`}
          </p>
          <Link href="/book" className="btn-primary text-base">
            {soldOut ? "🎟 Join the waitlist" : "🎟 Book Your Seat"}
          </Link>
        </GlassCard>
      </section>

      <SiteFooter />
    </div>
  );
}
