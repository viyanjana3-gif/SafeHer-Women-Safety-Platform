import axios from "axios";

const API_URL = "http://localhost:5000/api/sos";

// Prepare SOS emergency alert
export const prepareSOSAlert = async (location) => {
    const response = await axios.post(
        `${API_URL}/prepare`,
        {
            latitude: location.latitude,
            longitude: location.longitude
        },
        {
            withCredentials: true
        }
    );

    return response.data;
};