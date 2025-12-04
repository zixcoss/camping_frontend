import { toast } from "sonner";
import Swal, { type SweetAlertIcon } from "sweetalert2";

export const createAlert = (
  icon: SweetAlertIcon,
  title: string,
  text: string
) => {
  return Swal.fire({
    icon: icon || "info",
    title: title || "Info",
    text: text || "Something wrong!!!",
    timer: 3000,
  });
};

export const createNotify = (success: boolean, text: string) => {
  return success ? toast.success(text) : toast.error(text);
};
