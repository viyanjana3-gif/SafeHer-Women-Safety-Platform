import React from "react";
import {
    FileText,
    Pencil,
    Trash2,
    CalendarDays,
    ShieldCheck,
    Clock
} from "lucide-react";

function IncidentReportCard({
    task,
    currentUser,
    handleEdit,
    handleDelete
}) {

    const canEdit = currentUser && (
        currentUser.role === "admin" ||
        task.createdBy?.toString() === currentUser._id
    );

    const canDelete = currentUser?.role === "admin";

    const statusStyle = {
        "Pending": "bg-yellow-100 text-yellow-700",
        "In Progress": "bg-blue-100 text-blue-700",
        "Completed": "bg-green-100 text-green-700"
    };

    return (
        <div className="bg-white border border-pink-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-start justify-between gap-3">

                <div className="flex items-start gap-3">

                    <div className="bg-pink-100 p-3 rounded-xl">
                        <FileText className="text-pink-600" size={23} />
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-purple-950">
                            {task.title}
                        </h3>

                        <p className="text-xs text-gray-400 mt-1">
                            Incident Report
                        </p>
                    </div>

                </div>

                <span className={`text-xs font-semibold px-3 py-2 rounded-full whitespace-nowrap ${statusStyle[task.status] || "bg-gray-100 text-gray-600"}`}>
                    {task.status}
                </span>

            </div>

            <p className="text-gray-600 text-sm leading-6 mt-5 whitespace-pre-wrap break-words">
                {task.description}
            </p>

            {task.imageUrl && (
                <img
                    src={task.imageUrl}
                    alt="Incident attachment"
                    className="mt-4 w-full max-h-56 object-cover rounded-xl border border-pink-100"
                />
            )}

            <div className="flex flex-wrap gap-4 mt-5 text-sm text-gray-500">

                <span className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-pink-500" />
                    Priority: {task.priority}
                </span>

                <span className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-pink-500" />
                    {task.createdAt
                        ? new Date(task.createdAt).toLocaleDateString()
                        : "Date unavailable"}
                </span>

            </div>

            {(canEdit || canDelete) && (
                <div className="flex flex-wrap gap-3 mt-5 pt-4 border-t border-pink-100">

                    {canEdit && (
                        <button
                            onClick={() => handleEdit(task)}
                            className="flex items-center gap-2 bg-purple-50 hover:bg-purple-100 text-purple-700 px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                            <Pencil size={16} />
                            Edit
                        </button>
                    )}

                    {canDelete && (
                        <button
                            onClick={() => handleDelete(task._id)}
                            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-xl text-sm font-semibold transition"
                        >
                            <Trash2 size={16} />
                            Delete
                        </button>
                    )}

                </div>
            )}

        </div>
    );
}

export default IncidentReportCard;