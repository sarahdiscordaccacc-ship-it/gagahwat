import { pgTable, serial, text, numeric, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const accountsTable = pgTable("accounts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  tier: text("tier").notNull().default("common"),
  features: text("features").array().notNull().default([]),
  sold: boolean("sold").notNull().default(false),
  memberSince: text("member_since"),
  imageUrl: text("image_url"),
  imageUrls: text("image_urls").array().notNull().default([]),
  badges: text("badges").array().notNull().default([]),
  tag: text("tag"),
  tagColor: text("tag_color"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAccountSchema = createInsertSchema(accountsTable).omit({ id: true, createdAt: true });
export type InsertAccount = z.infer<typeof insertAccountSchema>;
export type Account = typeof accountsTable.$inferSelect;
