import type { InputsProfile } from "@/utils/InputType";
import axios from "axios";

export const createProfile = async (
  token: string | null,
  data: InputsProfile
) => {
  return await axios.post("http://localhost:8000/api/v1/user/profile", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
