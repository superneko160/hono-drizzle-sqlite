import { Hono } from "hono";
import { db } from "./db";
import { users } from "./db/schema";
import { eq } from "drizzle-orm";
import { serve } from "@hono/node-server";

const app = new Hono();

// 全ユーザのデータを取得するAPI
app.get("/users", async (c) => {
    try {
        const allUsers = await db.select().from(users);
        return c.json(allUsers);
    } catch (_error) {
        return c.json({ error: "Failed to fetch users" }, 500);
    }
});

// IDで1名のみのユーザのデータを取得するAPI
app.get("/users/:id", async (c) => {
    const id = Number.parseInt(c.req.param("id"), 10);
    if (Number.isNaN(id)) {
        return c.json({ error: "Invalid ID" }, 400);
    }

    try {
        const user = await db.query.users.findFirst({
            where: eq(users.id, id),
        });

        if (!user) {
            return c.json({ error: "User not found" }, 404);
        }

        return c.json(user);
    } catch (_error) {
        return c.json({ error: "Failed to fetch user" }, 500);
    }
});

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

serve({
    fetch: app.fetch,
    port,
});

export default app;
