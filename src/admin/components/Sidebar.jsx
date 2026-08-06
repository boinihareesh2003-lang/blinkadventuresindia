import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

function Sidebar() {
  return (
    <aside className="admin-sidebar">
      <div className="logo">

  <img
    src="/src/assets/logo.png"
    alt="Blink Adventures"
    className="sidebar-logo"
  />

  <h3>Blink Adventures</h3>

</div>
       

      <nav>
        <NavLink to="/admin" end>
          📊 Dashboard
        </NavLink>

        <NavLink to="/admin/bookings">
          📋 Bookings
        </NavLink>

        <NavLink to="/admin/trips">
          🏕 Trips
        </NavLink>

        <NavLink
  to="/admin/customers"
  className={({ isActive }) =>
    isActive ? "active-link" : ""
  }
>
  👥 Customers
</NavLink>

        

        <NavLink to="/admin/settings">
          ⚙ Settings
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;