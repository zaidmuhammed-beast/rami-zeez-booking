-- Free the seat an old booking is still holding at Hook & Loop.
--
-- Bookings aren't tagged by event. lib/slots.ts counts only rows booked
-- against a sitting this event offers ('main'), so the Kashmir tour rows
-- ('lahore' / 'islamabad') are already excluded and are NOT touched here —
-- they stay as the record of that trip.
--
-- What's left is older rows that also used 'main' (the Bedazzle Workshop),
-- booked before Hook & Loop went on sale on 17 Dec 2026. Those are what
-- this clears.
--
-- Run in the Supabase SQL editor: Project > SQL Editor > New query.
-- Deletes cannot be undone — check Database > Backups first.

-- 1. Look before you delete. Run this on its own first: these are the rows
--    that step 3 removes. If anything here is a real Hook & Loop booking,
--    stop and tell me.
select
  booking_ref,
  primary_name,
  show_time,
  num_participants,
  amount,
  status,
  created_at
from bookings
where show_time = 'main'
  and created_at < timestamptz '2026-12-17 00:00:00+05'
order by created_at;

-- 2. referred_by points at bookings.booking_ref, so a newer booking that
--    used one of these as its referral would block the delete. Unlink it.
update bookings
set referred_by = null
where referred_by in (
  select booking_ref
  from bookings
  where show_time = 'main'
    and created_at < timestamptz '2026-12-17 00:00:00+05'
);

-- 3. Remove them.
delete from bookings
where show_time = 'main'
  and created_at < timestamptz '2026-12-17 00:00:00+05';

-- 4. Seats counting toward Hook & Loop's 20. Reads 0 until the first real
--    booking comes in, then matches what the site shows.
select coalesce(sum(num_participants), 0) as seats_taken
from bookings
where show_time = 'main';

-- Payment screenshots for the deleted rows stay in the private
-- `payment-screenshots` bucket. Clear them from Storage in the dashboard
-- if you want them gone too.
