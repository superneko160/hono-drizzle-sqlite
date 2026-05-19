import { db } from "./src/db";
import { users } from "./src/db/schema";

async function seed() {
    console.log("Seeding dummy data...");
    try {
        await db.insert(users).values([
            { name: "山田 太郎", email: "yamada@example.com" },
            { name: "佐藤 花子", email: "sato@example.com" },
            { name: "鈴木 一郎", email: "suzuki@example.com" },
        ]);
        console.log("Successfully seeded 3 users.");
    } catch (error) {
        console.error("Error seeding data:", error);
    } finally {
        process.exit();
    }
}

seed();
