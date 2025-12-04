import { readCamping } from "@/api/camping";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { CampingResponse } from "@/utils/ResponseType";
import Breadcrums from "@/components/campings/Breadcrums";
import ImageContainer from "@/components/campings/ImageContainer";
import Description from "@/components/campings/Description";
import MainMap from "@/components/map/MainMap";
import { LatLng } from "leaflet";
import BookingContainer from "@/components/booking/BookingContainer";

const CampingDetail = () => {
  const { code } = useParams();
  const [camping, setCamping] = useState<CampingResponse>();

  const fetchCampingDetail = async (code: string) => {
    try {
      const res = await readCamping(code);
      setCamping(res.data.data);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    if (code === undefined) {
      return;
    }
    fetchCampingDetail(code);
  }, []);

  return (
    <div>
      <Breadcrums name={camping?.title} />

      <header className="flex items-center justify-between mt-2">
        <h1 className="text-4xl font-bold">{camping?.title}</h1>
        <div className="flex gap-4">
          <p>share</p>
          <p>favorite</p>
        </div>
      </header>

      <ImageContainer image={camping?.imageUrl} name={camping?.title} />

      <section className="lg:grid lg:grid-cols-12 gap-x-12 mt-12">
        <div className="lg:col-span-8">
          <Description text={camping?.description} />
          {camping && camping.lat && (
            <MainMap
              location={new LatLng(camping.lat, camping.lng)}
              isScrollZoom={true}
            />
          )}
        </div>
        <div className="lg:col-span-4 flex flex-col items-center">
          <BookingContainer campingCode={camping?.code} price={camping?.price}/>
        </div>
      </section>
    </div>
  );
};

export default CampingDetail;
