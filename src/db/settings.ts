import { eq } from 'drizzle-orm';
import { db } from './index';
import { siteSettings } from './schema';

export async function getSiteSetting(id: string) {
  const result = await db.select().from(siteSettings).where(eq(siteSettings.id, id));
  if (result.length > 0) {
    return result[0].data;
  }
  return null;
}

export async function setSiteSetting(id: string, data: any) {
  const existing = await getSiteSetting(id);
  if (existing) {
    await db.update(siteSettings).set({ data, updatedAt: new Date() }).where(eq(siteSettings.id, id));
  } else {
    await db.insert(siteSettings).values({ id, data });
  }
  return data;
}
