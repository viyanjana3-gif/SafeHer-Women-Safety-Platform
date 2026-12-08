import React, { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

// Hospital marker
const hospitalIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      background-color: red;
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      border: 2px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    ">H</div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

// Police station marker
const policeIcon = L.divIcon({
  className: "",
  html: `
    <div style="
      background-color: #2563eb;
      color: white;
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      border: 2px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    ">P</div>
  `,
  iconSize: [30, 30],
  iconAnchor: [15, 15],
});

// Update map when user location changes
function MapUpdater({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(
        [position.lat, position.lon],
        14,
        { duration: 1.5 }
      );
    }
  }, [position, map]);

  return null;
}

function MapView({ position, nearbyPlaces = [] }) {
  const defaultCenter = [20.5937, 78.9629];

  const center = position
    ? [position.lat, position.lon]
    : defaultCenter;

  return (
    <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden">

      <MapContainer
        center={center}
        zoom={position ? 14 : 5}
        scrollWheelZoom={true}
        className="w-full h-full"
      >

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater position={position} />

        {/* User location */}
        {position && (
          <Marker position={[position.lat, position.lon]}>
            <Popup>
              <strong>Your Current Location</strong>
            </Popup>
          </Marker>
        )}

        {/* Nearby hospitals and police stations */}
        {nearbyPlaces.map((place) => (
          <Marker
            key={`${place.type}-${place.id}`}
            position={[place.lat, place.lon]}
            icon={
              place.type === "hospital"
                ? hospitalIcon
                : policeIcon
            }
          >
            <Popup>
              <div>
                <strong>{place.name}</strong>

                <p>
                  {place.type === "hospital"
                    ? "Hospital"
                    : "Police Station"}
                </p>

                {place.address && (
                  <p>{place.address}</p>
                )}
              </div>
            </Popup>
          </Marker>
        ))}

      </MapContainer>
    </div>
  );
}

export default MapView;