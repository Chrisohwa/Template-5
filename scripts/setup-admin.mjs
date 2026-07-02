/**
 * One-time setup script.
 * Run: node scripts/setup-admin.mjs
 *
 * 1. Creates all DB tables (schema.sql)
 * 2. Creates the super-admin account (or resets the password if it exists)
 *
 * Credentials after running:
 *   Email:    admin@gmail.com
 *   Password: admin123
 */

import pg from "pg";
import bcrypt from "bcryptjs";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { config } from "dotenv";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env.local
config({ path: resolve(__dirname, "../.env.local") });
config({ path: resolve(__dirname, "../.env") });

const { Pool } = pg;

const pool = new Pool(
  process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } }
    : {
        host: process.env.DB_HOST,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        port: Number(process.env.DB_PORT) || 5432,
        ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
      }
);

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";
const TABLE_PREFIX = process.env.TABLE_PREFIX ?? "alphastack_";
const USERS_TABLE = `${TABLE_PREFIX}users`;

async function run() {
  const client = await pool.connect();
  console.log("✓ Connected to database:", process.env.DB_NAME ?? process.env.DATABASE_URL);

  try {
    // ── Step 1: Run schema ────────────────────────────────────
    console.log("\n[1/2] Creating tables...");
    const schemaPath = resolve(__dirname, "../src/lib/schema.sql");
    const schema = readFileSync(schemaPath, "utf-8");
    await client.query(schema);
    console.log("✓ All tables created (or already exist)");

    // ── Step 2: Create / reset admin ─────────────────────────
    console.log("\n[2/2] Setting up admin account...");
    const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);

    const existing = await client.query(
      `SELECT id, email FROM ${USERS_TABLE} WHERE email = $1`,
      [ADMIN_EMAIL]
    );

    if (existing.rows.length > 0) {
      await client.query(
        `UPDATE ${USERS_TABLE} SET password_hash = $1, role = 'admin', updated_at = NOW() WHERE email = $2`,
        [hash, ADMIN_EMAIL]
      );
      console.log("✓ Admin password reset");
    } else {
      await client.query(
        `INSERT INTO ${USERS_TABLE}
         (username, email, password_hash, first_name, last_name, role, is_verified, created_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, 'admin', true, NOW(), NOW())`,
        ["superadmin", ADMIN_EMAIL, hash, "Super", "Admin"]
      );
      console.log("✓ Admin account created");
    }

    console.log("\n─────────────────────────────────────");
    console.log("  Setup complete!");
    console.log("  Login at: http://localhost:3000/admin/login");
    console.log("  Email:    " + ADMIN_EMAIL);
    console.log("  Password: " + ADMIN_PASSWORD);
    console.log("─────────────────────────────────────\n");
  } finally {
    client.release();
    await pool.end();
  }
}

run().catch((err) => {
  console.error("\n✗ Setup failed:", err.message);
  process.exit(1);
});
