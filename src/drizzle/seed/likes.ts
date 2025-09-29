import { db } from '../../infra/database';
import { likes } from '../schema';
import { POSTS } from './posts';

export const LIKES = [
  { id: 'like-1-uuid', postId: POSTS[0].id, count: 12 },
  { id: 'like-2-uuid', postId: POSTS[1].id, count: 34 },
  { id: 'like-3-uuid', postId: POSTS[2].id, count: 56 },
];

export const seedLikes = async () => {
  await db.delete(likes).run();
  await db.insert(likes).values(LIKES).run();
};
