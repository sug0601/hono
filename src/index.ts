import { PostController } from '@/app/post/post.controller';
import logger from '@/helper/logger';
import { Hono } from 'hono';
import { cors } from 'hono/cors';

const app = new Hono();

app.use('*', cors());

// 🔹 ログ middleware
app.use('*', async (c, next) => {
  const start = Date.now();
  await next();
  const ms = Date.now() - start;
  logger.info(
    {
      method: c.req.method,
      url: c.req.url,
      status: c.res.status,
      responseTime: `${ms}ms`,
    },
    'Hono Request',
  );
});

const postController = new PostController();
export const postApp = app.route('/post', postController.router);

if (process.env.NODE_ENV === 'local') {
  const port = 8000;
  Bun.serve({
    port,
    fetch: app.fetch,
  });
  console.log(`🚀 Server running at http://localhost:${port}`);
}

export type AppType = typeof app;

export default app;
