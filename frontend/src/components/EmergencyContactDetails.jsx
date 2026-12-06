import React from "react";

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

    return (
        <div className="bg-white p-5 rounded-xl shadow-md mb-4">

            <p>Name: {contactName}</p>
            <p>Email: {email}</p>
            <p>Phone: {phone}</p>
            <p>Relationship: {relationship}</p>

            {canManageContact && (
                <>
                    <button
                        onClick={() => setEditContact({
                            contactName,
                            email,
                            phone,
                            relationship,
                            _id
                        })}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded mt-3"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => deleteEmergencyContact(_id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded mt-3 ml-3"
                    >
                        Delete
                    </button>
                </>
            )}

        </div>
    );
};

export default EmergencyContactDetails;