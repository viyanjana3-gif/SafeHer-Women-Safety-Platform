import React, { useState } from 'react'
import axios from 'axios'

const allowedDomain = "https://jsonplaceholder.typicode.com";

const api = axios.create({
    baseURL: allowedDomain
})

// Domain whitelisting
api.interceptors.request.use((config) => {
    const url = new URL(config.url, config.baseURL)

    if (url.origin !== allowedDomain) {
        throw new Error("Request to unallowed domain blocked")
    }

    return config;
});

const SafetyData = () => {

    const [safetyData, setSafetyData] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // Get safety data
    const getSafetyData = async () => {
        try {
            const response = await api.get("/users");
            setSafetyData(response.data);
        } catch (error) {
            console.error("Error fetching safety data:", error);
        }
    };

    // Add emergency contact
    const addEmergencyContact = async () => {
        try {
            const response = await api.post("/users", {
                name: name,
                email: email
            });

            setSafetyData([...safetyData, response.data]);
            setName("");
            setEmail("");

        } catch (error) {
            console.error("Error adding emergency contact:", error);
        }
    };

    // Update emergency contact
    const updateEmergencyContact = async (id) => {
        try {
            const response = await api.put(`/users/${id}`, {
                name: name,
                email: email
            });

            const updatedSafetyData = safetyData.map(item =>
                item.id === id ? response.data : item
            );

            setSafetyData(updatedSafetyData);
            setName("");
            setEmail("");

        } catch (error) {
            console.error("Error updating emergency contact:", error);
        }
    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold text-purple-800 mb-4">
                SafeHer Safety Data
            </h1>

            <button
                onClick={getSafetyData}
                className="bg-purple-600 text-white px-4 py-2 rounded"
            >
                Get Safety Data
            </button>

            <br /><br />

            <input
                type="text"
                placeholder="Enter contact name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 rounded mr-2 mb-2"
            />

            <input
                type="text"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded mr-2 mb-2"
            />

            <ul className="mt-4">
                {
                    safetyData.map((item, index) => (
                        <li key={index} className="mb-4">

                            {item.name} - {item.email}

                            <br /><br />

                            <button
                                onClick={() => {
                                    setName(item.name);
                                    setEmail(item.email);
                                }}
                                className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => updateEmergencyContact(item.id)}
                                className="bg-green-600 text-white px-3 py-1 rounded"
                            >
                                Update Contact
                            </button>

                        </li>
                    ))
                }
            </ul>

            <br />

            <button
                onClick={addEmergencyContact}
                className="bg-pink-600 text-white px-4 py-2 rounded"
            >
                Add Emergency Contact
            </button>

        </div>
    )
}

export default SafetyData