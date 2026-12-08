import request from "supertest";
import bcrypt from "bcrypt";

import app from "../app.js";
import AuthUser from "../model/AuthUser.js";
import User from "../model/User.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

process.env.JWT_SECRET = "safeher_test_secret";

let memberAgent;
let otherMemberAgent;
let adminAgent;

const memberData = {
    name: "Test Member",
    email: "member@gmail.com",
    password: "test123456"
};

const otherMemberData = {
    name: "Other Member",
    email: "other@gmail.com",
    password: "test123456"
};

const adminData = {
    name: "Test Admin",
    email: "admin@gmail.com",
    password: "test123456"
};

const contactData = {
    contactName: "John",
    email: "john@gmail.com",
    phone: "9876543210",
    relationship: "Family"
};

const createMemberAgent = async (userData) => {
    const agent = request.agent(app);

    await agent
        .post("/api/auth/register")
        .send(userData);

    await agent
        .post("/api/auth/login")
        .send({
            email: userData.email,
            password: userData.password
        });

    return agent;
};

const createAdminAgent = async () => {
    const hashedPassword = await bcrypt.hash(
        adminData.password,
        10
    );

    await AuthUser.create({
        ...adminData,
        password: hashedPassword,
        role: "admin"
    });

    const agent = request.agent(app);

    await agent
        .post("/api/auth/login")
        .send({
            email: adminData.email,
            password: adminData.password
        });

    return agent;
};

beforeAll(async () => {
    await connectTestDB();
});

beforeEach(async () => {
    await clearTestDB();

    memberAgent = await createMemberAgent(memberData);

    otherMemberAgent = await createMemberAgent(
        otherMemberData
    );

    adminAgent = await createAdminAgent();
});

afterAll(async () => {
    await closeTestDB();
});

describe("Emergency Contact CRUD API Testing", () => {

    test("GET - All emergency contacts", async () => {

        const response = await memberAgent
            .get("/api/users");

        expect(response.statusCode).toBe(200);

        expect(Array.isArray(response.body)).toBe(true);

    });

    test("POST - Add emergency contact", async () => {

        const response = await memberAgent
            .post("/api/users")
            .send(contactData);

        expect(response.statusCode).toBe(201);

        expect(response.body.contactName)
            .toBe(contactData.contactName);

        expect(response.body.email)
            .toBe(contactData.email);

    });

    test("GET - Emergency contact by ID", async () => {

        const createResponse = await memberAgent
            .post("/api/users")
            .send(contactData);

        const contactId = createResponse.body._id;

        const response = await memberAgent
            .get(`/api/users/${contactId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.contactName)
            .toBe(contactData.contactName);

    });

    test("PUT - Update own emergency contact", async () => {

        const createResponse = await memberAgent
            .post("/api/users")
            .send(contactData);

        const contactId = createResponse.body._id;

        const response = await memberAgent
            .put(`/api/users/${contactId}`)
            .send({
                contactName: "Updated Contact",
                email: "updated@gmail.com",
                phone: "9876543211",
                relationship: "Friend"
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.contactName)
            .toBe("Updated Contact");

        expect(response.body.relationship)
            .toBe("Friend");

    });

    test("PUT - Member cannot update another member's contact", async () => {

        const createResponse = await memberAgent
            .post("/api/users")
            .send(contactData);

        const contactId = createResponse.body._id;

        const response = await otherMemberAgent
            .put(`/api/users/${contactId}`)
            .send({
                contactName: "Unauthorized",
                email: "unauthorized@gmail.com",
                phone: "9876543212",
                relationship: "Friend"
            });

        expect(response.statusCode).toBe(404);

        expect(response.body.message)
            .toBe("Emergency contact not found");

    });

    test("DELETE - Member can delete own contact", async () => {

        const createResponse = await memberAgent
            .post("/api/users")
            .send(contactData);

        const contactId = createResponse.body._id;

        const response = await memberAgent
            .delete(`/api/users/${contactId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Emergency contact deleted successfully");

        const deletedContact = await User.findById(contactId);

        expect(deletedContact).toBeNull();

    });

    test("DELETE - Member cannot delete another member's contact", async () => {

        const createResponse = await memberAgent
            .post("/api/users")
            .send(contactData);

        const contactId = createResponse.body._id;

        const response = await otherMemberAgent
            .delete(`/api/users/${contactId}`);

        expect(response.statusCode).toBe(404);

        expect(response.body.message)
            .toBe("Emergency contact not found");

    });

    test("DELETE - Admin can delete any contact", async () => {

        const createResponse = await memberAgent
            .post("/api/users")
            .send(contactData);

        const contactId = createResponse.body._id;

        const response = await adminAgent
            .delete(`/api/users/${contactId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Emergency contact deleted successfully");

    });

    test("POST - Cannot add contact without authentication", async () => {

        const response = await request(app)
            .post("/api/users")
            .send(contactData);

        expect(response.statusCode).toBe(401);

    });

    test("POST - Cannot add contact with invalid phone number", async () => {

        const response = await memberAgent
            .post("/api/users")
            .send({
                ...contactData,
                phone: "12345"
            });

        expect(response.statusCode).toBe(400);

        expect(response.body.message)
            .toBe("Invalid phone number");

    });

});