import { Pool } from 'pg';

let pool: Pool | null = null;

export function getPostgresPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL || 'postgresql://storyverse:storyverse123@localhost:5432/storyverse_db',
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });

    pool.on('error', (err) => {
      console.error('[PostgreSQL] Unexpected pool error:', err);
    });

    console.log('[PostgreSQL] Pool initialized');
  }
  return pool;
}

export async function closePostgres(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
    console.log('[PostgreSQL] Pool closed');
  }
}

export async function verifyPostgresConnection(): Promise<boolean> {
  const client = await getPostgresPool().connect();
  try {
    await client.query('SELECT 1');
    console.log('[PostgreSQL] ✅ Connection verified');
    return true;
  } catch (err) {
    console.error('[PostgreSQL] ❌ Connection failed:', err);
    return false;
  } finally {
    client.release();
  }
}
