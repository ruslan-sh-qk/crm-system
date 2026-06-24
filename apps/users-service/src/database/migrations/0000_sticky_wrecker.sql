CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text,
	"email" varchar(64) NOT NULL,
	"confirmed" boolean DEFAULT false,
	"password" varchar(25) NOT NULL
);
