ALTER TABLE "testimonials" ADD COLUMN "source_url" varchar(500);--> statement-breakpoint
ALTER TABLE "testimonials" ADD COLUMN "reviewed_at" date;--> statement-breakpoint
ALTER TABLE "testimonials" ADD COLUMN "service_id" uuid;--> statement-breakpoint
ALTER TABLE "testimonials" ADD COLUMN "is_featured" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_service_id_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
UPDATE "testimonials" SET "is_active" = false, "is_featured" = false WHERE lower(trim(coalesce("source", ''))) = 'contoh demo';