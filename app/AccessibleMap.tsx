"use client";

import {
  CircleMarker,
  MapContainer,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import { LocateFixed, Minus, Plus } from "lucide-react";

type AccessibleMapProps = {
  english: boolean;
  showRests: boolean;
  safeRoute: boolean;
};

const center: [number, number] = [34.9955, 135.7774];
const route: [number, number][] = [
  [34.99582, 135.76882],
  [34.99578, 135.77035],
  [34.99572, 135.77224],
  [34.99565, 135.77442],
  [34.99549, 135.77665],
  [34.99534, 135.77856],
  [34.99522, 135.78035],
  [34.99508, 135.78202],
  [34.99492, 135.78355],
  [34.99486, 135.78505],
];

const restStops = [
  { position: [34.99568, 135.77325] as [number, number], ja: "コンビニ", en: "Convenience store", detailJa: "多目的トイレ", detailEn: "Accessible restroom", color: "#3d86ad" },
  { position: [34.99538, 135.77725] as [number, number], ja: "カフェ", en: "Café", detailJa: "段差なし", detailEn: "Step-free access", color: "#d08036" },
  { position: [34.99502, 135.78115] as [number, number], ja: "休憩所", en: "Rest area", detailJa: "ベンチあり", detailEn: "Benches available", color: "#459562" },
];

function MapButtons({ english }: { english: boolean }) {
  const map = useMap();
  return (
    <div className="osm-map-controls" aria-label={english ? "Map controls" : "地図操作"}>
      <button onClick={() => map.zoomIn()} aria-label={english ? "Zoom in" : "拡大"}><Plus size={19} /></button>
      <button onClick={() => map.zoomOut()} aria-label={english ? "Zoom out" : "縮小"}><Minus size={19} /></button>
      <button onClick={() => map.setView(center, 15)} aria-label={english ? "Reset map position" : "地図位置を戻す"}><LocateFixed size={19} /></button>
    </div>
  );
}

export default function AccessibleMap({ english, showRests, safeRoute }: AccessibleMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={15}
      minZoom={11}
      maxZoom={19}
      zoomControl={false}
      scrollWheelZoom
      className="osm-map"
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      <Polyline positions={route} pathOptions={{ color: "white", weight: 13, opacity: 0.92 }} />
      <Polyline
        positions={route}
        pathOptions={{ color: safeRoute ? "#168e84" : "#e37b52", weight: 7, opacity: 1, lineCap: "round", lineJoin: "round" }}
      />

      <CircleMarker center={route[0]} radius={9} pathOptions={{ color: "white", weight: 3, fillColor: "#315c71", fillOpacity: 1 }}>
        <Tooltip permanent direction="bottom" offset={[0, 10]} className="osm-label">{english ? "Kiyomizu-gojo Sta." : "清水五条駅"}</Tooltip>
        <Popup>{english ? "Accessible route starts here" : "ここから段差の少ないルートを開始します"}</Popup>
      </CircleMarker>

      <CircleMarker center={route[route.length - 1]} radius={10} pathOptions={{ color: "white", weight: 3, fillColor: "#df6049", fillOpacity: 1 }}>
        <Tooltip permanent direction="left" offset={[-10, 0]} className="osm-label destination">{english ? "Kiyomizu-dera" : "清水寺"}</Tooltip>
        <Popup>{english ? "Step-free friendly entrance" : "段差の少ない入口"}</Popup>
      </CircleMarker>

      {showRests && restStops.map((stop) => (
        <CircleMarker key={stop.ja} center={stop.position} radius={7} pathOptions={{ color: "white", weight: 3, fillColor: stop.color, fillOpacity: 1 }}>
          <Tooltip direction="top" offset={[0, -8]} className="osm-label"><strong>{english ? stop.en : stop.ja}</strong><br />{english ? stop.detailEn : stop.detailJa}</Tooltip>
          <Popup><strong>{english ? stop.en : stop.ja}</strong><br />{english ? stop.detailEn : stop.detailJa}</Popup>
        </CircleMarker>
      ))}

      <MapButtons english={english} />
    </MapContainer>
  );
}
