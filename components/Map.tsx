
import React from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  city: string;
}

export const Map: React.FC<MapProps> = ({ latitude, longitude, city }) => {
  // Bounding box: longitude_min, latitude_min, longitude_max, latitude_max
  const bbox = `${longitude - 0.2},${latitude - 0.2},${longitude + 0.2},${latitude + 0.2}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <div className="w-full max-w-md mx-auto bg-slate-800/50 rounded-2xl shadow-2xl backdrop-blur-sm border border-slate-700 p-4 relative overflow-hidden transition-all duration-500 animate-fade-in">
        <div className="rounded-lg overflow-hidden border border-slate-600">
            <iframe
                className="w-full h-64"
                src={mapUrl}
                title={`Map of ${city}`}
                aria-label={`Map showing the location of ${city}`}
                loading="lazy"
                style={{ border: 0 }}
                allowFullScreen
            ></iframe>
        </div>
    </div>
  );
};
