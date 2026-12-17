
import { createPool } from './pool.js';
import { migrate } from './migrate.js';

const pool = createPool();

try {
  await migrate(pool);
  process.exitCode = 0;
} catch (error) {
  console.error('Database migration failed:', error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
