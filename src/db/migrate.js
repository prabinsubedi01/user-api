
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const migrationFile = fileURLToPath(
  new URL('../../sql/001_create_users.sql', import.meta.url),
);

export async function migrate(pool) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename VARCHAR(255) PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    const filename = path.basename(migrationFile);

    const result = await client.query(
      'SELECT filename FROM schema_migrations WHERE filename = $1',
      [filename],
    );

    if (result.rowCount > 0) {
      await client.query('COMMIT');
      console.log(`Migration already applied: ${filename}`);
      return;
    }

    const sql = await readFile(migrationFile, 'utf8');
    await client.query(sql);

    await client.query(
      'INSERT INTO schema_migrations (filename) VALUES ($1)',
      [filename],
    );

    await client.query('COMMIT');
    console.log(`Migration applied: ${filename}`);
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}
