import { describe, expect, it, type Mock, vi } from "vitest";
import { db } from "./db";
import app from "./index";

vi.mock("./db", () => ({
    db: {
        select: vi.fn().mockReturnThis(),
        from: vi.fn().mockReturnThis(),
        query: {
            users: {
                findFirst: vi.fn(),
            },
        },
    },
}));

describe("Hono User API", () => {
    it("GET /users should return all users", async () => {
        const mockUsers = [
            { id: 1, name: "John Doe", email: "john@example.com" },
        ];
        (db.select().from as Mock).mockResolvedValue(mockUsers);

        const res = await app.request("/users");
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual(mockUsers);
    });

    it("GET /users/:id should return a user by id", async () => {
        const mockUser = { id: 1, name: "John Doe", email: "john@example.com" };
        (db.query.users.findFirst as Mock).mockResolvedValue(mockUser);

        const res = await app.request("/users/1");
        expect(res.status).toBe(200);
        expect(await res.json()).toEqual(mockUser);
    });

    it("GET /users/:id should return 404 if user not found", async () => {
        (db.query.users.findFirst as Mock).mockResolvedValue(null);

        const res = await app.request("/users/999");
        expect(res.status).toBe(404);
    });

    it("GET /users/:id should return 400 for invalid ID", async () => {
        const res = await app.request("/users/abc");
        expect(res.status).toBe(400);
    });
});
