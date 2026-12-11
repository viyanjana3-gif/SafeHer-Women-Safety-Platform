import api from "./api";

// Prepare SOS emergency alert
export const prepareSOSAlert = async (location) => {
    const response = await api.post("/sos/prepare", {
        latitude: location.latitude,
        longitude: location.longitude
    });

    return response.data;
};