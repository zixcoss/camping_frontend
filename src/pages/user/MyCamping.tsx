import { listMyCamping } from "@/api/admin";
import type { MyCampingResponse } from "@/utils/ResponseType";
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

const MyCamping = () => {
  const { getToken } = useAuth();
  const [camping, setCamping] = useState<MyCampingResponse[]>([]);

  const fetchBooking = async () => {
    const token = await getToken();
    try {
      const res = await listMyCamping(token);
      setCamping(res.data.data);
    } catch (err: any) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchBooking();
  }, []);

  return (
    <div>
      <h1 className="mb-3 font-bold">Total Reservations: {camping.length}</h1>
      <Table>
        <TableCaption>A list of your recent invoices.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-20 text-center">No.</TableHead>
            <TableHead className="w-70">Title</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Create at</TableHead>
            <TableHead>Update at</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {camping.map((item, index) => {
            return (
              <TableRow key={item.code}>
                <TableCell className="text-center">{index + 1}</TableCell>
                <TableCell>{item.title}</TableCell>
                <TableCell>{formatNumber(item.price)}</TableCell>
                <TableCell>{formatDate(item.createAt) || "-"}</TableCell>
                <TableCell className="pl-5">
                  {item.updateAt ? formatDate(item.updateAt) : "-"}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default MyCamping;
