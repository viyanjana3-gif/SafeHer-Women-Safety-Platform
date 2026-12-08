import React from "react";
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Heart,
    ArrowUp
} from "lucide-react";

function Footer() {

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/#about" },
        { name: "Features", path: "/#features" },
        { name: "Login", path: "/login" },
        { name: "Register", path: "/register" }
    ];

    const safetyLinks = [
        { name: "Dashboard", path: "/dashboard" },
        { name: "Emergency Contacts", path: "/emergency-contacts" },
        { name: "Safety Map", path: "/safety-map" },
        { name: "Incident Reports", path: "/incident-reports" }
    ];

    return (
        <footer className="bg-purple-950 text-white">

            {/* Main Footer */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 md:px-10">

                {/* Brand Section */}
                <div>

                    <Link to="/" className="flex items-center gap-3">

                        <div className="rounded-xl bg-pink-100 p-3 text-pink-600">
                            <ShieldCheck size={28} />
                        </div>

                        <h2 className="text-2xl font-bold">
                            SafeHer
                        </h2>

                    </Link>

                    <p className="mt-5 text-sm leading-7 text-purple-200">
                        Your safety, your strength, your freedom.
                        SafeHer brings essential women safety and
                        emergency assistance features together
                        in one platform.
                    </p>

                </div>

                {/* Quick Links */}
                <div>

                    <h3 className="mb-5 text-lg font-bold text-pink-300">
                        Quick Links
                    </h3>

                    <ul className="space-y-3">

                        {quickLinks.map((link) => (
                            <li key={link.name}>

                                <Link
                                    to={link.path}
                                    className="text-sm text-purple-100 transition hover:text-pink-300"
                                >
                                    {link.name}
                                </Link>

                            </li>
                        ))}

                    </ul>

                </div>

                {/* Safety Features */}
                <div>

                    <h3 className="mb-5 text-lg font-bold text-pink-300">
                        Safety Features
                    </h3>

                    <ul className="space-y-3">

                        {safetyLinks.map((link) => (
                            <li key={link.name}>

                                <Link
                                    to={link.path}
                                    className="text-sm text-purple-100 transition hover:text-pink-300"
                                >
                                    {link.name}
                                </Link>

                            </li>
                        ))}

                    </ul>

                </div>

                {/* Safety Message */}
                <div>

                    <h3 className="mb-5 text-lg font-bold text-pink-300">
                        Our Purpose
                    </h3>

                    <p className="text-sm leading-7 text-purple-100">
                        We believe every woman deserves to feel
                        confident, supported and informed.
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-pink-300">

                        <Heart size={18} />

                        <span className="text-sm font-medium">
                            Empowering Women
                        </span>

                    </div>

                </div>

            </div>

            {/* Bottom Footer */}
            <div className="border-t border-purple-800">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center sm:flex-row md:px-10">

                    <p className="text-sm text-purple-200">
                        © 2026 SafeHer. All rights reserved.
                    </p>

                    <p className="text-sm text-purple-200">
                        Made with <Heart size={14} className="inline text-pink-400" /> for a safer tomorrow.
                    </p>

                    <button
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        })}
                        className="flex items-center gap-2 rounded-lg bg-pink-600 px-4 py-2 text-sm font-semibold transition hover:bg-pink-700"
                    >
                        Back to Top
                        <ArrowUp size={16} />
                    </button>

                </div>

            </div>

        </footer>
    );
}

export default Footer;