import 'dotenv/config';
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import process from "node:process"; // Explicitly import to satisfy TS
import * as schema from "./schema.js";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined in your .env file");
}

// Disable prefetch as it is not supported by all Postgres proxies (like Neon/Supabase)
const client = postgres(connectionString, { prepare: false });

export const db = drizzle(client, { schema });