import { pgTable, text, jsonb, timestamp } from 'drizzle-orm/pg-core';

export const flowSchema = pgTable('flows', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  nodes: jsonb('nodes').notNull(),
  edges: jsonb('edges').notNull(),
  viewport: jsonb("viewport").notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
