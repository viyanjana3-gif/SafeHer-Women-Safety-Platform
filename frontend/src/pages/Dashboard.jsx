import React, { useState, useEffect } from "react";
import { ShieldCheck, Users, FileText, Activity, Heart } from "lucide-react";

import SafetyCard from "../components/SafetyCard";
import SOSButton from "../components/SOSButton";

function Dashboard() {

    const [safetyData, setSafetyData] = useState([]);
    const [loading, setLoading] = useState(true);

    // XSS Auto-Escaping Demo
    const userInput = '<img src=x onerror=alert("Hacked") />';

    useEffect(() => {

        console.log("Dashboard Loaded");

        setTimeout(() => {

            setSafetyData([
                { Name: "Emergency Contacts", Count: "05" },
                { Name: "Safety Check-ins", Count: "12" },
                { Name: "Safety Reports", Count: "03" }
            ]);

            setLoading(false);

        }, 2000);

    }, []);

    return (

        <div className="min-h-screen bg-[#fff8fb] p-5 md:p-8">

            {/* Welcome Section */}
            <div className="mb-8">

                <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                    <Heart size={16} />
                    Welcome to SafeHer
                </span>

                <h1 className="mt-5 text-3xl font-bold text-purple-950 md:text-4xl">
                    Your Safety, Our Priority.
                </h1>

                <p className="mt-3 text-gray-600">
                    Your personal women safety and emergency assistance dashboard.
                </p>

            </div>

            {/* Safety Overview */}
            <div className="mb-8">

                <div className="mb-5 flex items-center gap-2">

                    <ShieldCheck className="text-pink-600" size={25} />

                    <h2 className="text-xl font-bold text-purple-950">
                        Safety Overview
                    </h2>

                </div>

                {loading ? (

                    <p className="rounded-xl bg-white p-6 font-semibold text-purple-700 shadow-sm">
                        Loading Safety Information...
                    </p>

                ) : (

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                        {safetyData.map((item, index) => (

                            <SafetyCard
                                key={index}
                                Name={item.Name}
                                Count={item.Count}
                            />

                        ))}

                    </div>

                )}

            </div>

            {/* Emergency SOS */}
            <div className="mb-8">

                <div className="mb-5 flex items-center gap-2">

                    <Activity className="text-pink-600" size={25} />

                    <h2 className="text-xl font-bold text-purple-950">
                        Emergency Assistance
                    </h2>

                </div>

                <SOSButton />

            </div>

            {/* Safety Reminder */}
            <div className="mb-8 rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-pink-100 p-3 text-pink-600">
                        <Heart size={25} />
                    </div>

                    <h2 className="text-xl font-bold text-purple-950">
                        Safety Reminder
                    </h2>

                </div>

                <p className="mt-4 leading-7 text-gray-600">
                    Stay alert, stay connected, and always keep your trusted
                    emergency contacts updated.
                </p>

            </div>

            {/* XSS Protection Demonstration */}
            <div className="rounded-2xl border border-purple-100 bg-purple-50 p-6">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-purple-100 p-3 text-purple-700">
                        <ShieldCheck size={25} />
                    </div>

                    <h2 className="text-xl font-bold text-purple-950">
                        XSS Protection Demo
                    </h2>

                </div>

                <p className="mt-4 text-sm text-gray-600">
                    React automatically escapes text content instead of
                    executing it as HTML.
                </p>

                <div className="mt-4 break-all rounded-lg bg-white p-4 text-sm text-gray-700">
                    {userInput}
                </div>

            </div>

        </div>

    );

}

export default Dashboard;