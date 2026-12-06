import React from 'react';
import { CircleMarker, MapContainer, TileLayer, Tooltip, Marker } from 'react-leaflet';
import L from 'leaflet';
import { getHighestRisk, RISK_COLORS } from '../lib/risk';
import { Mother, RiskStatus, Village } from '../types';

interface VillageLeafletMapProps {
  villages: Village[];
  mothers: Mother[];
  selectedVillageId?: string | null;
  onSelectVillage?: (villageId: string) => void;
  mode?: 'risk' | 'heat';
  heightClass?: string;
  pulseVillageId?: string | null;
}

const pulseDivIcon = L.divIcon({
  className: '',
  html: `<div style="width:36px;height:36px;border-radius:9999px;border:3px solid #C82828;background:rgba(200,40,40,0.18);" class="mr-pulse-marker"></div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

function getHeatColor(alertsCount: number): string {
  if (alertsCount >= 5) return '#C82828';
  if (alertsCount >= 3) return '#E8743B';
  return '#2B6663';
}

export const VillageLeafletMap: React.FC<VillageLeafletMapProps> = ({
  villages,
  mothers,
  selectedVillageId,
  onSelectVillage,
  mode = 'risk',
  heightClass = 'h-72',
  pulseVillageId,
}) => {
  const center: [number, number] = [23.205, 77.14];

  return (
    <div className={`relative w-full ${heightClass} rounded-xl overflow-hidden border border-sand`}>
      <MapContainer
        center={center}
        zoom={11}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {villages.map((village) => {
          const vMothers = mothers.filter((m) => m.villageId === village.id);
          const highest: RiskStatus =
            vMothers.length > 0
              ? getHighestRisk(vMothers.map((m) => m.status))
              : 'green';
          const redCount = vMothers.filter((m) => m.status === 'red').length;
          const yellowCount = vMothers.filter((m) => m.status === 'yellow').length;
          const greenCount = vMothers.filter((m) => m.status === 'green').length;

          const fillColor =
            mode === 'heat'
              ? getHeatColor(village.alertsLast7Days)
              : RISK_COLORS[highest].hex;

          const radius =
            mode === 'heat'
              ? 10 + village.alertsLast7Days * 2.2
              : 10 + Math.max(1, vMothers.length) * 2.4;

          const isSelected = selectedVillageId === village.id;

          return (
            <React.Fragment key={village.id}>
              {pulseVillageId === village.id && (
                <Marker position={[village.lat, village.lng]} icon={pulseDivIcon} interactive={false} />
              )}
              <CircleMarker
                center={[village.lat, village.lng]}
                radius={radius}
                pathOptions={{
                  color: isSelected ? '#123B3A' : '#FFFDF9',
                  weight: isSelected ? 3.5 : 2,
                  fillColor,
                  fillOpacity: 0.85,
                }}
                eventHandlers={{
                  click: () => onSelectVillage?.(village.id),
                }}
              >
                <Tooltip direction="top" offset={[0, -6]}>
                  <div className="text-xs">
                    <div className="font-bold text-teal-deep">{village.name}</div>
                    <div>
                      {vMothers.length} mothers ·{' '}
                      <span style={{ color: RISK_COLORS.red.hex }}>R:{redCount}</span>{' '}
                      <span style={{ color: '#9A6B00' }}>Y:{yellowCount}</span>{' '}
                      <span style={{ color: RISK_COLORS.green.hex }}>G:{greenCount}</span>
                    </div>
                    <div className="text-[11px] text-gray-600">
                      7d alerts: {village.alertsLast7Days}
                    </div>
                  </div>
                </Tooltip>
              </CircleMarker>
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Always-visible compact legend */}
      <div className="absolute bottom-2.5 left-2.5 z-[400] bg-card/95 backdrop-blur border border-sand rounded-lg px-2.5 py-1.5 shadow-sm flex flex-wrap items-center gap-3 text-[11px] font-medium text-teal-deep">
        {mode === 'risk' ? (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-risk-red" aria-hidden="true" />
              Visit first
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-risk-yellow" aria-hidden="true" />
              Check soon
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-risk-green" aria-hidden="true" />
              Routine
            </span>
          </>
        ) : (
          <>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-risk-red" aria-hidden="true" />
              5+ alerts (7d)
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-accent" aria-hidden="true" />
              3–4 alerts
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-mid" aria-hidden="true" />
              0–2 alerts
            </span>
          </>
        )}
      </div>
    </div>
  );
};
