import axios from "axios";

const API_URL = "http://localhost:5000/api/activities";

// GET - Retrieve workspace activities
export const getActivities = async () => {

    const response = await axios.get(API_URL, {
        withCredentials: true
    });

    return response.data;
};