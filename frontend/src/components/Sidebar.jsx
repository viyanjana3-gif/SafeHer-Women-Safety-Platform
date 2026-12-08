import React from "react";
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    MapPin,
    FileText,
    MessageSquare,
    Settings,
    ShieldCheck,
    Bug
} from "lucide-react";

const Sidebar = () => {

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: <LayoutDashboard size={20} />
        },
        {
            name: "Emergency Contacts",
            path: "/emergency-contacts",
            icon: <Users size={20} />
        },
        {
            name: "Safety Map",
            path: "/safety-map",
            icon: <MapPin size={20} />
        },
        {
            name: "Incident Reports",
            path: "/incident-reports",
            icon: <FileText size={20} />
        },
        {
            name: "Workspace",
            path: "/workspace",
            icon: <MessageSquare size={20} />
        },
        {
            name: "Settings",
            path: "/settings",
            icon: <Settings size={20} />
        },
        {
            name: "Safety Data",
            path: "/safety-data",
            icon: <ShieldCheck size={20} />
        },
        {
            name: "Crash Demo",
            path: "/crash",
            icon: <Bug size={20} />
        }
    ];

    return (

        <aside className="min-h-full w-64 shrink-0 border-r border-pink-100 bg-white p-5">

            {/* Sidebar Heading */}
            <div className="mb-8">

                <h2 className="text-xl font-bold text-purple-950">
                    SafeHer Menu
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                    Manage your safety
                </p>

            </div>

            {/* Navigation Links */}
            <nav className="space-y-2">

                {menuItems.map((item) => (

                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>

                            `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                                isActive
                                    ? "bg-pink-600 text-white shadow-md shadow-pink-200"
                                    : "text-gray-600 hover:bg-pink-50 hover:text-pink-700"
                            }`

                        }
                    >

                        {item.icon}

                        <span>{item.name}</span>

                    </NavLink>

                ))}

            </nav>

            {/* Sidebar Bottom Message */}
            <div className="mt-10 rounded-xl bg-pink-50 p-4">

                <div className="flex items-center gap-2 text-pink-700">

                    <ShieldCheck size={20} />

                    <span className="text-sm font-bold">
                        Stay Safe
                    </span>

                </div>

                <p className="mt-2 text-xs leading-5 text-gray-600">
                    Stay connected with your trusted contacts and keep your safety information updated.
                </p>

            </div>

        </aside>

    );

};

export default Sidebar;