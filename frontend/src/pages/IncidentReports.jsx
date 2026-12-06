import React, { useState, useEffect } from "react";

import {
    addTasks,
    getTasks,
    updateTasks,
    deleteTasks
} from "../services/TaskApi";

import { getProfile } from "../services/AuthApi";

function IncidentReports() {

    const [title, setTitle] = useState("");
    const [report, setReport] = useState("");
    const [file, setFile] = useState(null);

    const [tasks, setTasks] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    const [editId, setEditId] = useState(null);

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    // Get all reports
    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(Array.isArray(data) ? data : []);
        } catch (err) {
            setError("Failed to load incident reports.");
        }
    };

    // Get logged-in user profile
    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            setCurrentUser(data.user);
        } catch (err) {
            setError("Unable to load user profile.");
        }
    };

    // Load reports and profile
    useEffect(() => {
        fetchTasks();
        fetchProfile();
    }, []);

    // Submit or update report
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSuccess("");
        setError("");

        if (!title.trim() || !report.trim()) {
            setError("Please fill in all required fields.");
            return;
        }

        try {
            const task = {
                title,
                description: report,
                status: "Pending",
                priority: "Medium",
                file
            };

            if (editId) {
                await updateTasks(editId, task);
                setSuccess("Incident Report Updated Successfully!");
            } else {
                await addTasks(task);
                setSuccess("Incident Report Submitted Successfully!");
            }

            setTitle("");
            setReport("");
            setFile(null);
            setEditId(null);

            e.target.reset();

            await fetchTasks();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save incident report."
            );
        }
    };

    // Edit report
    const handleEdit = (task) => {
        setEditId(task._id);
        setTitle(task.title);
        setReport(task.description);
        setFile(null);

        setSuccess("");
        setError("");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Cancel editing
    const handleCancel = () => {
        setEditId(null);
        setTitle("");
        setReport("");
        setFile(null);
    };

    // Delete report - Admin only
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this report?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteTasks(id);

            setSuccess("Incident Report Deleted Successfully!");

            if (editId === id) {
                handleCancel();
            }

            await fetchTasks();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete incident report."
            );
        }
    };

    return (
        <div className="flex-1 bg-pink-50 p-6 min-h-screen">

            <h1 className="text-3xl font-bold text-purple-900">
                Incident Reports
            </h1>

            <p className="mt-2 text-gray-600">
                Report a safety incident or describe an emergency situation.
            </p>

            {/* Report Form */}

            <div className="mt-8 bg-white p-6 rounded-xl shadow-md">

                <h2 className="text-xl font-bold text-purple-800 mb-4">
                    {editId
                        ? "Edit Incident Report"
                        : "Submit an Incident Report"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <label className="block font-medium mb-2">
                        Incident Title
                    </label>

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter incident title"
                        className="w-full border p-3 rounded-lg mb-4"
                        required
                    />

                    <label className="block font-medium mb-2">
                        Incident Description
                    </label>

                    <textarea
                        value={report}
                        onChange={(e) => setReport(e.target.value)}
                        placeholder="Describe the incident..."
                        className="w-full border p-3 rounded-lg min-h-32"
                        required
                    />

                    <label className="block font-medium mt-4 mb-2">
                        Attach Image (Optional)
                    </label>

                    <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="w-full border p-3 rounded-lg"
                    />

                    <p className="text-sm text-gray-500 mt-2">
                        Accepted formats: JPG, JPEG, PNG.
                        Maximum size: 5 MB.
                    </p>

                    <button
                        type="submit"
                        className="mt-4 bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-lg"
                    >
                        {editId ? "Update Report" : "Submit Report"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="mt-4 ml-3 bg-gray-500 text-white px-5 py-2 rounded-lg"
                        >
                            Cancel
                        </button>
                    )}

                </form>

                {success && (
                    <p className="mt-4 text-green-600 font-bold">
                        {success}
                    </p>
                )}

                {error && (
                    <p className="mt-4 text-red-600 font-bold">
                        {error}
                    </p>
                )}

            </div>

            {/* Existing Reports */}

            <div className="mt-8 bg-white p-6 rounded-xl shadow-md">

                <h2 className="text-xl font-bold text-purple-800 mb-4">
                    Existing Incident Reports
                </h2>

                {tasks.length === 0 ? (
                    <p className="text-gray-500">
                        No incident reports found.
                    </p>
                ) : (

                    tasks.map((task) => (

                        <div
                            key={task._id}
                            className="border rounded-lg p-4 mb-4"
                        >

                            <h3 className="text-lg font-bold text-purple-900">
                                {task.title}
                            </h3>

                            <p className="mt-2 text-gray-600">
                                {task.description}
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                                Status: {task.status}
                            </p>

                            {task.imageUrl && (
                                <img
                                    src={task.imageUrl}
                                    alt="Incident attachment"
                                    className="mt-3 w-40 rounded-lg"
                                />
                            )}

                            {/* Edit button */}

                            {currentUser &&
                                (
                                    currentUser.role === "admin" ||
                                    task.createdBy?.toString() === currentUser._id
                                ) && (
                                    <button
                                        onClick={() => handleEdit(task)}
                                        className="mt-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                                    >
                                        Edit Report
                                    </button>
                                )}

                            {/* Delete button - Admin only */}

                            {currentUser?.role === "admin" && (
                                <button
                                    onClick={() => handleDelete(task._id)}
                                    className="mt-3 ml-3 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
                                >
                                    Delete Report
                                </button>
                            )}

                        </div>

                    ))

                )}

            </div>

        </div>
    );
}

export default IncidentReports;