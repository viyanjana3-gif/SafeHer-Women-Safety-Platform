import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    UserRound,
    Mail,
    Phone,
    Heart,
    UserPlus,
    Save,
    CheckCircle2,
    AlertCircle
} from "lucide-react";

import emergencyContactSchema from "../lib/emergencyContactSchema";

const EmergencyContactForm = ({
    addEmergencyContact,
    editContact,
    updateEmergencyContact
}) => {

    const [success, setSuccess] = useState("");
    const [submitError, setSubmitError] = useState("");

    const {
        register,
        reset,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(emergencyContactSchema),
        defaultValues: {
            contactName: "",
            email: "",
            phone: "",
            relationship: ""
        }
    });

    // Load contact details when editing
    useEffect(() => {
        if (editContact) {
            reset(editContact);
            setSuccess("");
            setSubmitError("");
        } else {
            reset({
                contactName: "",
                email: "",
                phone: "",
                relationship: ""
            });
        }
    }, [editContact, reset]);

    // Handle form submission
    const submit = async (data) => {

        setSuccess("");
        setSubmitError("");

        try {
            if (editContact) {

                await updateEmergencyContact({
                    ...data,
                    _id: editContact._id
                });

                setSuccess("Emergency contact updated successfully!");

            } else {

                await addEmergencyContact(data);

                setSuccess("Emergency contact added successfully!");
            }

            reset();

        } catch (error) {

            setSubmitError(
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        }
    };

    const inputClass = (field) =>
        `w-full border rounded-xl py-3 pl-11 pr-4 outline-none transition
        focus:ring-2 focus:ring-pink-200 focus:border-pink-400
        ${errors[field]
            ? "border-red-400 bg-red-50"
            : "border-pink-100 bg-white"
        }`;

    return (
        <div className="bg-white border border-pink-100 rounded-2xl shadow-sm p-5 sm:p-7">

            {/* Form Heading */}
            <div className="flex items-center gap-3 mb-6">

                <div className="bg-pink-100 p-3 rounded-xl">
                    {editContact ? (
                        <Save className="text-pink-600" size={23} />
                    ) : (
                        <UserPlus className="text-pink-600" size={23} />
                    )}
                </div>

                <div>
                    <h2 className="text-xl font-bold text-purple-950">
                        {editContact
                            ? "Update Emergency Contact"
                            : "Add Emergency Contact"}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Enter the details of someone you trust.
                    </p>
                </div>

            </div>

            <form onSubmit={handleSubmit(submit)}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {/* Contact Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Contact Name
                        </label>

                        <div className="relative">
                            <UserRound
                                className="absolute left-3 top-3.5 text-pink-400"
                                size={19}
                            />

                            <input
                                {...register("contactName")}
                                placeholder="Enter contact name"
                                className={inputClass("contactName")}
                            />
                        </div>

                        {errors.contactName && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.contactName.message}
                            </p>
                        )}
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                className="absolute left-3 top-3.5 text-pink-400"
                                size={19}
                            />

                            <input
                                type="email"
                                {...register("email")}
                                placeholder="Enter email address"
                                className={inputClass("email")}
                            />
                        </div>

                        {errors.email && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Phone Number
                        </label>

                        <div className="relative">
                            <Phone
                                className="absolute left-3 top-3.5 text-pink-400"
                                size={19}
                            />

                            <input
                                type="tel"
                                {...register("phone")}
                                placeholder="Enter phone number"
                                className={inputClass("phone")}
                            />
                        </div>

                        {errors.phone && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.phone.message}
                            </p>
                        )}
                    </div>

                    {/* Relationship */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Relationship
                        </label>

                        <div className="relative">
                            <Heart
                                className="absolute left-3 top-3.5 text-pink-400"
                                size={19}
                            />

                            <select
                                {...register("relationship")}
                                className={inputClass("relationship")}
                            >
                                <option value="">Select relationship</option>
                                <option value="Family">Family</option>
                                <option value="Friend">Friend</option>
                                <option value="Guardian">Guardian</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        {errors.relationship && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.relationship.message}
                            </p>
                        )}
                    </div>

                </div>

                {/* Submit Button */}
                <div className="mt-7">

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto flex items-center justify-center gap-2
                        bg-pink-600 hover:bg-pink-700 disabled:opacity-60
                        text-white font-semibold px-7 py-3 rounded-xl
                        shadow-sm transition"
                    >
                        {editContact ? (
                            <Save size={18} />
                        ) : (
                            <UserPlus size={18} />
                        )}

                        {isSubmitting
                            ? "Saving..."
                            : editContact
                                ? "Update Contact"
                                : "Add Contact"}
                    </button>

                </div>

            </form>

            {/* Success Message */}
            {success && (
                <div className="mt-5 flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 p-3 rounded-xl">
                    <CheckCircle2 size={19} />
                    <p className="text-sm font-medium">{success}</p>
                </div>
            )}

            {/* Error Message */}
            {submitError && (
                <div className="mt-5 flex items-center gap-2 bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl">
                    <AlertCircle size={19} />
                    <p className="text-sm">{submitError}</p>
                </div>
            )}

        </div>
    );
};

export default EmergencyContactForm;