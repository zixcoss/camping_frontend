import type { InputsCamping } from "@/utils/InputType";
import type { LatLng, LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import type {
  UseFormRegister,
  UseFormSetValue,
} from "node_modules/react-hook-form/dist/types/form";
import { useState } from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvents,
} from "react-leaflet";

type Props = {
  register?: UseFormRegister<InputsCamping>;
  location?: LatLng | null;
  setValue?: UseFormSetValue<InputsCamping>;
  isScrollZoom?: boolean;
};

const DEFAULT_LOCATION: LatLngExpression = JSON.parse(
  import.meta.env.VITE_DEFAULT_LOCATION
);

function LocationMarker({
  position,
  setPosition,
  setValue,
}: {
  position: LatLng | null;
  setPosition: (position: LatLng | null) => void;
  setValue?: UseFormSetValue<InputsCamping>;
}) {
  const map = useMapEvents({
    click(e) {
      setPosition(e.latlng);
      map.flyTo(e.latlng);
      if (setValue) {
        setValue("lat", e.latlng.lat);
        setValue("lng", e.latlng.lng);
      }
    },
  });

  return position === null ? null : (
    <Marker position={position}>
      <Popup>You are here</Popup>
    </Marker>
  );
}

const MainMap = ({ register, location, setValue, isScrollZoom }: Props) => {
  const [position, setPosition] = useState<LatLng | null>(null);

  return (
    <div>
      {register && (
        <>
          <input hidden {...register("lat", { valueAsNumber: true })} />
          <input hidden {...register("lng", { valueAsNumber: true })} />
        </>
      )}
      <h1 className="font-semibold mt-4">Location</h1>
      <MapContainer
        className="h-[50vh] rounded-md z-0"
        center={location || DEFAULT_LOCATION}
        zoom={7}
        scrollWheelZoom={isScrollZoom}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {location && <Marker position={location}></Marker>}

        <LocationMarker
          position={position}
          setPosition={setPosition}
          setValue={setValue}
        />
      </MapContainer>
    </div>
  );
};

export default MainMap;
