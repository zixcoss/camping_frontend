import type { BookingResponse } from "@/utils/ResponseType";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Font,
  PDFDownloadLink,
} from "@react-pdf/renderer";
import { formatDate } from "@/utils/formatUtil";
import { FileText, Loader2 } from "lucide-react";

type Props = {
  booking?: BookingResponse;
};

Font.register({ family: "Sarabun", src: "/fonts/Sarabun-Medium.ttf" });

const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: "Sarabun",
    fontSize: 12,
  },
  section: {
    marginBottom: 10,
  },
  header: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },
  table: {
    display: "flex",
    width: "100%",
    borderStyle: "solid",
    borderWidth: 1,
    marginBottom: 10,
  },
  row: {
    flexDirection: "row",
  },
  cellHeader: {
    flex: 1,
    borderBottomWidth: 1,
    padding: 5,
    fontWeight: "bold",
    backgroundColor: "#f0f0f0",
  },
  cell: {
    flex: 1,
    borderBottomWidth: 1,
    padding: 5,
  },
  total: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "right",
  },
});

const BookingInvoice = ({ booking }: Props) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Invoice */}
      <View style={styles.section}>
        <Text style={styles.header}>Camping Invoice</Text>
        <Text>รหัสการจอง: {booking?.bookingCode}</Text>
        <Text>ชื่อที่พัก: {booking?.landmarkTitle}</Text>
        <Text>วันที่ออกใบเสร็จ: {formatDate(new Date())}</Text>
      </View>

      {/* ตารางแสดงรายละเอียด */}
      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={styles.cellHeader}>จำนวนคืน </Text>
          <Text style={styles.cellHeader}>ราคารวม</Text>
          <Text style={styles.cellHeader}>Check In</Text>
          <Text style={styles.cellHeader}>Check Out</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.cell}>{booking?.totalNight} คืน</Text>
          <Text style={styles.cell}>{booking?.total} บาท</Text>
          <Text style={styles.cell}>{formatDate(booking?.checkIn)}</Text>
          <Text style={styles.cell}>{formatDate(booking?.checkOut)}</Text>
        </View>
      </View>

      {/* สรุปยอดรวม */}
      <View style={styles.section}>
        <Text style={styles.total}>ยอดรวม: {booking?.total} บาท</Text>
      </View>
    </Page>
  </Document>
);

const BookingPDF = ({ booking }: Props) => {
  return (
    <div>
      <PDFDownloadLink
        document={<BookingInvoice booking={booking} />}
        fileName={`invoice-${booking?.bookingCode}.pdf`}
      >
        {({ loading }) =>
          loading ? <Loader2 className="animate-spin" /> : <FileText />
        }
      </PDFDownloadLink>
    </div>
  );
};

export default BookingPDF;
