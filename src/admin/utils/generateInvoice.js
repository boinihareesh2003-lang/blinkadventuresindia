import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generateInvoice = (booking) => {
  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.text("Blink Adventures India", 14, 18);

  doc.setFontSize(12);
  doc.text("Booking Invoice", 14, 28);

  autoTable(doc, {
    startY: 40,
    body: [
      ["Customer", booking.fullName || "-"],
      ["Phone", booking.phone || "-"],
      ["Email", booking.email || "-"],
      ["Trip", booking.destination?.title || booking.trip?.title || "-"],
      ["Travel Date", booking.travelDate || "-"],
      ["Travelers", booking.numberOfTravelers || "-"],
      ["Status", booking.status || "Pending"],
    ],
  });

  doc.save(`${booking.fullName || "Booking"}-Invoice.pdf`);
};