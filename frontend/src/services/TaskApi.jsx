import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// GET - Get all tasks
export const getTasks = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add task
export const addTasks = async (task) => {
    const response = await axios.post(API_URL, task);
    return response.data;
};

// PUT - Update task
export const updateTasks = async (id, task) => {
    const response = await axios.put(`${API_URL}/${id}`, task);
    return response.data;
};

// DELETE - Delete task
export const deleteTasks = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};