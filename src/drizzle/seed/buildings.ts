import { db } from '../../infra/database';
import { buildings } from '../schema';

export const BUILDINGS = [
  {
    id: 'building-1-uuid',
    title: 'Innovative Residential Tower',
    content:
      'This 30-story residential building incorporates vertical farming...',
    thumbnail: '/residential-tower-gardens.jpg',
    location: 'Osaka, Japan',
    category: 'Residential',
    tags: '宣伝,Promotion',
    imageUrls: JSON.stringify([
      '/residential-tower-gardens1.jpg',
      '/residential-tower-gardens2.jpg',
    ]),
  },
  {
    id: 'building-2-uuid',
    title: 'Eco Office Complex',
    content: 'Sustainable office spaces with rooftop gardens...',
    thumbnail: '/eco-office.jpg',
    location: 'Tokyo, Japan',
    category: 'Office',
    tags: 'Eco,Promotion',
    imageUrls: JSON.stringify(['/eco-office1.jpg', '/eco-office2.jpg']),
  },
];

export const seedBuildings = async () => {
  await db.delete(buildings).run();
  await db.insert(buildings).values(BUILDINGS).run();
};
