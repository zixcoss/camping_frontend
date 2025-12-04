import { listBookings } from "@/api/booking";
import type { BookingResponse } from "@/utils/ResponseType";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate, formatNumber } from "@/utils/formatUtil";
import BookingPDF from "@/components/booking/BookingPDF";

const MyOrders = () => {
  const { getToken } = useAuth();
  const [bookings, setBookings] = useState<BookingResponse[]>([]);

  const fetchBooking = async () => {
    const token = await getToken();
    try {
      const res = await listBookings(token);
      setBookings(res.data.data);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchBooking();
  }, []);

  return (
    <div>
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20 text-center">No.</TableHead>
            <TableHead className="w-70">Title</TableHead>
            <TableHead>Total Night</TableHead>
            <TableHead>Total Price</TableHead>
            <TableHead>Check In</TableHead>
            <TableHead>Check Out</TableHead>
            <TableHead>Invoice</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bookings.map((item, index) => {
            return (
              <TableRow key={item.bookingCode}>
                <TableCell className="text-center">{index + 1}</TableCell>
                <TableCell>{item.landmarkTitle}</TableCell>
                <TableCell>{item.totalNight}</TableCell>
                <TableCell>{formatNumber(item.total)}</TableCell>
                <TableCell>{formatDate(item.checkIn)}</TableCell>
                <TableCell>{formatDate(item.checkOut)}</TableCell>
                <TableCell>
                  <BookingPDF booking={item} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default MyOrders;
