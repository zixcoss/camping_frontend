import type { InputsFavorite, InputsCamping } from "@/utils/InputType";
import axios from "axios";

export const createCamping = async (
  token: string | null,
  data: InputsCamping
) => {
  return await axios.post("http://localhost:8000/api/v1/create-camping", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listCamping = async (clerkId: string | null) => {
  return await axios.get(
    "http://localhost:8000/api/v1/campings/" + clerkId || ""
  );
};

export const readCamping = async (code: string) => {
  return await axios.get(`http://localhost:8000/api/v1/camping/${code}`);
};

export const addOrRemoveFavorite = async (
  token: string | null,
  data: InputsFavorite
) => {
  return await axios.post("http://localhost:8000/api/v1/favorite", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getListMyFavorite = async (
  token: string | null
) => {
  return await axios.get("http://localhost:8000/api/v1/favorites", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const filterCamping = async (
  category: string | null,
  search: string | null,
  clerkId: string | null
) => {
  return await axios.get(`http://localhost:8000/api/v1/filter-camping/${clerkId || ''}?category=${category}&search=${search}`);
};
