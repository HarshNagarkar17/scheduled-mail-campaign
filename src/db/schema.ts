import { pgTable, varchar, uuid, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { text } from "drizzle-orm/pg-core";

export const campaingsTable = pgTable("campaings", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name").notNull(),
    description: varchar("description").notNull(),
    userTags: text("user_tags").array().notNull(),
    templateId: uuid("template_id").references(() => templatesTable.id),
    scheduledAt: timestamp("scheduled_at"),
    status: varchar("status").notNull().default("pending"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
})

export const templatesTable = pgTable("templates", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name").notNull(),
    description: varchar("description").notNull(),
    html: text("html").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
})

export const usersTable = pgTable("users", {
    id: uuid("id").primaryKey().defaultRandom(),
    email: varchar("email").notNull().unique(),
    name: varchar("name").notNull(),
    age: integer("age").notNull(),
    occupation: varchar("occupation").notNull(),
    location: varchar("location").notNull(),
    maritalStatus: varchar("marital_status").notNull(),
    gender: varchar("gender").notNull(),
    metaData: jsonb("meta_data").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
})