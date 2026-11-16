CREATE TYPE "public"."status" AS ENUM('PENDING', 'DONE');--> statement-breakpoint
CREATE TYPE "public"."event_type" AS ENUM('user.created');--> statement-breakpoint

CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar NOT NULL,
	"email" varchar(64) NOT NULL,
	"confirmed" boolean DEFAULT false NOT NULL,
	"password" varchar(25) NOT NULL,
	"status" "status" NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "outbox" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"aggregate_id" uuid NOT NULL,
	"version" integer NOT NULL,
	"type" "event_type" NOT NULL,
	"payload" jsonb NOT NULL,
	"status" "status" DEFAULT 'PENDING',
	"created_at" timestamp with time zone DEFAULT now()
);
