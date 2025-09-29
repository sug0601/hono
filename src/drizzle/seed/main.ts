import { seedAuthors } from './authors';
import { seedBuildings } from './buildings';
import { seedComments } from './comments';
import { seedLikes } from './likes';
import { seedPosts } from './posts';
import { seedViews } from './views';

export const seedAll = async () => {
  await seedAuthors();
  await seedBuildings();
  await seedPosts();
  await seedLikes();
  await seedViews();
  await seedComments();

  console.log('🌱 全てのシード完了！');
};

// Bun 実行用
if (import.meta.main) {
  seedAll();
}
