import request from "supertest";
import bcrypt from "bcrypt";

import app from "../app.js";
import AuthUser from "../model/AuthUser.js";
import Task from "../model/Task.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

process.env.JWT_SECRET = "safeher_test_secret";

let memberAgent;
let adminAgent;
let otherMemberAgent;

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

const taskData = {
    title: "Test Incident",
    description: "Testing incident report creation",
    status: "Pending",
    priority: "High"
};

// Register and login a member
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

// Create and login an admin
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

describe("Incident Report CRUD API Testing", () => {

    test("GET - All incident reports", async () => {

        const response = await memberAgent
            .get("/api/tasks");

        expect(response.statusCode).toBe(200);

        expect(Array.isArray(response.body)).toBe(true);

    });

    test("POST - Create incident report", async () => {

        const response = await memberAgent
            .post("/api/tasks")
            .send(taskData);

        expect(response.statusCode).toBe(201);

        expect(response.body.message)
            .toBe("Task created successfully");

        expect(response.body.task.title)
            .toBe(taskData.title);

        expect(response.body.task.description)
            .toBe(taskData.description);

    });

    test("GET - Incident report by ID", async () => {

        const createdTask = await Task.create({
            ...taskData,
            createdBy: (
                await AuthUser.findOne({
                    email: memberData.email
                })
            )._id
        });

        const response = await memberAgent
            .get(`/api/tasks/${createdTask._id}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.title)
            .toBe(taskData.title);

    });

    test("PUT - Update own incident report", async () => {

        const createResponse = await memberAgent
            .post("/api/tasks")
            .send(taskData);

        const taskId = createResponse.body.task._id;

        const response = await memberAgent
            .put(`/api/tasks/${taskId}`)
            .send({
                title: "Updated Incident",
                description: "Updated incident description",
                status: "In Progress",
                priority: "Medium"
            });

        expect(response.statusCode).toBe(200);

        expect(response.body.title)
            .toBe("Updated Incident");

        expect(response.body.status)
            .toBe("In Progress");

    });

    test("PUT - Member cannot update another member's report", async () => {

        const createResponse = await memberAgent
            .post("/api/tasks")
            .send(taskData);

        const taskId = createResponse.body.task._id;

        const response = await otherMemberAgent
            .put(`/api/tasks/${taskId}`)
            .send({
                title: "Unauthorized Update",
                description: "Trying to update another report"
            });

        expect(response.statusCode).toBe(403);

        expect(response.body.message)
            .toBe("You can only edit your own reports");

    });

    test("DELETE - Member cannot delete an incident report", async () => {

        const createResponse = await memberAgent
            .post("/api/tasks")
            .send(taskData);

        const taskId = createResponse.body.task._id;

        const response = await memberAgent
            .delete(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(403);

    });

    test("DELETE - Admin can delete an incident report", async () => {

        const createResponse = await memberAgent
            .post("/api/tasks")
            .send(taskData);

        const taskId = createResponse.body.task._id;

        const response = await adminAgent
            .delete(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.message)
            .toBe("Task deleted successfully");

        const deletedTask = await Task.findById(taskId);

        expect(deletedTask).toBeNull();

    });

    test("POST - Cannot create report without authentication", async () => {

        const response = await request(app)
            .post("/api/tasks")
            .send(taskData);

        expect(response.statusCode).toBe(401);

    });

});