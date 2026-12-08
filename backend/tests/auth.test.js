import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// JWT secret for testing
process.env.JWT_SECRET = "safeher_test_secret";

// Test user details
const testUser = {
    name: "Test User",
    email: "testuser@gmail.com",
    password: "test123456"
};

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();
});

afterAll(async () => {
    await closeTestDB();
});

describe("SafeHer Authentication API Testing", () => {

    // Test 1: Register User
    test("POST - Register User", async () => {

        const response = await request(app)
            .post("/api/auth/register")
            .send(testUser);

        expect(response.statusCode).toBe(201);

        expect(response.body.message)
            .toBe("User registered successfully");

        expect(response.body.user.email)
            .toBe(testUser.email);

        expect(response.body.user.role)
            .toBe("member");

    });

    // Test 2: Login User
    test("POST - Login User", async () => {

        // Register user first
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        // Login user
        const agent = request.agent(app);

        const response = await agent
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.success).toBe(true);

        expect(response.body.message)
            .toBe("Login Successful");

        expect(response.headers["set-cookie"])
            .toBeDefined();

    });

    // Test 3: Get User Profile
    test("GET - User Profile", async () => {

        // Register user
        await request(app)
            .post("/api/auth/register")
            .send(testUser);

        // Create agent to maintain login cookie
        const agent = request.agent(app);

        // Login user
        await agent
            .post("/api/auth/login")
            .send({
                email: testUser.email,
                password: testUser.password
            });

        // Get profile
        const response = await agent
            .get("/api/auth/profile");

        expect(response.statusCode).toBe(200);

        expect(response.body.success).toBe(true);

        expect(response.body.user.email)
            .toBe(testUser.email);

        // Password should not be returned
        expect(response.body.user.password)
            .toBeUndefined();

    });

    // Test 4: Profile without login
    test("GET - Profile without authentication", async () => {

        const response = await request(app)
            .get("/api/auth/profile");

        expect(response.statusCode).toBe(401);

        expect(response.body.message)
            .toBe("Please Login first");

    });

});