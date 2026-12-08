import React from "react";
import { Link } from "react-router-dom";
import {
    ShieldCheck,
    Heart,
    MapPin,
    Users,
    ArrowRight,
    PhoneCall,
    Activity
} from "lucide-react";

import heroImage from "../assets/hero.jpg";

function Welcome() {

    const features = [
        {
            icon: <ShieldCheck size={30} />,
            title: "Emergency SOS",
            description:
                "Quickly access emergency assistance whenever you feel unsafe."
        },
        {
            icon: <Users size={30} />,
            title: "Emergency Contacts",
            description:
                "Stay connected with trusted people who can support you."
        },
        {
            icon: <Activity size={30} />,
            title: "Incident Reporting",
            description:
                "Report safety incidents and maintain important records."
        },
        {
            icon: <MapPin size={30} />,
            title: "Safety Map",
            description:
                "Explore location-related safety information."
        }
    ];

    return (
        <div className="min-h-screen bg-[#fffaf8] text-gray-800">

            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-6 md:px-12 lg:px-20 py-12 lg:py-20">

                {/* Hero Content */}
                <div className="max-w-xl">

                    <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 px-4 py-2 text-sm font-semibold text-pink-700">
                        <Heart size={16} />
                        Empowering Women. Building Safety.
                    </span>

                    <h1 className="mt-7 text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-purple-950">

                        Your Safety.
                        <span className="block text-pink-600">
                            Your Strength.
                        </span>
                        Your Freedom.

                    </h1>

                    <p className="mt-6 text-base md:text-lg leading-8 text-gray-600">

                        Feel confident wherever life takes you.
                        SafeHer brings emergency assistance,
                        trusted contacts and safety tools
                        together in one place.

                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">

                        <Link
                            to="/register"
                            className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-7 py-4 font-semibold text-white shadow-lg shadow-pink-200 transition hover:bg-pink-700"
                        >
                            Get Started
                            <ArrowRight size={19} />
                        </Link>

                        <Link
                            to="/login"
                            className="rounded-xl border-2 border-purple-200 px-7 py-4 font-semibold text-purple-900 transition hover:bg-purple-50"
                        >
                            Login
                        </Link>

                    </div>

                    <div className="mt-10 flex items-center gap-3 text-sm text-gray-500">

                        <ShieldCheck className="text-pink-600" size={22} />

                        Your safety matters. Your voice matters.

                    </div>

                </div>

                {/* Hero Image */}
                <div className="relative mx-auto w-full max-w-lg">

                    <div className="absolute -inset-4 rounded-[35px] bg-pink-200/60 blur-2xl"></div>

                    <img
                        src={heroImage}
                        alt="Confident woman walking through a city"
                        className="relative h-[450px] md:h-[580px] w-full rounded-[30px] object-cover object-center shadow-2xl"
                    />

                    <div className="absolute bottom-6 left-5 right-5 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur-md">

                        <div className="flex items-center gap-3">

                            <div className="rounded-full bg-pink-100 p-3 text-pink-600">
                                <Heart size={23} />
                            </div>

                            <div>
                                <h3 className="font-bold text-purple-950">
                                    Confidence Starts with Safety
                                </h3>

                                <p className="text-sm text-gray-500">
                                    Walk freely. Live confidently.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* Features Section */}
            <section
                id="features"
                className="bg-white px-6 py-20 md:px-12 lg:px-20"
            >

                <div className="mx-auto max-w-3xl text-center">

                    <span className="font-semibold uppercase tracking-widest text-pink-600">
                        What We Offer
                    </span>

                    <h2 className="mt-4 text-3xl md:text-4xl font-bold text-purple-950">
                        Safety Tools Designed for You
                    </h2>

                    <p className="mt-4 leading-7 text-gray-600">
                        Everything you need to stay connected,
                        prepared and informed.
                    </p>

                </div>

                <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

                    {features.map((feature, index) => (

                        <div
                            key={index}
                            className="rounded-2xl border border-pink-100 bg-[#fffaf8] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                        >

                            <div className="mb-5 inline-flex rounded-xl bg-pink-100 p-4 text-pink-600">
                                {feature.icon}
                            </div>

                            <h3 className="text-lg font-bold text-purple-950">
                                {feature.title}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600">
                                {feature.description}
                            </p>

                        </div>

                    ))}

                </div>

            </section>

            {/* About Section */}
            <section
                id="about"
                className="px-6 py-20 md:px-12 lg:px-20"
            >

                <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">

                    <div>

                        <span className="font-semibold uppercase tracking-widest text-pink-600">
                            About SafeHer
                        </span>

                        <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-tight text-purple-950">
                            A Safer World Starts with Empowerment
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600">
                            SafeHer is a women safety and emergency
                            assistance platform designed to bring
                            essential safety features together.
                        </p>

                        <p className="mt-4 leading-8 text-gray-600">
                            Our goal is to help women access emergency
                            assistance, manage trusted contacts and
                            report incidents through one platform.
                        </p>

                        <Link
                            to="/register"
                            className="mt-7 inline-flex items-center gap-2 font-semibold text-pink-600 hover:text-pink-800"
                        >
                            Join SafeHer
                            <ArrowRight size={18} />
                        </Link>

                    </div>

                    <div className="rounded-3xl bg-gradient-to-br from-pink-100 to-purple-100 p-10 md:p-14">

                        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">

                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-pink-100 text-pink-600">
                                <PhoneCall size={30} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-purple-950">
                                You Are Not Alone
                            </h3>

                            <p className="mt-4 leading-7 text-gray-600">
                                Stay connected with trusted contacts
                                and access the safety resources
                                available through SafeHer.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* Final Call To Action */}
            <section className="px-6 py-16 md:px-12 lg:px-20">

                <div className="mx-auto max-w-6xl rounded-3xl bg-gradient-to-r from-pink-600 to-purple-700 px-7 py-14 text-center text-white md:px-16">

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Your Journey Towards Safety Starts Here.
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl leading-7 text-pink-50">
                        Take the first step towards a more confident
                        and connected tomorrow.
                    </p>

                    <Link
                        to="/register"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-purple-800 transition hover:bg-pink-50"
                    >
                        Create Your Account
                        <ArrowRight size={19} />
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Welcome;