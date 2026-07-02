import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

declare global { var _pgPool: Pool | undefined; }

const pool = globalThis._pgPool ?? new Pool(
	connectionString
		? { connectionString, ssl: { rejectUnauthorized: false } }
		: {
				host: process.env.DB_HOST,
				database: process.env.DB_NAME,
				user: process.env.DB_USER,
				password: process.env.DB_PASSWORD,
				port: Number(process.env.DB_PORT) || 5432,
				connectionTimeoutMillis: 15000,
				idleTimeoutMillis: 30000,
				max: 10,
				...(process.env.DB_SSL === "true"
					? { ssl: { rejectUnauthorized: false } }
					: {}),
			},
);

if (process.env.NODE_ENV !== "production") globalThis._pgPool = pool;

export async function query<T = any>(
	text: string,
	params?: any[],
): Promise<T[]> {
	const client = await pool.connect();
	try {
		const result = await client.query(text, params);
		return result.rows as T[];
	} finally {
		client.release();
	}
}

export async function queryOne<T = any>(
	text: string,
	params?: any[],
): Promise<T | null> {
	const rows = await query<T>(text, params);
	return rows[0] ?? null;
}

export default pool;
