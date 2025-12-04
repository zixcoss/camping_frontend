import useBookingStore from "@/store/booking-stroe";
import { Card, CardTitle } from "../ui/card";
import { calTotal } from "@/utils/booking";
import { formatNumber } from "@/utils/formatUtil";
import BookingConfirm from "./BookingConfirm";

const BookingForm = () => {
  const price = useBookingStore((state) => state.price);
  const range = useBookingStore((state) => state.range);
  const checkIn = range?.from;
  const checkOut = range?.to;

  const result = calTotal(checkIn, checkOut, price);

  if (!range || !range.from || !range.to) return null;

  return (
    <div>
      <Card className="p-8 my-2">
        <CardTitle className="mb-2">สรุป</CardTitle>
        <p className="flex justify-between">
          <span>{`฿${price} x ${result?.totalNight} คืน `}</span>
          <span>{formatNumber(result?.total)}</span>
        </p>
      </Card>
      <BookingConfirm />
    </div>
  );
};

export default BookingForm;
