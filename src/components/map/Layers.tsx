import useCampingStore from "@/store/camping-store";
import {
  LayerGroup,
  LayersControl,
  Marker,
  Popup,
  TileLayer,
  Tooltip,
} from "react-leaflet";

const Layers = () => {
  const campings = useCampingStore((state) => state.campings);

  return (
    <LayersControl>
      <LayersControl.BaseLayer name="OSM" checked>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </LayersControl.BaseLayer>
      <LayersControl.BaseLayer name="Sattellite">
        <TileLayer
          attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        />
      </LayersControl.BaseLayer>

      <LayersControl.Overlay name="Landmark" checked>
        <LayerGroup>
          {campings?.map((item) => {
            return (
              <Marker key={item.code} position={[item?.lat, item?.lng]}>
                <Popup>
                  <div className="text-center">
                    <p className="text-xl font-semibold">{item.title}</p>
                    {item.imageUrl && (
                      <img
                        className="max-w-[300px] rounded-xl"
                        src={item.imageUrl}
                        alt={item.title}
                      />
                    )}
                  </div>
                </Popup>
                <Tooltip>{item.title}</Tooltip>
              </Marker>
            );
          })}
        </LayerGroup>
      </LayersControl.Overlay>
    </LayersControl>
  );
};

export default Layers;
