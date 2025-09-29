import { sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const authors = sqliteTable('authors', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  avatar: text('avatar').notNull(),
  website: text('website').notNull(),
});


export const posts = sqliteTable('posts', {
  id: text('id').primaryKey(),
  authorId: text('author_id')
    .references(() => authors.id)
    .notNull(),
  createdAt: text('created_at').default('CURRENT_TIMESTAMP'),
  publishedAt: text('published_at').notNull(),
});
