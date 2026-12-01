CREATE EXTENSION IF NOT EXISTS btree_gist;--> statement-breakpoint
ALTER TABLE "bookings"
  ADD COLUMN "staff_id" uuid REFERENCES "public"."staff"("id") ON DELETE restrict ON UPDATE no action,
  ADD COLUMN "slot_start" timestamp with time zone,
  ADD COLUMN "slot_end" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "bookings"
  ADD CONSTRAINT "bookings_slot_order_chk"
  CHECK ("slot_start" IS NULL OR "slot_end" IS NULL OR "slot_end" > "slot_start");--> statement-breakpoint
ALTER TABLE "bookings"
  ADD CONSTRAINT "bookings_no_overlap"
  EXCLUDE USING gist (
    "staff_id" WITH =,
    tstzrange("slot_start", "slot_end", '[)') WITH &&
  )
  WHERE (
    "status" <> 'cancelled'
    AND "staff_id" IS NOT NULL
    AND "slot_start" IS NOT NULL
    AND "slot_end" IS NOT NULL
  );--> statement-breakpoint
CREATE INDEX "bookings_staff_slot_idx" ON "bookings" USING btree ("staff_id", "slot_start") WHERE ("status" <> 'cancelled');--> statement-breakpoint
CREATE INDEX "bookings_slot_status_idx" ON "bookings" USING btree ("slot_start", "status");--> statement-breakpoint
CREATE INDEX "bookings_service_status_idx" ON "bookings" USING btree ("service_id", "status");
