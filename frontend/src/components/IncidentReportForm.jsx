import React from "react";
import {
    FileText,
    Upload,
    Send,
    Save,
    X
} from "lucide-react";

function IncidentReportForm({
    title,
    setTitle,
    report,
    setReport,
    file,
    setFile,
    editId,
    handleSubmit,
    handleCancel
}) {
    return (
        <div className="bg-white border border-pink-100 rounded-2xl p-6 sm:p-8 shadow-sm">

            <div className="flex items-center gap-3 mb-6">

                <div className="bg-pink-100 p-3 rounded-xl">
                    <FileText className="text-pink-600" size={25} />
                </div>

                <div>
                    <h2 className="text-xl font-bold text-purple-950">
                        {editId ? "Update Incident Report" : "Submit an Incident Report"}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Share the details of a safety incident.
                    </p>
                </div>

            </div>

            <form onSubmit={handleSubmit}>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Incident Title *
                </label>

                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter incident title"
                    className="w-full border border-pink-100 rounded-xl p-3 mb-5 outline-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
                    required
                />

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Incident Description *
                </label>

                <textarea
                    value={report}
                    onChange={(e) => setReport(e.target.value)}
                    placeholder="Describe what happened..."
                    rows="5"
                    className="w-full border border-pink-100 rounded-xl p-3 mb-5 outline-none resize-none focus:ring-2 focus:ring-pink-200 focus:border-pink-400"
                    required
                />

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Attach Image (Optional)
                </label>

                <div className="border-2 border-dashed border-pink-200 bg-pink-50 rounded-xl p-5 text-center">

                    <Upload className="mx-auto text-pink-500 mb-2" size={28} />

                    <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) => setFile(e.target.files[0] || null)}
                        className="w-full text-sm text-gray-600"
                    />

                    {file && (
                        <p className="text-sm text-green-700 mt-2">
                            Selected: {file.name}
                        </p>
                    )}

                    <p className="text-xs text-gray-500 mt-2">
                        JPG, JPEG, PNG | Maximum size: 5 MB
                    </p>

                </div>

                <div className="flex flex-wrap gap-3 mt-6">

                    <button
                        type="submit"
                        className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 py-3 rounded-xl transition"
                    >
                        {editId ? <Save size={18} /> : <Send size={18} />}

                        {editId ? "Update Report" : "Submit Report"}
                    </button>

                    {editId && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold px-6 py-3 rounded-xl transition"
                        >
                            <X size={18} />
                            Cancel
                        </button>
                    )}

                </div>

            </form>

        </div>
    );
}

export default IncidentReportForm;