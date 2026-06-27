"use client";

import { GoogleMap, useJsApiLoader, Marker, Polyline } from "@react-google-maps/api";
import { cn } from "@/lib/utils";
import { MapPin, Loader2 } from "lucide-react";

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};

const defaultCenter = { lat: 28.6139, lng: 77.209 };

const mapOptions: google.maps.MapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: true,
  styles: [
    { elementType: "geometry", stylers: [{ color: "#1d2c4d" }] },
    { elementType: "labels.text.fill", stylers: [{ color: "#8ec3b9" }] },
    { elementType: "labels.text.stroke", stylers: [{ color: "#1a3646" }] },
    { featureType: "road", elementType: "geometry", stylers: [{ color: "#304a7d" }] },
    { featureType: "water", elementType: "geometry", stylers: [{ color: "#0e1626" }] },
  ],
};

interface MapMarker {
  id: string;
  position: { lat: number; lng: number };
  type: "patient" | "driver" | "hospital";
  label?: string;
}

interface RoutePoint {
  lat: number;
  lng: number;
}

interface RapidAidMapProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  markers?: MapMarker[];
  route?: RoutePoint[];
  className?: string;
  showTraffic?: boolean;
}

const markerColors = {
  patient: "#ef4444",
  driver: "#3b82f6",
  hospital: "#10b981",
};

export function RapidAidMap({
  center = defaultCenter,
  zoom = 14,
  markers = [],
  route = [],
  className,
}: RapidAidMapProps) {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    id: "rapidaid-map",
  });

  if (!apiKey) {
    return <MapPlaceholder markers={markers} route={route} className={className} />;
  }

  if (loadError) {
    return (
      <div className={cn("flex items-center justify-center bg-muted rounded-xl", className)}>
        <p className="text-sm text-muted-foreground">Failed to load map</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className={cn("flex items-center justify-center bg-muted rounded-xl", className)}>
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className={cn("rounded-xl overflow-hidden", className)}>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={zoom}
        options={mapOptions}
      >
        {markers.map((marker) => (
          <Marker
            key={marker.id}
            position={marker.position}
            title={marker.label}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: markerColors[marker.type],
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 2,
            }}
          />
        ))}
        {route.length > 1 && (
          <Polyline
            path={route}
            options={{
              strokeColor: "#3b82f6",
              strokeOpacity: 0.8,
              strokeWeight: 4,
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}

function MapPlaceholder({
  markers,
  route,
  className,
}: {
  markers: MapMarker[];
  route: RoutePoint[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative bg-navy rounded-xl overflow-hidden flex items-center justify-center",
        className
      )}
    >
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3b82f6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {route.length > 1 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <polyline
            points="20%,80% 40%,60% 60%,50% 80%,30%"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeDasharray="8,4"
            opacity="0.7"
          />
        </svg>
      )}

      {markers.map((marker, i) => {
        const positions = [
          { top: "70%", left: "20%" },
          { top: "40%", left: "55%" },
          { top: "25%", left: "75%" },
        ];
        const pos = positions[i % positions.length];
        return (
          <div
            key={marker.id}
            className="absolute flex flex-col items-center gap-1"
            style={{ top: pos.top, left: pos.left }}
          >
            <div
              className="h-4 w-4 rounded-full border-2 border-white shadow-lg animate-pulse"
              style={{ backgroundColor: markerColors[marker.type] }}
            />
            {marker.label && (
              <span className="text-[10px] bg-black/60 text-white px-2 py-0.5 rounded-full whitespace-nowrap">
                {marker.label}
              </span>
            )}
          </div>
        );
      })}

      <div className="relative z-10 text-center p-6">
        <MapPin className="h-8 w-8 text-primary mx-auto mb-2" />
        <p className="text-sm text-muted-foreground">Map Preview Mode</p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY for live maps
        </p>
      </div>
    </div>
  );
}

export function PatientMarker({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-3 w-3 rounded-full bg-emergency animate-pulse" />
      {label && <span className="text-xs">{label}</span>}
    </div>
  );
}

export function DriverMarker({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-3 w-3 rounded-full bg-primary" />
      {label && <span className="text-xs">{label}</span>}
    </div>
  );
}

export function HospitalMarker({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-3 w-3 rounded-full bg-medical" />
      {label && <span className="text-xs">{label}</span>}
    </div>
  );
}

export function ETACard({ eta, distance }: { eta: number; distance: string }) {
  return (
    <div className="glass-card rounded-xl p-4 flex items-center gap-4">
      <div className="text-center">
        <p className="text-2xl font-bold text-primary">{eta}</p>
        <p className="text-xs text-muted-foreground">min ETA</p>
      </div>
      <div className="h-8 w-px bg-border" />
      <div>
        <p className="text-sm font-medium">{distance}</p>
        <p className="text-xs text-muted-foreground">Distance remaining</p>
      </div>
    </div>
  );
}
