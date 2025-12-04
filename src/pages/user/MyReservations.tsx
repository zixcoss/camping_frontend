import ReservationsContainer from "@/components/admin/ReservationsContainer";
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
import { listReservations } from "@/api/admin";
import type { ReservationsListResponse } from "@/utils/ResponseType";

const MyReservations = () => {
  const { getToken } = useAuth();
  const [reservations, setReservation] = useState<ReservationsListResponse[]>(
    []
  );

  const fetchBooking = async () => {
    const token = await getToken();
    try {
      const res = await listReservations(token);
      setReservation(res.data.data);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchBooking();
  }, []);

  return (
    <div>
      <ReservationsContainer />
      <div className="mt-10">
        <h1 className="mb-3 font-bold">
          Total Reservations: {reservations.length}
        </h1>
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
              {/* <TableHead>Invoice</TableHead> */}
            </TableRow>
          </TableHeader>
          <TableBody>
            {reservations.map((item, index) => {
              return (
                <TableRow key={item.bookingCode}>
                  <TableCell className="text-center">{index + 1}</TableCell>
                  <TableCell>{item.landmarkTitle}</TableCell>
                  <TableCell>{item.totalNight}</TableCell>
                  <TableCell>{formatNumber(item.total)}</TableCell>
                  <TableCell>{formatDate(item.checkIn)}</TableCell>
                  <TableCell>{formatDate(item.checkOut)}</TableCell>
                  {/* <TableCell></TableCell> */}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default MyReservations;
