import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

// GET - Get all users
export const getUsers = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });
    return response.data;
};

// POST - Add user
export const addUsers = async (user) => {
    const response = await axios.post(API_URL, user, {
        withCredentials: true
    });
    return response.data;
};

// PUT - Update user
export const updateUsers = async (id, user) => {
    const response = await axios.put(
        `${API_URL}/${id}`,
        user,
        { withCredentials: true }
    );
    return response.data;
};

// DELETE - Delete user
export const deleteUsers = async (id) => {
    const response = await axios.delete(
        `${API_URL}/${id}`,
        { withCredentials: true }
    );
    return response.data;
};