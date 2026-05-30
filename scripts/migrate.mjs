import postgres from 'postgres';
import { readFileSync } from 'fs';

const sql = readFileSync('init.sql', 'utf-8');
const dbUrl = process.env.DATABASE_URL;

const client = postgres(dbUrl);
try {
  await client.unsafe(sql);
  console.log('Tables created successfully!');
} catch (e) {
  console.error('Error:', e);
} finally {
  await client.end();
}
