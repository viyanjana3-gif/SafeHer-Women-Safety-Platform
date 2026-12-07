import axios from "axios";

const API_URL = "http://localhost:5000/api/chat";

// GET - Retrieve chat messages
export const getMessages = async () => {

    const response = await axios.get(API_URL, {
        withCredentials: true
    });

    return response.data;
};


// POST - Send chat message
export const sendMessage = async (message) => {

    const response = await axios.post(
        API_URL,
        { message },
        {
            withCredentials: true
        }
    );

    return response.data;
};