import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import SEO from "../../components/SEO";
import "../styles/admin.css";

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/bookings");
      const data = await res.json();

      if (data.success) {
        const map = {};

        data.data.forEach((booking) => {
          const email = booking.email;

          if (!map[email]) {
            map[email] = {
              name: booking.fullName,
              email: booking.email,
              phone: booking.phone,
              bookings: 1,
              spent:
                booking.destination?.price ||
                booking.trip?.price ||
                0,
            };
          } else {
            map[email].bookings += 1;

            map[email].spent +=
              booking.destination?.price ||
              booking.trip?.price ||
              0;
          }
        });

        setCustomers(Object.values(map));
      }
    } catch (err) {
      console.log(err);
    }
  };

   const filtered = customers.filter((customer) =>
  (customer.name || "")
    .toLowerCase()
    .includes(search.toLowerCase()) ||
  (customer.email || "")
    .toLowerCase()
    .includes(search.toLowerCase()) ||
  (customer.phone || "")
    .includes(search)
);

  return (
    <div className="admin-layout">
      <SEO title="Admin Customers | Blink Adventures India" robots="noindex, nofollow" />
      <Sidebar />

      <main className="admin-content">
        <Topbar
  title="Customers"
  subtitle="All registered customers."
/>
        

        <div className="table-container">

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <h2 style={{ fontSize: "28px", fontWeight: "700", color: "#111827" ,marginBottom: 10,marginTop: 10 }}>
              Customers
            </h2>

            <input
              placeholder="Search..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }style={{
                width: "350px",
                padding: "12px",}}
            />
          </div>

          <table className="booking-table">

            <thead>
              <tr>
                <th>Name</th>
                <th>Phone</th>
                <th>Email</th>
                <th>Total Bookings</th>
                <th>Total Spent</th>
                <th>Customer Type</th>
              </tr>
            </thead>

            <tbody>

              {filtered.map((customer) => (

                <tr key={customer.email}>

                  <td>{customer.name}</td>

                  <td>{customer.phone}</td>

                  <td>{customer.email}</td>

                  <td>{customer.bookings}</td>

                  <td>
                    ₹{customer.spent.toLocaleString()}
                  </td>

                  <td>
                    {customer.bookings >= 3 ? (
                      <span
                        className="status confirmed"
                      >
                        VIP
                      </span>
                    ) : (
                      <span
                        className="status pending"
                      >
                        Regular
                      </span>
                    )}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>
      </main>
    </div>
  );
}

export default Customers;