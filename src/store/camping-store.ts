import { create } from "zustand";
import type { CampingResponse } from "@/utils/ResponseType";
import {
  addOrRemoveFavorite,
  filterCamping,
  getListMyFavorite,
  listCamping,
} from "@/api/camping";
import type { InputsFavorite } from "@/utils/InputType";

type campingStore = {
  campings: CampingResponse[];
  favorites: CampingResponse[];
  center: { lat: number; lng: number } | null;
  actionListCamping: (clerkId: string | null) => void;
  actionAddOrRemoveFavorite: (
    token: string | null,
    data: InputsFavorite
  ) => Promise<{ success: boolean; message: string } | undefined>;
  actionListMyFavorite: (token: string | null) => void;
  actionFilterCamping: (
    category: string | null,
    search: string | null,
    clerkId: string | null
  ) => void;
};

const useCampingStore = create<campingStore>((set, get) => ({
  campings: [],
  favorites: [],
  center: null,
  actionListCamping: async (clerkId) => {
    try {
      const res = await listCamping(clerkId);
      set({
        campings: res.data.data.landmarks,
        center: res.data.data.center,
      });
    } catch (err: any) {
      console.log(err.message);
    }
  },
  actionAddOrRemoveFavorite: async (token, data) => {
    try {
      console.log("data : ", data);
      const res = await addOrRemoveFavorite(token, data);
      const { campingCode, isFavorite } = data;
      //update campings store
      const camping = get().campings;
      const updatedCamping = camping.map((item) => {
        return item.code === campingCode
          ? ({ ...item, isFavorite: !isFavorite } as CampingResponse)
          : item;
      });
      //update favorites store
      const favorites = get().favorites;
      const updatedFavorites = favorites.filter(
        (item) => item.code !== campingCode
      );

      set({
        campings: updatedCamping,
        favorites: updatedFavorites,
      });
      return { success: true, message: res.data.message };
    } catch (err: any) {
      const error = err?.response?.data?.errors[0].message || err.message;
      return {
        success: false,
        message: error,
      };
    }
  },
  actionListMyFavorite: async (token) => {
    try {
      const res = await getListMyFavorite(token);
      set({ favorites: res.data.data });
    } catch (err: any) {
      console.log(err.message);
    }
  },
  actionFilterCamping: async (category, search, clerkId) => {
    try {
      const res = await filterCamping(category, search, clerkId);
      set({
        campings: res.data.data.landmarks,
        center: res.data.data.center,
      });
    } catch (err: any) {
      console.log(err.message);
    }
  },
}));

export default useCampingStore;
