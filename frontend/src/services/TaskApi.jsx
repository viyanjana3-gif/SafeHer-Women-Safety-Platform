import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// GET - Get all tasks
export const getTasks = async () => {
    const response = await axios.get(API_URL, {
        withCredentials: true
    });

    return response.data;
};

// POST - Add task with attachment
export const addTasks = async (task) => {
    const formData = new FormData();

    formData.append("title", task.title);
    formData.append("description", task.description);
    formData.append("status", task.status);
    formData.append("priority", task.priority);

    if (task.file) {
        formData.append("file", task.file);
    }

    const response = await axios.post(API_URL, formData, {
        withCredentials: true
    });

    return response.data;
};

// PUT - Update task with attachment
export const updateTasks = async (id, task) => {
    const formData = new FormData();

    formData.append("title", task.title);
    formData.append("description", task.description);
    formData.append("status", task.status);
    formData.append("priority", task.priority);

    if (task.file) {
        formData.append("file", task.file);
    }

    const response = await axios.put(
        `${API_URL}/${id}`,
        formData,
        { withCredentials: true }
    );

    return response.data;
};

// DELETE - Delete task
export const deleteTasks = async (id) => {
    const response = await axios.delete(
        `${API_URL}/${id}`,
        { withCredentials: true }
    );

    return response.data;
};