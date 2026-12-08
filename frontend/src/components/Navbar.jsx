import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShieldCheck, Menu, X } from "lucide-react";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const isWelcomePage = location.pathname === "/";

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/#about" },
        { name: "Features", path: "/#features" }
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-pink-100 bg-white/95 shadow-sm backdrop-blur-md">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">

                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-2"
                >
                    <div className="rounded-xl bg-pink-100 p-2 text-pink-600">
                        <ShieldCheck size={27} />
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-wide text-purple-950">
                            SafeHer
                        </h1>

                        <p className="text-xs text-pink-600">
                            Your Safety, Our Priority
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">

                    {isWelcomePage && navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.path}
                            className="font-medium text-gray-600 transition hover:text-pink-600"
                        >
                            {link.name}
                        </a>
                    ))}

                    <Link
                        to="/login"
                        className="font-semibold text-purple-900 transition hover:text-pink-600"
                    >
                        Login
                    </Link>

                    <Link
                        to="/register"
                        className="rounded-xl bg-pink-600 px-6 py-3 font-semibold text-white shadow-md shadow-pink-200 transition hover:bg-pink-700"
                    >
                        Get Started
                    </Link>

                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-lg p-2 text-purple-900 hover:bg-pink-100 md:hidden"
                    aria-label="Toggle navigation menu"
                >
                    {menuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>

            </div>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="border-t border-pink-100 bg-white px-6 py-5 md:hidden">

                    <div className="flex flex-col gap-5">

                        {isWelcomePage && navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.path}
                                onClick={() => setMenuOpen(false)}
                                className="font-medium text-gray-700 hover:text-pink-600"
                            >
                                {link.name}
                            </a>
                        ))}

                        <Link
                            to="/login"
                            onClick={() => setMenuOpen(false)}
                            className="font-semibold text-purple-900"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            onClick={() => setMenuOpen(false)}
                            className="rounded-lg bg-pink-600 px-5 py-3 text-center font-semibold text-white"
                        >
                            Get Started
                        </Link>

                    </div>

                </div>
            )}

        </nav>
    );
}

export default Navbar;