
import pg from 'pg';
import { config } from '../config/env.js';

const { Pool } = pg;

export function createPool(databaseUrl = config.databaseUrl) {
  if (!databaseUrl) {
    throw new Error('DATABASE_URL is required');
  }

  return new Pool({
    connectionString: databaseUrl,
  });
}
