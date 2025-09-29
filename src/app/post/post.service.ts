import { PostRepository } from './post.repositroy';
import { PostWithRelations } from './post.repositroy';

export class PostService {
  private repository: PostRepository;

  constructor() {
    this.repository = new PostRepository();
  }

  async listPosts(): Promise<PostWithRelations[]> {
    const rawRows = await this.repository.findAll();

    const posts: PostWithRelations[] = rawRows.map((r) => ({
      post: r.post!,
      author: r.author!,
    }));

    return posts;
  }
}
