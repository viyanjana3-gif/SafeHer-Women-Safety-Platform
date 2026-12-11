import React, { useState, useEffect } from "react";

import {
    FileWarning,
    FileText,
    ShieldCheck,
    AlertCircle,
    CheckCircle2,
    Loader2
} from "lucide-react";

import {
    addTasks,
    getTasks,
    updateTasks,
    deleteTasks
} from "../services/TaskApi";

import { getProfile } from "../services/AuthApi";

import IncidentReportForm from "../components/IncidentReportForm";
import IncidentReportCard from "../components/IncidentReportCard";

function IncidentReports() {

    const [title, setTitle] = useState("");
    const [report, setReport] = useState("");
    const [file, setFile] = useState(null);

    const [tasks, setTasks] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);

    const [editId, setEditId] = useState(null);

    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    // Fetch incident reports
    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(Array.isArray(data) ? data : []);
        } catch (err) {
            setError("Failed to load incident reports.");
        }
    };

    // Fetch logged-in user
    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            setCurrentUser(data.user);
        } catch (err) {
            setError("Unable to load user profile.");
        }
    };

    // Load data
    useEffect(() => {

        const loadData = async () => {

            setLoading(true);

            await Promise.all([
                fetchTasks(),
                fetchProfile()
            ]);

            setLoading(false);
        };

        loadData();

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

        if (file && file.size > 5 * 1024 * 1024) {
            setError("Image size must not exceed 5 MB.");
            return;
        }

        setSubmitting(true);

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

                setSuccess("Incident report updated successfully!");

            } else {

                await addTasks(task);

                setSuccess("Incident report submitted successfully!");
            }

            resetForm();

            await fetchTasks();

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Failed to save incident report."
            );

        } finally {

            setSubmitting(false);

        }
    };

    // Reset form
    const resetForm = () => {
        setTitle("");
        setReport("");
        setFile(null);
        setEditId(null);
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
        resetForm();
        setSuccess("");
        setError("");
    };

    // Delete report
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this incident report?"
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {

            await deleteTasks(id);

            setSuccess("Incident report deleted successfully!");

            if (editId === id) {
                resetForm();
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

        <div className="flex-1 min-h-screen bg-[#fff7fa] p-4 sm:p-6 lg:p-8">

            {/* Page Heading */}
            <div className="mb-8">

                <div className="flex items-center gap-3">

                    <div className="bg-pink-100 p-3 rounded-2xl">
                        <FileWarning size={28} className="text-pink-600" />
                    </div>

                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-purple-950">
                            Incident Reports
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Your voice matters. Report incidents and help create safer communities.
                        </p>
                    </div>

                </div>

            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

                <div className="bg-white border border-pink-100 rounded-2xl p-5 flex items-center gap-4 shadow-sm">

                    <div className="bg-pink-100 p-3 rounded-xl">
                        <FileText className="text-pink-600" size={25} />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Reports
                        </p>

                        <h2 className="text-2xl font-bold text-purple-950">
                            {tasks.length}
                        </h2>
                    </div>

                </div>

                <div className="bg-white border border-pink-100 rounded-2xl p-5 flex items-center gap-4 shadow-sm">

                    <div className="bg-purple-100 p-3 rounded-xl">
                        <ShieldCheck className="text-purple-600" size={25} />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Pending Reports
                        </p>

                        <h2 className="text-2xl font-bold text-purple-950">
                            {tasks.filter(task => task.status === "Pending").length}
                        </h2>
                    </div>

                </div>

            </div>

            {/* Messages */}
            {success && (
                <div className="mb-5 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl flex items-center gap-2">
                    <CheckCircle2 size={20} />
                    {success}
                </div>
            )}

            {error && (
                <div className="mb-5 bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex items-center gap-2">
                    <AlertCircle size={20} />
                    {error}
                </div>
            )}

            {/* Report Form */}
            <div className="mb-8">

                <IncidentReportForm
                    title={title}
                    setTitle={setTitle}
                    report={report}
                    setReport={setReport}
                    file={file}
                    setFile={setFile}
                    editId={editId}
                    handleSubmit={handleSubmit}
                    handleCancel={handleCancel}
                />

            </div>

            {/* Existing Reports */}
            <div>

                <div className="flex items-center justify-between flex-wrap gap-3 mb-5">

                    <h2 className="text-xl font-bold text-purple-950">
                        Existing Incident Reports
                    </h2>

                    <span className="bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-semibold">
                        {tasks.length} Reports
                    </span>

                </div>

                {loading ? (

                    <div className="bg-white rounded-2xl p-10 text-center border border-pink-100">

                        <Loader2 className="animate-spin text-pink-600 mx-auto mb-3" size={28} />

                        <p className="text-gray-500">
                            Loading incident reports...
                        </p>

                    </div>

                ) : tasks.length === 0 ? (

                    <div className="bg-white rounded-2xl p-10 text-center border border-pink-100">

                        <FileWarning className="mx-auto text-pink-400 mb-3" size={35} />

                        <h3 className="text-lg font-bold text-purple-950">
                            No Incident Reports Yet
                        </h3>

                        <p className="text-sm text-gray-500 mt-2">
                            Your submitted reports will appear here.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                        {tasks.map(task => (

                            <IncidentReportCard
                                key={task._id}
                                task={task}
                                currentUser={currentUser}
                                handleEdit={handleEdit}
                                handleDelete={handleDelete}
                            />

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
}

export default IncidentReports;