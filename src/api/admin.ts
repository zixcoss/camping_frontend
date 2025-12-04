import axios from "axios";

export const listStats = async (token: string | null) => {
  return await axios.get("http://localhost:8000/api/v1/stats", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const statsReservations = async (token: string | null) => {
  return await axios.get("http://localhost:8000/api/v1/reservations", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listReservations = async (token: string | null) => {
  return await axios.get("http://localhost:8000/api/v1/reservations-list", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const listMyCamping = async (token: string | null) => {
  return await axios.get("http://localhost:8000/api/v1/my-camping", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
