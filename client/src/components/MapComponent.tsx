/* eslint-disable @typescript-eslint/no-explicit-any */
import * as ELG from "esri-leaflet-geocoder";
import "leaflet/dist/leaflet.css";
import React, { useState } from "react";
import { UseFormSetValue } from "react-hook-form";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import { Form5Data } from "../types";

const MapComponent: React.FC<{ setValue: UseFormSetValue<Form5Data> }> = ({
  setValue,
}) => {
  const [position, setPosition] = useState<[number, number] | null>(null);

  // Handle map clicks to get latitude and longitude
  const MapClickHandler: React.FC = () => {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        setValue("geoLocation.lat", lat);
        setValue("geoLocation.lng", lng);
      },
    });
    return null;
  };

  const Geocoder: React.FC<{ address: string }> = ({ address }) => {
    const map = useMap();
    ELG.geocode()
      .text(address?.trim())
      .run((_err: any, results: { latlng: { lat: any; lng: any } }[]) => {
        const { lat, lng } = results[0].latlng;
        map.setView([lat, lng], 12);
      });
    return null;
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      <div className="h-96 w-full border border-gray-300 rounded-lg shadow-md">
        <MapContainer
          center={[51.505, -0.09]}
          zoom={13}
          scrollWheelZoom
          style={{ height: "100%", width: "100%" }}
          className="rounded-lg"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickHandler />
          {position && <Marker position={position} />}
          <Geocoder address="ஒட்டுசுட்டான்" />
        </MapContainer>
      </div>
    </div>
  );
};

export default MapComponent;
