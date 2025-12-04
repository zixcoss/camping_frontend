import axios from "axios";

export const uploadImage = async (token: string | null, form: FormData) => {
  return await axios.post("http://localhost:8000/api/v1/images/upload", form, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
