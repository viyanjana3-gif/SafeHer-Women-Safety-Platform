import { useEffect, useState } from "react";

import socket from "../services/socket";

import { getActivities } from "../services/ActivityApi";

import {
    getMessages,
    sendMessage
} from "../services/ChatApi";

function Workspace() {

    const [activities, setActivities] = useState([]);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    // Load existing activities and messages
    useEffect(() => {

        const loadWorkspace = async () => {
            try {

                const activityData = await getActivities();
                setActivities(activityData.activities || []);

                const messageData = await getMessages();
                setMessages(messageData.messages || []);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load workspace data"
                );
            }
        };

        loadWorkspace();

    }, []);

    // Listen for live activities and messages
    useEffect(() => {

        const handleNewActivity = (activity) => {
            setActivities((previous) => [
                activity,
                ...previous
            ]);
        };

        const handleNewMessage = (newMessage) => {
            setMessages((previous) => [
                ...previous,
                newMessage
            ]);
        };

        socket.on("newActivity", handleNewActivity);
        socket.on("newMessage", handleNewMessage);

        return () => {
            socket.off("newActivity", handleNewActivity);
            socket.off("newMessage", handleNewMessage);
        };

    }, []);

    // Send chat message
    const handleSendMessage = async (e) => {

        e.preventDefault();

        if (!message.trim()) {
            return;
        }

        try {

            await sendMessage(message);

            setMessage("");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Unable to send message"
            );

        }
    };

    return (

        <div className="bg-pink-50 min-h-screen p-6">

            <h1 className="text-3xl font-bold text-purple-900">
                SafeHer Workspace
            </h1>

            <p className="text-gray-600 mt-2">
                Live activities and team notifications.
            </p>

            {error && (
                <p className="text-red-600 mt-4">
                    {error}
                </p>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

                {/* Activity Feed */}

                <div className="bg-white p-6 rounded-xl shadow-md">

                    <h2 className="text-xl font-bold text-purple-800 mb-4">
                        Live Activity Feed
                    </h2>

                    {activities.length === 0 ? (

                        <p className="text-gray-500">
                            No activities available.
                        </p>

                    ) : (

                        <div className="space-y-4">

                            {activities.map((activity) => (

                                <div
                                    key={activity._id}
                                    className="border-b pb-3"
                                >

                                    <p className="font-medium text-gray-800">
                                        {activity.message}
                                    </p>

                                    <p className="text-sm text-gray-500 mt-1">
                                        {activity.user?.name || "User"}
                                    </p>

                                    <p className="text-xs text-gray-400 mt-1">
                                        {new Date(
                                            activity.createdAt
                                        ).toLocaleString()}
                                    </p>

                                </div>

                            ))}

                        </div>

                    )}

                </div>


                {/* Notification Chat */}

                <div className="bg-white p-6 rounded-xl shadow-md">

                    <h2 className="text-xl font-bold text-purple-800 mb-4">
                        Notification Chat
                    </h2>

                    <div className="h-80 overflow-y-auto border rounded-lg p-4 mb-4">

                        {messages.length === 0 ? (

                            <p className="text-gray-500">
                                No messages available.
                            </p>

                        ) : (

                            messages.map((item) => (

                                <div
                                    key={item._id}
                                    className="mb-4 bg-pink-50 p-3 rounded-lg"
                                >

                                    <p className="font-bold text-purple-800">
                                        {item.sender?.name || "User"}
                                    </p>

                                    <p className="text-gray-700">
                                        {item.message}
                                    </p>

                                    <p className="text-xs text-gray-400 mt-1">
                                        {new Date(
                                            item.createdAt
                                        ).toLocaleTimeString()}
                                    </p>

                                </div>

                            ))

                        )}

                    </div>

                    <form
                        onSubmit={handleSendMessage}
                        className="flex gap-2"
                    >

                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 border p-3 rounded-lg"
                        />

                        <button
                            type="submit"
                            className="bg-pink-600 hover:bg-pink-700 text-white px-5 rounded-lg"
                        >
                            Send
                        </button>

                    </form>

                </div>

            </div>

        </div>

    );
}

export default Workspace;