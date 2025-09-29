import type { Config } from 'drizzle-kit';
import path from 'path';
const dbPath = path.resolve(__dirname, '../../sqlite_data/dev.db');

export default {
  schema: './drizzle/schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  dbCredentials: {
    url: `file:${dbPath}`,
  },
} satisfies Config;
