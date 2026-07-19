import { pgTable, text, timestamp, boolean, integer } from "drizzle-orm/pg-core";

export const auditLogs = pgTable('audit_logs', {
  id: text('id').primaryKey().$defaultFn(() => crypto.randomUUID()),
  requestId: text('request_id').notNull(),
  event: text('event').notNull(),
  durationMs: integer('duration_ms'),
  region: text('region'),
  modelUsed: text('model_used'),
  documentGenerated: boolean('document_generated'),
  success: boolean('success').notNull(),
  errorMessage: text('error_message'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
