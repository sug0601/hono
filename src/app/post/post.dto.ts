import { z } from 'zod';
export const createPostSchema = z.object({
  title: z.string().min(1, 'タイトルは必須です'),
  content: z.string().min(1, '本文は必須です'),
  fileBase64: z.string().optional(),
  fileName: z.string().optional(),
});
