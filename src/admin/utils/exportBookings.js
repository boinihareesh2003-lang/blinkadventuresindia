import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export const exportBookingsToExcel = (bookings) => {
  if (!bookings || bookings.length === 0) {
    alert("No bookings available.");
    return;
  }

  const data = bookings.map((booking, index) => ({
    "S.No": index + 1,
    "Customer Name": booking.fullName || "",
    Phone: booking.phone || "",
    Email: booking.email || "",
    Trip:
      booking.destination?.title ||
      booking.trip?.title ||
      "",
    People:
      booking.numberOfTravelers ||
      booking.numberOfPeople ||
      "",
    TravelDate: booking.travelDate
      ? new Date(booking.travelDate).toLocaleDateString()
      : "",
    Status: booking.status || "Pending",
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);

  worksheet["!cols"] = [
    { wch: 8 },
    { wch: 25 },
    { wch: 18 },
    { wch: 30 },
    { wch: 30 },
    { wch: 10 },
    { wch: 15 },
    { wch: 15 },
  ];

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Bookings"
  );

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
  });

  saveAs(
    file,
    `Blink_Bookings_${new Date()
      .toISOString()
      .slice(0, 10)}.xlsx`
  );
};