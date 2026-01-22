import { defineConfig } from "drizzle-kit";
import process from "node:process"; 
import 'dotenv/config';

export default defineConfig({
  // This points to the schema file we created earlier
  schema: "./src/db/schema.ts",
  
  // This is where Drizzle will store your SQL migration files
  out: "./drizzle",
  
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});