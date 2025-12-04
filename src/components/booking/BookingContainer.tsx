import { useEffect } from "react";
import BookingCalendar from "./BookingCalendar";
import BookingForm from "./BookingForm";
import useBookingStore from "@/store/booking-stroe";

type Props = {
  campingCode?: string;
  price?: number;
  booking?: any;
};

const BookingContainer = ({ campingCode, price, booking }: Props) => {

  useEffect(()=>{
    useBookingStore.setState({
      campingCode: campingCode,
      price: price,
      bookings: booking
    });
  },[campingCode]);

  return (
    <div className="flex flex-col mb-8">
      <BookingCalendar />
      <BookingForm />
    </div>
  );
};

export default BookingContainer;
