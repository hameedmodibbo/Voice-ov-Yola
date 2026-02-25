import { pgTable, text, serial, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  releaseDate: text("release_date").notNull(),
  coverImg: text("cover_img").notNull(),
  description: text("description").notNull(),
  links: jsonb("links").$type<{
    spotify?: string;
    apple?: string;
    youtube?: string;
    yt_video?: string;
    audiomack?: string;
    boomplay?: string;
  }>().notNull(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({ id: true });

export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
