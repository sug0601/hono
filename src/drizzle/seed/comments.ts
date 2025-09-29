import { db } from '../../infra/database';
import { comments } from '../schema';
import { AUTHORS } from './authors';
import { POSTS } from './posts';

export const COMMENTS = [
  {
    id: 'comment-1-uuid',
    postId: POSTS[0].id,
    authorId: AUTHORS[1].id,
    content: '面白い投稿ですね！',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'comment-2-uuid',
    postId: POSTS[0].id,
    authorId: AUTHORS[0].id,
    content: 'ありがとうございます！',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'comment-3-uuid',
    postId: POSTS[1].id,
    authorId: AUTHORS[1].id,
    content: '勉強になりました！',
    createdAt: new Date().toISOString(),
  },
];

export const seedComments = async () => {
  await db.delete(comments).run();
  await db.insert(comments).values(COMMENTS).run();
};
