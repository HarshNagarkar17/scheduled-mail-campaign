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
    tags: text("tags").array().notNull().default([]),
    metaData: jsonb("meta_data").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
})

export const jobsTable = pgTable("jobs", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id").notNull().references(() => usersTable.id),
    templateId: uuid("template_id").notNull().references(() => templatesTable.id),
    campaignId: uuid("campaign_id").references(() => campaingsTable.id),
    status: varchar("status").notNull().default("pending"),
    scheduledAt: timestamp("scheduled_at").notNull(),
    startedAt: timestamp("started_at"),
    completedAt: timestamp("completed_at"),
    error: text("error"),
    attempts: integer("attempts").notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
})