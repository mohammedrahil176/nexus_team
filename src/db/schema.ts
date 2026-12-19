import { integer, pgTable, serial, text, timestamp, jsonb } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const siteSettings = pgTable('site_settings', {
  id: text('id').primaryKey(),
  data: jsonb('data').notNull(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const idRequests = pgTable('id_requests', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  gender: text('gender').notNull(),
  year: integer('year').notNull(),
  role: text('role').default(''),
  skills: text('skills').default(''),
  description: text('description').default(''),
  status: text('status').default('pending').notNull(),
  token: text('token'),
  tokenExpiresAt: timestamp('token_expires_at'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const teamMembers = pgTable('team_members', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  role: text('role').notNull(),
  bio: text('bio').notNull(),
  photoUrl: text('photoUrl').notNull(),
  coverUrl: text('coverUrl').default(''),
  fontFamily: text('fontFamily').default('sans'),
  themeColor: text('themeColor').default(''),
  achievements: jsonb('achievements').$type<string[]>().default([]).notNull(),
  skills: jsonb('skills').$type<string[]>().default([]).notNull(),
  linkedin: text('linkedin').notNull(),
  instagram: text('instagram').notNull(),
  github: text('github').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
