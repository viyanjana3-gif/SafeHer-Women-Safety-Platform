import React from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import EmergencyContacts from "./pages/EmergencyContacts";
import SafetyMap from "./pages/SafetyMap";
import IncidentReports from "./pages/IncidentReports";
import Settings from "./pages/Settings";
import Crash from "./pages/Crash";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Workspace from "./pages/Workspace";

import SafetyData from "./components/SafetyData";
import ErrorBoundary from "./components/ErrorBoundary";

import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

const App = () => {

    return (

        <div>

            <Navbar />

            <div className="flex min-h-screen">

                <Sidebar />

                <main className="flex-1">

                    <ErrorBoundary>

                        <Routes>

                            <Route path="/" element={<Dashboard />} />

                            <Route
                                path="/emergency-contacts"
                                element={<EmergencyContacts />}
                            />

                            <Route
                                path="/safety-map"
                                element={<SafetyMap />}
                            />

                            <Route
                                path="/incident-reports"
                                element={<IncidentReports />}
                            />

                            <Route
                                path="/settings"
                                element={<Settings />}
                            />

                            <Route
                                path="/safety-data"
                                element={<SafetyData />}
                            />

                            <Route
                                path="/crash"
                                element={<Crash />}
                            />

                            <Route
                                path="/workspace"
                                element={<Workspace />}
                            />

                            <Route
                                path="/login"
                                element={<Login />}
                            />

                            <Route
                                path="/register"
                                element={<Register />}
                            />

                            <Route
                                path="*"
                                element={<Navigate to="/" />}
                            />

                        </Routes>

                    </ErrorBoundary>

                </main>

            </div>

            <Footer />

        </div>

    );

};

export default App;