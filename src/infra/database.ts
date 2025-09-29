import { Database } from 'bun:sqlite';
import { drizzle } from 'drizzle-orm/bun-sqlite';
import path from 'path';

const dbPath = path.resolve(__dirname, './sqlite_data/dev.db');

const sqliteDb = new Database(dbPath);
console.log('DB opened:', dbPath);

export const db = drizzle(sqliteDb);
