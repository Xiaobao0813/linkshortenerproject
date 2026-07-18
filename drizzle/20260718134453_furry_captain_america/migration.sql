CREATE TABLE "links" (
	"id" serial PRIMARY KEY,
	"url" text NOT NULL,
	"short_code" text NOT NULL UNIQUE,
	"user_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
