import api from "./api";

// Register User
export const registerUser = async (user) => {
    const response = await api.post("/auth/register", user);
    return response.data;
};

// User Login
export const loginUser = async (user) => {
    const response = await api.post("/auth/login", user);
    return response.data;
};

// Get User Profile
export const getProfile = async () => {
    const response = await api.get("/auth/profile");
    return response.data;
};