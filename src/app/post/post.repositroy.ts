import { db } from '@/infra/database';
import {
  posts,
  authors,
} from 'src/drizzle/schema';
import { InferSelectModel } from 'drizzle-orm';

export type PostWithRelations = {
  post: InferSelectModel<typeof posts>;
  author: InferSelectModel<typeof authors>;
};


export class PostRepository {
  async findAll() {
    const rows = await db
      .select({
        post: posts,
        author: authors,
      })
      .from(posts)

    return rows;
  }
}
