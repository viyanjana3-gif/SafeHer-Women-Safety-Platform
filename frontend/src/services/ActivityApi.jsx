import api from "./api";

// GET - Retrieve workspace activities
export const getActivities = async () => {
    const response = await api.get("/activities");
    return response.data;
};