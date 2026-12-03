
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// POST - Register User
export const registerUser = async (user) => {
    const response = await axios.post(`${API_URL}/register`, user);
    return response.data;
};

// POST - User Login
export const loginUser = async (user) => {
    const response = await axios.post(
        `${API_URL}/login`,
        user,
        { withCredentials: true }
    );

    return response.data;
};

// GET - Get User Profile
export const getProfile = async () => {
    const response = await axios.get(
        `${API_URL}/profile`,
        { withCredentials: true }
    );

    return response.data;
};
