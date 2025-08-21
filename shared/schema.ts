import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, jsonb, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const recipes = pgTable("recipes", {
  id: serial("id").primaryKey(),
  cuisine: varchar("cuisine", { length: 100 }),
  title: varchar("title", { length: 255 }).notNull(),
  rating: real("rating"),
  prep_time: integer("prep_time"),
  cook_time: integer("cook_time"),
  total_time: integer("total_time"),
  description: text("description"),
  nutrients: jsonb("nutrients"),
  serves: varchar("serves", { length: 50 }),
});

export const insertRecipeSchema = createInsertSchema(recipes).omit({
  id: true,
});

export type InsertRecipe = z.infer<typeof insertRecipeSchema>;
export type Recipe = typeof recipes.$inferSelect;

// Keep existing user schema
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
