import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  avatar: text("avatar"),
});

export const complianceObligations = pgTable("compliance_obligations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  task: text("task").notNull(),
  act: text("act").notNull(),
  entity: text("entity").notNull(),
  ownerId: varchar("owner_id").notNull().references(() => users.id),
  dueDate: timestamp("due_date").notNull(),
  status: text("status").notNull(), // 'pending', 'submitted', 'overdue', 'approved'
  progress: integer("progress").notNull().default(0), // 0-100
  frequency: text("frequency").notNull(), // 'monthly', 'quarterly', 'annual'
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertComplianceObligationSchema = createInsertSchema(complianceObligations).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertComplianceObligation = z.infer<typeof insertComplianceObligationSchema>;
export type ComplianceObligation = typeof complianceObligations.$inferSelect;

export type ComplianceObligationWithOwner = ComplianceObligation & {
  owner: User;
};
