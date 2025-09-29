import { db } from '../../infra/database';
import { posts } from '../schema';
import { AUTHORS } from './authors';
import { BUILDINGS } from './buildings';

export const POSTS = [
  {
    id: 'post-1-uuid',
    buildingId: BUILDINGS[0].id,
    authorId: AUTHORS[0].id,
    title: 'はじめての投稿',
    content: 'これは最初のサンプル記事です。',
    createdAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'post-2-uuid',
    buildingId: BUILDINGS[0].id,
    authorId: AUTHORS[0].id,
    title: 'Drizzle ORM を使ってみた',
    content: 'TypeScript で型安全に SQL を書けるのは最高ですね！',
    createdAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  },
  {
    id: 'post-3-uuid',
    buildingId: BUILDINGS[1].id,
    authorId: AUTHORS[1].id,
    title: 'Cloudflare D1 と組み合わせる',
    content: 'SQLite をサーバレスで運用できるのは便利です。',
    createdAt: new Date().toISOString(),
    publishedAt: new Date().toISOString(),
  },
];

export const seedPosts = async () => {
  await db.delete(posts).run();
  await db.insert(posts).values(POSTS).run();
};
