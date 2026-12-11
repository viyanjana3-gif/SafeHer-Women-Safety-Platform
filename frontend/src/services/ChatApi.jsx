import api from "./api";

// GET - Retrieve chat messages
export const getMessages = async () => {
    const response = await api.get("/chat");
    return response.data;
};

// POST - Send chat message
export const sendMessage = async (message) => {
    const response = await api.post("/chat", { message });
    return response.data;
};