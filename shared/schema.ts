import { sql } from "drizzle-orm";
import { pgTable, text, varchar, decimal, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Transaction types
export const transactionTypes = ["income", "expense"] as const;

// Transactions table
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // "income" or "expense"
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  date: timestamp("date").notNull(),
});

export const insertTransactionSchema = createInsertSchema(transactions, {
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/, "Amount must be a valid number"),
  type: z.enum(transactionTypes),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
  date: z.coerce.date(),
}).omit({ id: true });

export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Transaction = typeof transactions.$inferSelect;

// Budget limits table
export const budgets = pgTable("budgets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull().unique(),
  limit: decimal("limit", { precision: 10, scale: 2 }).notNull(),
  period: text("period").notNull().default("monthly"), // "monthly", "yearly"
});

export const insertBudgetSchema = createInsertSchema(budgets, {
  category: z.string().min(1, "Category is required"),
  limit: z.string().regex(/^\d+(\.\d{1,2})?$/, "Limit must be a valid number"),
  period: z.enum(["monthly", "yearly"]).default("monthly"),
}).omit({ id: true });

export type InsertBudget = z.infer<typeof insertBudgetSchema>;
export type Budget = typeof budgets.$inferSelect;

// Predefined categories with icons and colors
export const predefinedCategories = {
  expense: [
    { name: "Food & Dining", icon: "Utensils", color: "chart-1" },
    { name: "Transportation", icon: "Car", color: "chart-2" },
    { name: "Shopping", icon: "ShoppingBag", color: "chart-3" },
    { name: "Entertainment", icon: "Film", color: "chart-4" },
    { name: "Bills & Utilities", icon: "Receipt", color: "chart-5" },
    { name: "Healthcare", icon: "Heart", color: "chart-1" },
    { name: "Education", icon: "GraduationCap", color: "chart-2" },
    { name: "Other Expenses", icon: "MoreHorizontal", color: "chart-3" },
  ],
  income: [
    { name: "Salary", icon: "Briefcase", color: "chart-1" },
    { name: "Freelance", icon: "Laptop", color: "chart-2" },
    { name: "Investments", icon: "TrendingUp", color: "chart-3" },
    { name: "Gifts", icon: "Gift", color: "chart-4" },
    { name: "Other Income", icon: "MoreHorizontal", color: "chart-5" },
  ],
} as const;

export type CategoryConfig = {
  name: string;
  icon: string;
  color: string;
};
