import type { DateRange } from "react-day-picker";
import { create } from "zustand";

type bookingStore = {
  campingCode: string;
  price: number;
  bookings: any[];
  range: DateRange | undefined;
};

const useBookingStore = create<bookingStore>(() => ({
  campingCode: "",
  price: 0,
  bookings: [],
  range: undefined
}));

export default useBookingStore;
