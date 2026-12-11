import api from "./api";

// GET - Get all tasks
export const getTasks = async () => {
    const response = await api.get("/tasks");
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

    const response = await api.post("/tasks", formData);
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

    const response = await api.put(`/tasks/${id}`, formData);
    return response.data;
};

// DELETE - Delete task
export const deleteTasks = async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
};