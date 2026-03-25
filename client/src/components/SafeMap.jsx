import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Shield, AlertTriangle, Info, MapPin, Eye, Zap } from 'lucide-react';

// Fix Leaflet marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom SVG Markers
const createCustomIcon = (color) => {
    return L.divIcon({
        html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px ${color}"></div>`,
        className: 'custom-leaflet-icon',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
    });
};

const SafeMap = ({ reports, userLocation, riskScore }) => {
    const [center, setCenter] = useState([51.505, -0.09]);

    useEffect(() => {
        if (userLocation) {
            setCenter([userLocation.lat, userLocation.lng]);
        }
    }, [userLocation]);

    const getRiskColor = (score) => {
        if (score >= 80) return '#14B8A6'; // SafeVoyage Teal
        if (score >= 50) return '#F59E0B'; // Amber
        return '#EF4444'; // Red
    };

    const getCategoryColor = (category) => {
        const cat = category?.toLowerCase();
        if (cat?.includes('crime') || cat?.includes('threat')) return '#EF4444'; // Red
        if (cat?.includes('suspicious') || cat?.includes('loitering')) return '#F59E0B'; // Yellow
        if (cat?.includes('police') || cat?.includes('security')) return '#3B82F6'; // Blue
        return '#64748B'; // Gray
    };

    return (
        <div className="relative w-full h-full overflow-hidden">
            <MapContainer
                center={center}
                zoom={13}
                style={{ height: '100%', width: '100%', background: '#0F172A' }}
                zoomControl={false}
            >
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; CARTO'
                />

                {userLocation && (
                    <>
                        <Marker position={[userLocation.lat, userLocation.lng]} icon={createCustomIcon('#14B8A6')}>
                            <Popup>
                                <div className="p-1 font-bold">Your Current Location</div>
                            </Popup>
                        </Marker>
                        <Circle
                            center={[userLocation.lat, userLocation.lng]}
                            radius={1500}
                            pathOptions={{
                                color: getRiskColor(riskScore),
                                fillColor: getRiskColor(riskScore),
                                fillOpacity: 0.05,
                                weight: 1,
                                dashArray: '5, 10'
                            }}
                        />
                    </>
                )}

                {reports.map((report, idx) => (
                    <Marker
                        key={idx}
                        position={[report.location.coordinates[1], report.location.coordinates[0]]}
                        icon={createCustomIcon(getCategoryColor(report.category))}
                    >
                        <Popup>
                            <div className="p-3 min-w-[200px]">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getCategoryColor(report.category) }}></div>
                                    <h4 className="font-black text-sm uppercase tracking-tight text-[#0F172A]">
                                        {report.category}
                                    </h4>
                                </div>
                                <p className="text-xs text-slate-600 leading-relaxed mb-3">{report.description}</p>
                                <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                                    <span className="text-[10px] font-bold text-slate-400 capitalize">{new Date(report.timestamp).toLocaleDateString()}</span>
                                    <button className="text-[10px] font-black text-teal-600 uppercase tracking-widest px-2 py-1 bg-teal-50 rounded-lg">Verified</button>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* In-Map Controls (Bottom Left) */}
            <div className="absolute bottom-10 left-10 z-[1000] flex flex-col gap-3">
                <div className="bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-premium border border-slate-100 flex flex-col gap-1">
                    <button className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 rounded-xl transition-colors"><Zap size={18} className="text-slate-600" /></button>
                    <button className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 rounded-xl transition-colors"><Eye size={18} className="text-slate-600" /></button>
                    <div className="h-[1px] bg-slate-100 mx-2"></div>
                    <button className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 rounded-xl transition-colors font-bold text-slate-600">+</button>
                    <button className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 rounded-xl transition-colors font-bold text-slate-600">-</button>
                </div>
            </div>

            {/* Legend Component */}
            <div className="absolute bottom-10 left-28 z-[1000] glass-light px-5 py-3 rounded-2xl border border-white/50 shadow-premium flex gap-6 items-center pointer-events-none">
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-sm shadow-red-500/20"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Crime</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-sm shadow-yellow-500/20"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Suspicious</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm shadow-blue-500/20"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Security</span>
                </div>
            </div>
        </div>
    );
};

export default SafeMap;
