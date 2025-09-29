import { db } from '../../infra/database';
import { views } from '../schema';
import { POSTS } from './posts';

export const VIEWS = [
  { id: 'view-1-uuid', postId: POSTS[0].id, count: 120 },
  { id: 'view-2-uuid', postId: POSTS[1].id, count: 340 },
  { id: 'view-3-uuid', postId: POSTS[2].id, count: 560 },
];

export const seedViews = async () => {
  await db.delete(views).run();
  await db.insert(views).values(VIEWS).run();
};
