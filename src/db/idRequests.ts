import { eq } from 'drizzle-orm';
import { db } from './index';
import { idRequests } from './schema';
import crypto from 'crypto';

export async function createIdRequest(data: { 
  name: string; 
  email: string; 
  gender: string; 
  year: number;
  role?: string;
  skills?: string;
  description?: string;
}) {
  const id = crypto.randomUUID();
  const result = await db.insert(idRequests).values({
    id,
    name: data.name,
    email: data.email,
    gender: data.gender,
    year: data.year,
    role: data.role || '',
    skills: data.skills || '',
    description: data.description || '',
    status: 'pending'
  }).returning();
  return result[0];
}

export async function getIdRequests() {
  return await db.select().from(idRequests).orderBy(idRequests.createdAt);
}

export async function getIdRequestByToken(token: string) {
  const result = await db.select().from(idRequests).where(eq(idRequests.token, token));
  return result[0];
}

export async function updateIdRequestStatus(id: string, status: string, generateToken: boolean = false) {
  let updateData: any = { status };
  
  if (generateToken && status === 'approved') {
    updateData.token = crypto.randomUUID();
    // 24 hours from now
    const expires = new Date();
    expires.setHours(expires.getHours() + 24);
    updateData.tokenExpiresAt = expires;
  }

  const result = await db.update(idRequests)
    .set(updateData)
    .where(eq(idRequests.id, id))
    .returning();
  return result[0];
}

export async function invalidateIdRequestToken(id: string) {
  const result = await db.update(idRequests)
    .set({ token: null, tokenExpiresAt: null, status: 'completed' })
    .where(eq(idRequests.id, id))
    .returning();
  return result[0];
}

export async function deleteIdRequest(id: string) {
  await db.delete(idRequests).where(eq(idRequests.id, id));
}
