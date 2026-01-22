import { db } from "./db/index.js";
import { users } from "./db/schema.js";

async function testConnection() {
  try {
    console.log("⏳ Testing database connection...");

    // Use 'name' instead of 'fullName' to match your schema
    const newUser = await db.insert(users).values({
      name: "Neil or Ming", 
    }).returning();

    console.log("✅ Successfully inserted user:", newUser);

    const allUsers = await db.select().from(users);
    console.log("📊 Current users in database:", allUsers);

    process.exit(0);
  } catch (error) {
    console.error("❌ Database test failed:", error);
    process.exit(1);
  }
}

testConnection();