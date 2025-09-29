import { Hono } from 'hono';
import { PostWithRelations } from './post.repositroy';
import { PostService } from './post.service';

export interface RPCResponse<T> {
  result?: T;
  error?: string;
}

export class PostController {
  public router: Hono;
  private service: PostService;

  constructor() {
    this.router = new Hono();
    this.service = new PostService();
    this.setupRoutes();
  }

  private setupRoutes() {
    // === 投稿取得 ===
    this.router.get('/', async (c) => {
      try {
        const posts = await this.service.listPosts();
        return c.json<RPCResponse<PostWithRelations[]>>({ result: posts });
      } catch (e) {
        return c.json<RPCResponse<null>>({ error: (e as Error).message }, 500);
      }
    });
  }
}
