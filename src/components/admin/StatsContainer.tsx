import { listStats } from "@/api/admin";
import StatsCard from "./StatsCard";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import type { StatsCount } from "@/utils/ResponseType";

const StatsContainer = () => {
  const { getToken } = useAuth();
  const [data, setData] = useState<StatsCount>();

  useEffect(()=>{
    fetchStats();
  },[]);

  const fetchStats = async () => {
    const token = await getToken();
    try {
      const res = await listStats(token);
      setData(res.data.data);
    } catch (error : any) {
      console.log("error stats: ",error.message);
    }
  };

  return (
    <div className="mt-4 gap-4 grid lg:grid-cols-3 md:grid-cols-2">
      <StatsCard label="Users" value={data?.usersCount || 0} />
      <StatsCard label="Camping" value={data?.campingCount || 0} />
      <StatsCard label="Booking" value={data?.bookingCount || 0} />
    </div>
  );
};

export default StatsContainer;
