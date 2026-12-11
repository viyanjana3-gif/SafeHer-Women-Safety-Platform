import React, { useState } from "react";
import {
  MapPin,
  Hospital,
  Building2,
  Navigation,
  Loader2,
  AlertCircle,
} from "lucide-react";

import MapView from "../components/MapView";

function SafetyMap() {
  const [position, setPosition] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [placeError, setPlaceError] = useState("");

  // Fetch nearby places from our SafeHer backend
  const getNearbyPlaces = async (latitude, longitude) => {
    try {
      const response = await fetch(
       `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/safety-map/nearby?lat=${latitude}&lon=${longitude}&radius=15000`
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to retrieve nearby places."
        );
      }

      setNearbyPlaces(result.data || []);
      setPlaceError("");

      console.log("Nearby places loaded:", result.data);

    } catch (error) {
      console.error("Nearby places error:", error);

      setNearbyPlaces([]);
      setPlaceError(
        error.message || "Unable to load nearby places."
      );
    }
  };

  // Get current location
  const getCurrentLocation = () => {
    setLocationError("");
    setPlaceError("");
    setNearbyPlaces([]);

    if (!navigator.geolocation) {
      setLocationError(
        "Geolocation is not supported by your browser."
      );
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (location) => {
        const latitude = location.coords.latitude;
        const longitude = location.coords.longitude;

        const userPosition = {
          lat: latitude,
          lon: longitude,
        };

        setPosition(userPosition);

        console.log("User location:", userPosition);

        await getNearbyPlaces(latitude, longitude);

        setLoading(false);
      },

      (error) => {
        setLoading(false);

        switch (error.code) {
          case error.PERMISSION_DENIED:
            setLocationError(
              "Location permission denied. Please allow location access."
            );
            break;

          case error.POSITION_UNAVAILABLE:
            setLocationError(
              "Your current location is unavailable."
            );
            break;

          case error.TIMEOUT:
            setLocationError(
              "Location request timed out. Please try again."
            );
            break;

          default:
            setLocationError(
              "Unable to get your current location."
            );
        }
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  const hospitals = nearbyPlaces.filter(
    (place) => place.type === "hospital"
  );

  const policeStations = nearbyPlaces.filter(
    (place) => place.type === "police"
  );

  return (
    <div className="flex-1 min-h-screen bg-pink-50 p-6">

      {/* Page Heading */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-purple-900">
          Safety Map
        </h1>

        <p className="mt-2 text-gray-600">
          Find nearby hospitals and police stations
          to stay aware of your surroundings.
        </p>
      </div>

      {/* Location Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-pink-100 mb-6">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="bg-pink-100 p-3 rounded-xl">
              <MapPin className="text-pink-600" size={25} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-purple-900">
                Your Location
              </h2>

              <p className="text-sm text-gray-500">
                Find emergency services near you.
              </p>
            </div>
          </div>

          <button
            onClick={getCurrentLocation}
            disabled={loading}
            className="flex items-center justify-center gap-2 bg-pink-600 hover:bg-pink-700 disabled:bg-pink-300 text-white px-6 py-3 rounded-xl font-semibold transition"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Finding Nearby Places...
              </>
            ) : (
              <>
                <Navigation size={20} />
                Find My Location
              </>
            )}
          </button>

        </div>

        {locationError && (
          <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
            <AlertCircle size={20} />
            <p className="text-sm">{locationError}</p>
          </div>
        )}

        {position && (
          <div className="mt-4 bg-green-50 text-green-700 p-3 rounded-lg text-sm">
            <p className="font-semibold">
              Your location was found successfully.
            </p>

            <p className="mt-1">
              Latitude: {position.lat.toFixed(6)}
            </p>

            <p>
              Longitude: {position.lon.toFixed(6)}
            </p>
          </div>
        )}

      </div>

      {/* Map */}
      <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-pink-100 mb-6">

        <h2 className="text-xl font-bold text-purple-900 mb-4">
          Nearby Emergency Services
        </h2>

        <MapView
          position={position}
          nearbyPlaces={nearbyPlaces}
        />

        <div className="flex flex-wrap gap-6 mt-4 text-sm text-gray-600">

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-red-600 rounded-full"></span>
            Hospitals
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-600 rounded-full"></span>
            Police Stations
          </div>

        </div>
      </div>

      {/* Nearby Places */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Hospitals */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-pink-100">

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-red-100 p-3 rounded-xl">
              <Hospital className="text-red-600" size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-purple-900">
                Nearby Hospitals
              </h2>

              <p className="text-sm text-gray-500">
                {hospitals.length} locations found
              </p>
            </div>

          </div>

          {hospitals.length > 0 ? (
            <div className="space-y-3">
              {hospitals.map((hospital) => (
                <div
                  key={hospital.id}
                  className="border border-red-100 p-3 rounded-lg"
                >
                  <h3 className="font-semibold text-gray-800">
                    {hospital.name}
                  </h3>

                  {hospital.address && (
                    <p className="text-sm text-gray-500 mt-1">
                      {hospital.address}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              {loading
                ? "Searching for nearby hospitals..."
                : placeError
                  ? "Hospital information is temporarily unavailable."
                  : position
                    ? "No hospitals found in this search."
                    : "Click Find My Location to search for hospitals."}
            </p>
          )}

        </div>

        {/* Police Stations */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-pink-100">

          <div className="flex items-center gap-3 mb-5">

            <div className="bg-blue-100 p-3 rounded-xl">
              <Building2 className="text-blue-600" size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-purple-900">
                Nearby Police Stations
              </h2>

              <p className="text-sm text-gray-500">
                {policeStations.length} locations found
              </p>
            </div>

          </div>

          {policeStations.length > 0 ? (
            <div className="space-y-3">
              {policeStations.map((station) => (
                <div
                  key={station.id}
                  className="border border-blue-100 p-3 rounded-lg"
                >
                  <h3 className="font-semibold text-gray-800">
                    {station.name}
                  </h3>

                  {station.address && (
                    <p className="text-sm text-gray-500 mt-1">
                      {station.address}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-sm">
              {loading
                ? "Searching for nearby police stations..."
                : placeError
                  ? "Police station information is temporarily unavailable."
                  : position
                    ? "No police stations found in this search."
                    : "Click Find My Location to search for police stations."}
            </p>
          )}

        </div>

      </div>

      {placeError && (
        <div className="mt-5 bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-xl">
          <p className="text-sm">{placeError}</p>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-5">
        Note: Nearby locations are based on OpenStreetMap data.
        Information may be incomplete or outdated.
      </p>

    </div>
  );
}

export default SafetyMap;