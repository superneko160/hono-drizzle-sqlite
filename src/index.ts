import { Hono } from "hono";
import { db } from "./db";
import { users } from "./db/schema";
import { eq } from "drizzle-orm";
import { serve } from "@hono/node-server";

type UserRequestBody = {
    name?: string;
    email?: string;
};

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

// ユーザを作成するAPI
app.post("/users", async (c) => {
    try {
        const body = await c.req.json<UserRequestBody>();
        const { name, email } = body;

        if (!name || !email) {
            return c.json({ error: "Name and Email are required" }, 400);
        }

        const newUsers = await db
            .insert(users)
            .values({ name, email })
            .returning();

        return c.json(newUsers[0], 201);
    } catch (_error) {
        return c.json({ error: "Failed to create user" }, 500);
    }
});

// ユーザ情報を更新するAPI
app.patch("/users/:id", async (c) => {
    const id = Number.parseInt(c.req.param("id"), 10);
    if (Number.isNaN(id)) {
        return c.json({ error: "Invalid ID" }, 400);
    }

    const body = await c.req.json<UserRequestBody>();
    const { name, email } = body;

    if (!name && !email) {
        return c.json({ error: "Name or Email is required for update" }, 400);
    }

    try {
        const updatedUsers = await db
            .update(users)
            .set({ name, email })
            .where(eq(users.id, id))
            .returning();

        if (updatedUsers.length === 0) {
            return c.json({ error: "User not found" }, 404);
        }

        return c.json(updatedUsers[0]);
    } catch (_error) {
        return c.json({ error: "Failed to update user" }, 500);
    }
});

// ユーザを削除するAPI
app.delete("/users/:id", async (c) => {
    const id = Number.parseInt(c.req.param("id"), 10);
    if (Number.isNaN(id)) {
        return c.json({ error: "Invalid ID" }, 400);
    }

    try {
        const deletedUsers = await db
            .delete(users)
            .where(eq(users.id, id))
            .returning();

        if (deletedUsers.length === 0) {
            return c.json({ error: "User not found" }, 404);
        }

        return c.json({ message: "User deleted successfully", user: deletedUsers[0] });
    } catch (_error) {
        return c.json({ error: "Failed to delete user" }, 500);
    }
});

const port = 3000;
console.log(`Server is running on http://localhost:${port}`);

serve({
    fetch: app.fetch,
    port,
});

export default app;
