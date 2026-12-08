import mongoose from "mongoose";

// Connect to test database
export const connectTestDB = async () => {
    const testURI =
        process.env.TEST_MONGO_URI ||
        "mongodb://127.0.0.1:27017/safeher_test";

    // Safety check: never drop the development database
    const databaseName = new URL(testURI).pathname.slice(1);

    if (databaseName !== "safeher_test") {
        throw new Error(
            "Tests must use the safeher_test database only"
        );
    }

    await mongoose.connect(testURI);

    console.log("Test database connected successfully");
};

// Clear test data
export const clearTestDB = async () => {
    await mongoose.connection.dropDatabase();
};

// Disconnect after testing
export const closeTestDB = async () => {
    await mongoose.disconnect();

    console.log("Test database disconnected");
};