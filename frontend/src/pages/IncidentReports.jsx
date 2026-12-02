
import React, { useState } from "react";
import { addTasks } from "../services/TaskApi";

function IncidentReports() {

    const [title, setTitle] = useState("");
    const [report, setReport] = useState("");
    const [file, setFile] = useState(null);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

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
                title: title,
                description: report,
                status: "Pending",
                priority: "Medium",
                file: file
            };

            await addTasks(task);

            setSuccess("Incident Report Submitted Successfully!");

            setTitle("");
            setReport("");
            setFile(null);

            e.target.reset();

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to submit incident report."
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

            <div className="mt-8 bg-white p-6 rounded-xl shadow-md">

                <h2 className="text-xl font-bold text-purple-800 mb-4">
                    Submit an Incident Report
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
                        Accepted formats: JPG, JPEG, PNG. Maximum size: 5 MB.
                    </p>

                    <button
                        type="submit"
                        className="mt-4 bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-lg"
                    >
                        Submit Report
                    </button>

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

        </div>
    );
}

export default IncidentReports;
