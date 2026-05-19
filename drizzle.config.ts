import { defineConfig } from "drizzle-kit";
import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ override: true });

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
}

export default defineConfig({
    schema: "./src/db/schema.ts",
    out: "./drizzle",
    dialect: "sqlite",
    dbCredentials: {
        url: process.env.DATABASE_URL,
    },
});
