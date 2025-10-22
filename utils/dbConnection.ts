
import dotenv from 
'dotenv'
;
dotenv.config();

export async function getDBClient() {
  const pool = new pool({
    host: process.env.DB_HOST || 'localhost',
    port: +(process.env.DB_PORT || 5432),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'my_eversop',
    max: 5
  });
  const client = await pool.connect();
 
  return pool;
}

export async function getDBClientForSimpleUse() {
  const pool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: +(process.env.DB_PORT || 5432),
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'my_eversop',
    max: 5
  });
  return pool;
}

export async function closePool(pool: Pool) {
  await pool.end();
}