import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import { useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Icono personalizado (puedes cambiar la URL a tu propio PNG/SVG)
const customIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", // pon tu archivo en public/icons/marker.png
  iconSize: [40, 40],           // tamaño del ícono
  iconAnchor: [20, 40],         // punto inferior central
  popupAnchor: [0, -40],        // posición del popup relativo al icono
});

function ClickSetter({ onPick }) {
  useMapEvents({
    click(e) {
      onPick && onPick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

/**
 * props:
 * - center: [lat, lng]
 * - zoom: number
 * - onPick(latlng)  // opcional: al hacer click coloca marcador y notifica
 * - markerText: string // texto del popup del marcador principal
 */
export default function MapView({
  center = [-12.046374, -77.042793], // Lima
  zoom = 13,
  onPick,
  markerText = "Farmaconecta - Sede",
}) {
  const [picked, setPicked] = useState(null);

  const handlePick = (latlng) => {
    setPicked(latlng);
    onPick && onPick(latlng);
  };

  return (
    <div className="h-64 md:h-80 rounded-xl overflow-hidden border border-teal-100">
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Marcador principal (tu dirección) */}
        <Marker position={center} icon={customIcon}>
          <Popup>{markerText}</Popup>
        </Marker>

        {/* Marcador por click (si el usuario selecciona punto) */}
        {onPick && <ClickSetter onPick={handlePick} />}
        {picked && (
          <Marker position={picked} icon={customIcon}>
            <Popup>Punto seleccionado</Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}
