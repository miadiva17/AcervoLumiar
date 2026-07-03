import { pgTable, text, serial, timestamp, integer } from "drizzle-orm/pg-core";
import { booksTable } from "./books";

export const loansTable = pgTable("loans", {
  id: serial("id").primaryKey(),
  book_id: integer("book_id").notNull().references(() => booksTable.id, { onDelete: "restrict" }),
  borrower_name: text("borrower_name").notNull(),
  borrower_class: text("borrower_class"),
  loan_date: timestamp("loan_date").notNull().defaultNow(),
  due_date: timestamp("due_date").notNull(),
  returned_at: timestamp("returned_at"),
  notes: text("notes"),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

export type Loan = typeof loansTable.$inferSelect;
