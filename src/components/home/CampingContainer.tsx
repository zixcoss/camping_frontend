import useCampingStore from "@/store/camping-store";
import MapHome from "../map/MapHome";
import CampingLists from "./CampingLists";
import { useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import CategoryList from "./CategoryList";
import { useSearchParams } from "react-router";

const CampingContainer = () => {
  const actionListCamping = useCampingStore((state) => state.actionListCamping);
  const actionFilterCamping = useCampingStore(
    (state) => state.actionFilterCamping
  );
  const [searchParams, setSearchParams] = useSearchParams();

  const { user } = useUser();
  const id = user?.id ?? null;

  const search = searchParams.get("search");
  const category = searchParams.get("category");

  useEffect(() => {
    if (category || search) {
      actionFilterCamping(category, search, id);
    }else if(!search && !category){
      actionListCamping(id);
    }
  }, [category, search, id]);

  return (
    <div>
      <CategoryList />
      <MapHome />
      <CampingLists />
    </div>
  );
};

export default CampingContainer;
