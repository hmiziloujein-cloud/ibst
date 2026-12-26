import { neon } from '@neondatabase/serverless';
export const db = () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
  return neon(process.env.DATABASE_URL);
};
