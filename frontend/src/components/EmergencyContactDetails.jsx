import React from "react";
import {
    UserRound,
    Mail,
    Phone,
    Heart,
    Pencil,
    Trash2,
    ShieldCheck
} from "lucide-react";

const EmergencyContactDetails = ({
    contactName,
    email,
    phone,
    relationship,
    _id,
    createdBy,
    currentUser,
    setEditContact,
    deleteEmergencyContact
}) => {

    const canManageContact = currentUser && (
        currentUser.role === "admin" ||
        createdBy?.toString() === currentUser._id
    );

    const handleDelete = () => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${contactName}?`
        );

        if (confirmed) {
            deleteEmergencyContact(_id);
        }
    };

    return (
        <div className="group bg-white border border-pink-100 rounded-2xl p-5 shadow-sm hover:shadow-lg hover:border-pink-300 transition duration-300">

            {/* Contact Header */}
            <div className="flex items-center justify-between gap-3 mb-5">

                <div className="flex items-center gap-3">

                    <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center">
                        <UserRound
                            size={27}
                            className="text-pink-600"
                        />
                    </div>

                    <div>
                        <h3 className="text-lg font-bold text-purple-950">
                            {contactName}
                        </h3>

                        <p className="text-sm text-gray-500">
                            {relationship || "Emergency Contact"}
                        </p>
                    </div>

                </div>

                <span className="bg-green-50 text-green-700 text-xs font-semibold px-3 py-2 rounded-full flex items-center gap-1">
                    <ShieldCheck size={14} />
                    Trusted
                </span>

            </div>

            {/* Contact Information */}
            <div className="space-y-4">

                <div className="flex items-center gap-3">

                    <div className="bg-pink-50 p-2 rounded-lg">
                        <Mail size={18} className="text-pink-600" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs text-gray-400">
                            Email Address
                        </p>

                        <p className="text-sm text-gray-700 break-all">
                            {email}
                        </p>
                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <div className="bg-purple-50 p-2 rounded-lg">
                        <Phone size={18} className="text-purple-600" />
                    </div>

                    <div>
                        <p className="text-xs text-gray-400">
                            Phone Number
                        </p>

                        <a
                            href={`tel:${phone}`}
                            className="text-sm font-medium text-purple-800 hover:text-pink-600"
                        >
                            {phone}
                        </a>
                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <div className="bg-pink-50 p-2 rounded-lg">
                        <Heart size={18} className="text-pink-600" />
                    </div>

                    <div>
                        <p className="text-xs text-gray-400">
                            Relationship
                        </p>

                        <p className="text-sm text-gray-700">
                            {relationship}
                        </p>
                    </div>

                </div>

            </div>

            {/* Action Buttons */}
            {canManageContact && (

                <div className="flex gap-3 mt-6 pt-4 border-t border-pink-100">

                    <button
                        onClick={() => setEditContact({
                            contactName,
                            email,
                            phone,
                            relationship,
                            _id
                        })}
                        className="flex-1 flex items-center justify-center gap-2 bg-purple-50 hover:bg-purple-100 text-purple-700 font-semibold py-2.5 rounded-xl transition"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={handleDelete}
                        className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2.5 rounded-xl transition"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>

                </div>

            )}

        </div>
    );
};

export default EmergencyContactDetails;