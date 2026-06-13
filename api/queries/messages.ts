import { getDb } from "./connection";
import { messages } from "@db/schema";
import { eq, desc, sql } from "drizzle-orm";

export async function findAllMessages(limit = 50, offset = 0) {
  const db = getDb();
  return db.select().from(messages).orderBy(desc(messages.createdAt)).limit(limit).offset(offset);
}

export async function countMessages() {
  const db = getDb();
  const result = await db.select({ count: sql<number>`count(*)` }).from(messages);
  return result[0]?.count ?? 0;
}

export async function countMessagesToday() {
  const db = getDb();
  const result = await db.select({ count: sql<number>`count(*)` }).from(messages).where(
    sql`DATE(${messages.createdAt}) = CURDATE()`
  );
  return result[0]?.count ?? 0;
}

export async function countMessagesThisWeek() {
  const db = getDb();
  const result = await db.select({ count: sql<number>`count(*)` }).from(messages).where(
    sql`YEARWEEK(${messages.createdAt}, 1) = YEARWEEK(CURDATE(), 1)`
  );
  return result[0]?.count ?? 0;
}

export async function createMessage(data: { name: string; email: string; content: string }) {
  const db = getDb();
  const result = await db.insert(messages).values(data);
  return result;
}

export async function deleteMessage(id: number) {
  const db = getDb();
  return db.delete(messages).where(eq(messages.id, id));
}
