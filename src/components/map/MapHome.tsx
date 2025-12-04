import { MapContainer, useMap } from "react-leaflet";
import Layers from "./Layers";
import useCampingStore from "@/store/camping-store";

const MyCenter =() =>{
  const center = useCampingStore((state) => state.center);
  const map = useMap();
  if(!center){
    return null;
  }

  map.flyTo(center);

  return null;
}

const MapHome = () => {
  return (
    <div>
      <MapContainer
        className="h-[50vh] z-0 rounded-md"
        center={[13, 100]}
        zoom={6}
        scrollWheelZoom={false}
      >
        <Layers />
        <MyCenter />
      </MapContainer>
    </div>
  );
};

export default MapHome;
