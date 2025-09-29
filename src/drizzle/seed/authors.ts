import { db } from '../../infra/database';
import { authors } from '../schema';

export const AUTHORS = [
  {
    id: 'author-1-uuid',
    name: 'Dr. Michael Chen',
    avatar: '/astronomer.jpg',
    website: 'https://green-living.com',
    imageUrl: '/author1.jpg',
  },
  {
    id: 'author-2-uuid',
    name: 'Alice Tanaka',
    avatar: '/alice.jpg',
    website: 'https://alice.com',
    imageUrl: '/author2.jpg',
  },
];

export const seedAuthors = async () => {
  await db.delete(authors).run();
  await db.insert(authors).values(AUTHORS).run();
};
