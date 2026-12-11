import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { MapPin, Loader2, ShieldAlert } from "lucide-react";
import { prepareSOSAlert } from "../services/SOSApi";

function SOSButton() {

    const [isActive, setIsActive] = useState(false);
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState(null);
    const [alertData, setAlertData] = useState(null);
    const [error, setError] = useState("");

    const handleSOS = () => {

        setError("");
        setAlertData(null);
        setLocation(null);
        setIsActive(false);

        if (!navigator.geolocation) {
            setError("Location is not supported by your browser.");
            return;
        }

        setLoading(true);

        navigator.geolocation.getCurrentPosition(

            async (position) => {

                const currentLocation = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };

                setLocation(currentLocation);

                try {

                    const result = await prepareSOSAlert(currentLocation);

                    setAlertData(result);
                    setIsActive(true);

                } catch (error) {

                    setError(
                        error.response?.data?.message ||
                        "Unable to prepare emergency alert."
                    );

                } finally {

                    setLoading(false);

                }
            },

            (error) => {

                setLoading(false);

                if (error.code === 1) {
                    setError("Please allow location access.");
                } else {
                    setError("Unable to retrieve your location.");
                }
            },

            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    };

    return (

        <div className="bg-pink-50 p-6 rounded-xl text-center shadow-md">

            <div className="flex justify-center mb-3">
                <ShieldAlert size={32} className="text-red-600" />
            </div>

            <h2 className="text-xl font-bold text-purple-800">
                Emergency Assistance
            </h2>

            <p className="mt-2 text-gray-600">
                Press SOS to prepare your emergency alert.
            </p>

            <Button
                onClick={handleSOS}
                variant="destructive"
                size="lg"
                disabled={loading}
                className="mt-5 rounded-full px-10 py-4 text-xl"
            >

                {loading ? (
                    <>
                        <Loader2 className="animate-spin mr-2" />
                        Processing...
                    </>
                ) : (
                    isActive ? "SOS ACTIVATED" : "SOS"
                )}

            </Button>

            {location && (
                <div className="mt-5 bg-white p-4 rounded-xl">

                    <p className="text-green-600 font-bold flex justify-center items-center gap-2">
                        <MapPin size={18} />
                        Location Retrieved Successfully!
                    </p>

                    <a
                        href={`https://www.google.com/maps?q=${location.latitude},${location.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pink-700 underline text-sm mt-2 inline-block"
                    >
                        View My Location
                    </a>

                </div>
            )}

            {alertData && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">

                    <h3 className="text-green-700 font-bold">
                        Emergency Alert Prepared!
                    </h3>

                    <p className="text-sm text-gray-600 mt-2">
                        Emergency contacts found: {alertData.contactCount}
                    </p>

                    <p className="text-xs text-gray-500 mt-2">
                        Your location is ready for the notification service.
                    </p>

                </div>
            )}

            {error && (
                <p className="mt-4 text-red-600 text-sm font-medium">
                    {error}
                </p>
            )}

            <p className="mt-3 text-sm text-gray-500">
                Your safety matters!
            </p>

        </div>
    );
}

export default SOSButton;