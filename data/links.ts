import { db } from "@/db";
import { links } from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";

export async function getUserLinks(userId: string) {
  return db
    .select()
    .from(links)
    .where(eq(links.userId, userId))
    .orderBy(desc(links.updatedAt));
}

export async function createLink(data: {
  url: string;
  shortCode: string;
  userId: string;
}) {
  return db.insert(links).values({
    url: data.url,
    shortCode: data.shortCode,
    userId: data.userId,
  });
}

export async function updateLink(
  id: number,
  userId: string,
  data: { url: string; shortCode: string },
) {
  return db
    .update(links)
    .set({ url: data.url, shortCode: data.shortCode, updatedAt: new Date() })
    .where(and(eq(links.id, id), eq(links.userId, userId)));
}

export async function deleteLink(id: number, userId: string) {
  return db
    .delete(links)
    .where(and(eq(links.id, id), eq(links.userId, userId)));
}

export async function getLinkByShortCode(shortCode: string) {
  const result = await db
    .select()
    .from(links)
    .where(eq(links.shortCode, shortCode))
    .limit(1);
  return result[0] ?? null;
}
