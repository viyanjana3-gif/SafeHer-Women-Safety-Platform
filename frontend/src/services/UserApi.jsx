import api from "./api";

// GET - Get all users
export const getUsers = async () => {
    const response = await api.get("/users");
    return response.data;
};

// POST - Add user
export const addUsers = async (user) => {
    const response = await api.post("/users", user);
    return response.data;
};

// PUT - Update user
export const updateUsers = async (id, user) => {
    const response = await api.put(`/users/${id}`, user);
    return response.data;
};

// DELETE - Delete user
export const deleteUsers = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};