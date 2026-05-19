import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import "dotenv/config";
import dotenv from "dotenv";
dotenv.config({ override: true });
import * as schema from "./schema";

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set");
}

const client = createClient({ url: process.env.DATABASE_URL });

export const db = drizzle(client, { schema });
