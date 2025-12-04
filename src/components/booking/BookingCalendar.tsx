import { Calendar } from "@/components/ui/calendar";
import { useEffect, useState } from "react";
import type { DateRange } from "react-day-picker";
import useBookingStore from "@/store/booking-stroe";

type Props = {};

const defaultSelect: DateRange = {
  from: undefined,
  to: undefined,
};

const BookingCalendar = ({}: Props) => {
  const [range, setRange] = useState<DateRange | undefined>(defaultSelect);

  useEffect(() => {
    useBookingStore.setState({
      range: range,
    });
  }, [range]);

  return (
    <>
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        className="rounded-lg border"
      />
    </>
  );
};

export default BookingCalendar;
