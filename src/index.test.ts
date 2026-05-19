import { describe, expect, it, type Mock, vi } from "vitest";
import { db } from "./db";
import app from "./index";

vi.mock("./db", () => ({
    db: {
        select: vi.fn().mockReturnThis(),
        from: vi.fn().mockReturnThis(),
        insert: vi.fn().mockReturnThis(),
        values: vi.fn().mockReturnThis(),
        update: vi.fn().mockReturnThis(),
        set: vi.fn().mockReturnThis(),
        delete: vi.fn().mockReturnThis(),
        where: vi.fn().mockReturnThis(),
        returning: vi.fn().mockReturnThis(),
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

    it("POST /users should create a user", async () => {
        const newUser = { id: 1, name: "New User", email: "new@example.com" };
        (db.returning as Mock).mockResolvedValue([newUser]);

        const res = await app.request("/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "New User", email: "new@example.com" }),
        });

        expect(res.status).toBe(201);
        expect(await res.json()).toEqual(newUser);
    });

    it("POST /users should return 400 if name or email is missing", async () => {
        const res = await app.request("/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "Only Name" }),
        });

        expect(res.status).toBe(400);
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

    it("PATCH /users/:id should update a user", async () => {
        const updatedUser = { id: 1, name: "Jane Doe", email: "jane@example.com" };
        (db.returning as Mock).mockResolvedValue([updatedUser]);

        const res = await app.request("/users/1", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "Jane Doe", email: "jane@example.com" }),
        });

        expect(res.status).toBe(200);
        expect(await res.json()).toEqual(updatedUser);
    });

    it("PATCH /users/:id should return 404 if user not found", async () => {
        (db.returning as Mock).mockResolvedValue([]);

        const res = await app.request("/users/999", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ name: "Jane Doe" }),
        });

        expect(res.status).toBe(404);
    });

    it("DELETE /users/:id should delete a user", async () => {
        const deletedUser = { id: 1, name: "John Doe", email: "john@example.com" };
        (db.returning as Mock).mockResolvedValue([deletedUser]);

        const res = await app.request("/users/1", {
            method: "DELETE",
        });

        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({
            message: "User deleted successfully",
            user: deletedUser,
        });
    });

    it("DELETE /users/:id should return 404 if user not found", async () => {
        (db.returning as Mock).mockResolvedValue([]);

        const res = await app.request("/users/999", {
            method: "DELETE",
        });

        expect(res.status).toBe(404);
    });
});
