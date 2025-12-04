import type { InputsBooking } from "@/utils/InputType";
import axios from "axios";

export const createBooking = async (
  token: string | null,
  data: InputsBooking
) => {
  return await axios.post("http://localhost:8000/api/v1/booking", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const checkOut = async (token: string | null, code: string | null) => {
  return await axios.post(
    "http://localhost:8000/api/v1/checkout",
    { code },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const checkOutStatus = async (
  token: string | null,
  session: string | null
) => {
  return await axios.get(
    "http://localhost:8000/api/v1/checkout-status/" + session,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const listBookings = async (token: string | null) => {
  return await axios.get("http://localhost:8000/api/v1/booking", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
