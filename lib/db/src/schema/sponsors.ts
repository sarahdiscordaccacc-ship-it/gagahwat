import { pgTable, serial, text, boolean, timestamp } from "drizzle-orm/pg-core";

export const sponsorsTable = pgTable("sponsors", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  url: text("url").notNull(),
  tagline: text("tagline").notNull(),
  logoUrl: text("logo_url"),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Sponsor = typeof sponsorsTable.$inferSelect;
