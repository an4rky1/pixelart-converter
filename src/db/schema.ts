import { pgTable, serial, text, timestamp, integer, boolean } from "drizzle-orm/pg-core"
import { relations } from "drizzle-orm"

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
})

export const images = pgTable("images", {
  id: serial("id").primaryKey(),
  originalUrl: text("original_url"),
  originalData: text("original_data"),
  pixelatedUrl: text("pixelated_url"),
  pixelatedData: text("pixelated_data"),
  userId: integer("user_id").references(() => users.id),
  pixelSize: integer("pixel_size").default(8),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
})

export const usersRelations = relations(users, ({ many }) => ({
  images: many(images),
}))

export const imagesRelations = relations(images, ({ one }) => ({
  user: one(users, {
    fields: [images.userId],
    references: [users.id],
  }),
}))
