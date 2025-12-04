import { statsReservations } from "@/api/admin";
import StatsCard from "./StatsCard";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import type { ReservationsResponse } from "@/utils/ResponseType";

const ReservationsContainer = () => {
  const { getToken } = useAuth();
  const [data, setData] = useState<ReservationsResponse>();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const token = await getToken();
    try {
      const res = await statsReservations(token);
      setData(res.data.data);
    } catch (error: any) {
      console.log("error stats: ", error.message);
    }
  };

  return (
    <div className="mt-4 gap-4 grid lg:grid-cols-3 md:grid-cols-2">
      <StatsCard label="Camping" value={data?.campingCount || 0} />
      <StatsCard label="Nights" value={data?.nights || 0} />
      <StatsCard label="Totals" value={data?.totals || 0} />
    </div>
  );
};

export default ReservationsContainer;
