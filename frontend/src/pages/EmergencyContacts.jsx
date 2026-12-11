import React, { useState, useEffect } from "react";
import {
    ShieldCheck,
    Users,
    UserPlus,
    Heart,
    Phone,
    Info
} from "lucide-react";

import EmergencyContactForm from "../components/EmergencyContactForm";
import EmergencyContactDetails from "../components/EmergencyContactDetails";

import {
    getUsers,
    addUsers,
    updateUsers,
    deleteUsers
} from "../services/UserApi";

import { getProfile } from "../services/AuthApi";

function EmergencyContacts() {

    const [contacts, setContacts] = useState([]);
    const [editContact, setEditContact] = useState(null);
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch emergency contacts
    const fetchContacts = async () => {
        try {
            const data = await getUsers();
            setContacts(data);
        } catch (error) {
            console.log(error.message);
        }
    };

    // Fetch logged-in user profile
    const fetchProfile = async () => {
        try {
            const data = await getProfile();
            setCurrentUser(data.user);
        } catch (error) {
            console.log(error.message);
        }
    };

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);

            await Promise.all([
                fetchContacts(),
                fetchProfile()
            ]);

            setLoading(false);
        };

        loadData();
    }, []);

    // Add emergency contact
    const addEmergencyContact = async (contact) => {
        try {
            await addUsers(contact);
            await fetchContacts();
        } catch (error) {
            console.log(error.message);
            throw error;
        }
    };

    // Update emergency contact
    const updateEmergencyContact = async (updatedContact) => {
        try {
            await updateUsers(updatedContact._id, updatedContact);
            await fetchContacts();
            setEditContact(null);
        } catch (error) {
            console.log(error.message);
            throw error;
        }
    };

    // Delete emergency contact
    const deleteEmergencyContact = async (id) => {
        try {
            await deleteUsers(id);
            await fetchContacts();
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <div className="min-h-screen flex-1 bg-[#fff7fa] p-4 sm:p-6 lg:p-8">

            {/* Page Heading */}
            <div className="mb-8">

                <div className="flex items-center gap-3 mb-3">

                    <div className="bg-pink-100 p-3 rounded-2xl">
                        <ShieldCheck
                            size={28}
                            className="text-pink-600"
                        />
                    </div>

                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-purple-950">
                            Emergency Contacts
                        </h1>

                        <p className="text-sm text-gray-500 mt-1">
                            Your trusted people, always within reach.
                        </p>
                    </div>

                </div>

                <p className="text-gray-600 text-sm sm:text-base max-w-2xl">
                    Add and manage the people you trust. They can be your
                    family members, friends, or guardians who can support
                    you during an emergency.
                </p>

            </div>

            {/* Information Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

                <div className="bg-white border border-pink-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">

                    <div className="bg-pink-100 p-3 rounded-xl">
                        <Users className="text-pink-600" size={25} />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Saved Contacts
                        </p>

                        <h2 className="text-2xl font-bold text-purple-950">
                            {contacts.length}
                        </h2>
                    </div>

                </div>

                <div className="bg-white border border-pink-100 rounded-2xl p-5 shadow-sm flex items-center gap-4">

                    <div className="bg-purple-100 p-3 rounded-xl">
                        <Heart className="text-purple-600" size={25} />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Safety Network
                        </p>

                        <h2 className="text-lg font-bold text-purple-950">
                            Stay Connected
                        </h2>
                    </div>

                </div>

            </div>

            {/* Add Contact Form */}
            <div className="mb-8">

                <div className="flex items-center gap-2 mb-4">

                    <UserPlus className="text-pink-600" size={22} />

                    <h2 className="text-xl font-bold text-purple-950">
                        {editContact
                            ? "Update Contact Details"
                            : "Add a Trusted Contact"}
                    </h2>

                </div>

                <EmergencyContactForm
                    addEmergencyContact={addEmergencyContact}
                    editContact={editContact}
                    updateEmergencyContact={updateEmergencyContact}
                />

            </div>

            {/* Saved Contacts */}
            <div>

                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">

                    <div className="flex items-center gap-2">

                        <Phone className="text-pink-600" size={22} />

                        <h2 className="text-xl font-bold text-purple-950">
                            Your Saved Contacts
                        </h2>

                    </div>

                    <span className="bg-pink-100 text-pink-700 text-sm font-semibold px-4 py-2 rounded-full">
                        {contacts.length} Contacts
                    </span>

                </div>

                {loading ? (

                    <div className="bg-white rounded-2xl p-10 text-center border border-pink-100">
                        <p className="text-gray-500">
                            Loading emergency contacts...
                        </p>
                    </div>

                ) : contacts.length === 0 ? (

                    <div className="bg-white rounded-2xl p-10 text-center border border-pink-100">

                        <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="text-pink-600" size={30} />
                        </div>

                        <h3 className="text-lg font-bold text-purple-950 mb-2">
                            No Emergency Contacts Yet
                        </h3>

                        <p className="text-gray-500 text-sm">
                            Add your first trusted contact using the form above.
                        </p>

                    </div>

                ) : (

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

                        {contacts.map((contact) => (

                            <EmergencyContactDetails
                                key={contact._id}
                                {...contact}
                                currentUser={currentUser}
                                setEditContact={setEditContact}
                                deleteEmergencyContact={deleteEmergencyContact}
                            />

                        ))}

                    </div>

                )}

            </div>

            {/* Safety Reminder */}
            <div className="mt-8 bg-purple-50 border border-purple-100 rounded-2xl p-5 flex items-start gap-3">

                <Info className="text-purple-600 mt-1 shrink-0" size={21} />

                <div>
                    <h3 className="font-semibold text-purple-950 mb-1">
                        Safety Reminder
                    </h3>

                    <p className="text-sm text-purple-800">
                        Keep your emergency contact details updated and
                        make sure the phone numbers are correct.
                    </p>
                </div>

            </div>

        </div>
    );
}

export default EmergencyContacts;