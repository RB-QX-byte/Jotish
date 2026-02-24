import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Re-fit map bounds when city positions change
const MapUpdater = ({ positions }) => {
    const map = useMap();
    useEffect(() => {
        if (positions && positions.length > 0) {
            const group = new L.featureGroup(positions.map(p => L.marker([p.lat, p.lng])));
            map.fitBounds(group.getBounds(), { padding: [50, 50], maxZoom: 10 });
        }
    }, [map, positions]);
    return null;
};

// Known coordinates for cities that commonly appear in the API data
const cityCoordinates = {
    'New York': { lat: 40.7128, lng: -74.0060 },
    'London': { lat: 51.5074, lng: -0.1278 },
    'Tokyo': { lat: 35.6762, lng: 139.6503 },
    'Mumbai': { lat: 19.0760, lng: 72.8777 },
    'Delhi': { lat: 28.7041, lng: 77.1025 },
    'Sydney': { lat: -33.8688, lng: 151.2093 },
    'Paris': { lat: 48.8566, lng: 2.3522 },
    'Berlin': { lat: 52.5200, lng: 13.4050 },
    'Toronto': { lat: 43.6532, lng: -79.3832 },
    'Dubai': { lat: 25.2048, lng: 55.2708 },
    'Singapore': { lat: 1.3521, lng: 103.8198 },
    'São Paulo': { lat: -23.5505, lng: -46.6333 },
};

// Deterministic fallback for unknown cities – maps a city name string to
// a lat/lng pair that stays on-screen and within valid ranges
const getHashCoord = (str, isLat) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = ((hash << 5) - hash) + str.charCodeAt(i);
        hash |= 0;
    }
    const normalized = (Math.abs(hash) % 1000) / 1000; // 0..1
    return isLat
        ? normalized * 140 - 70    // lat:  -70 .. 70
        : normalized * 320 - 160;  // lng: -160 .. 160
};

export const CityMapDP = ({ data }) => {
    const cityCount = {};

    data.forEach(item => {
        const city = item.city || item.employee_city || 'Unknown';
        if (city !== 'Unknown') {
            cityCount[city] = (cityCount[city] || 0) + 1;
        }
    });

    const mapPositions = Object.keys(cityCount).map(city => {
        const coords = cityCoordinates[city] || {
            lat: getHashCoord(city, true),
            lng: getHashCoord(city, false)
        };
        return { city, count: cityCount[city], ...coords };
    });

    return (
        <div className="h-[400px] w-full bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 relative z-0">
            {mapPositions.length > 0 ? (
                <MapContainer center={[20, 0]} zoom={2} scrollWheelZoom={true} className="h-full w-full z-0">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />
                    <MapUpdater positions={mapPositions} />
                    {mapPositions.map((p, idx) => (
                        <Marker key={idx} position={[p.lat, p.lng]}>
                            <Popup>
                                <div className="font-sans p-1">
                                    <h3 className="font-bold text-sm mb-0.5">{p.city}</h3>
                                    <p className="text-sm text-zinc-500 m-0">{p.count} Employee{p.count > 1 ? 's' : ''}</p>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            ) : (
                <div className="h-full flex items-center justify-center text-zinc-500">
                    No city locations found to map.
                </div>
            )}
            <style dangerouslySetInnerHTML={{
                __html: `
            .leaflet-container { background-color: #09090b !important; font-family: inherit; z-index: 0; }
            .leaflet-popup-content-wrapper { border-radius: 8px; box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.2); }
        `}} />
        </div>
    );
};
