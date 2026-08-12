import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import HomePage from './pages/HomePage';
import TripsPage from './pages/TripsPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import TripDetailPage from './pages/TripDetailPage';
import BookingPage from './pages/BookingPage';
import TelanganaTripsPage from './pages/TelanganaTripsPage';
import TripsFromHyderabadPage from './pages/TripsFromHyderabadPage';
import WeekendTripsPage from './pages/WeekendTripsPage';
import OneDayTripsPage from './pages/OneDayTripsPage';
import BlogPage from './pages/BlogPage';
import useScrollToTop from './hooks/useScrollToTop';
import Dashboard from "./admin/pages/Dashboard";
import AdminLoginPage from "./admin/pages/AdminLoginPage";
import Bookings from "./admin/pages/Bookings";
import Trips from "./admin/pages/Trips";
import Customers from "./admin/pages/Customers";
import Settings from "./admin/pages/Settings";

function App() {
  useScrollToTop();

  return (
     <Routes>
  {/* Public Website */}
  <Route path="/" element={<RootLayout />}>
    <Route index element={<HomePage />} />
    <Route path="trips" element={<TripsPage />} />
    <Route path="trips/telangana" element={<TelanganaTripsPage />} />
    <Route path="trips/:tripId" element={<TripDetailPage />} />
    <Route path="trips-from-hyderabad" element={<TripsFromHyderabadPage />} />
    <Route path="weekend-trips-from-hyderabad" element={<WeekendTripsPage />} />
    <Route path="one-day-trips-from-hyderabad" element={<OneDayTripsPage />} />
    <Route path="blog" element={<BlogPage />} />
    <Route path="booking" element={<BookingPage />} />
    <Route path="gallery" element={<GalleryPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="contact" element={<ContactPage />} />
    <Route path="admin-login" element={<AdminLoginPage />} />
    <Route path="*" element={<HomePage />} />
  </Route>

  {/* Admin Dashboard */}
  <Route path="/admin" element={<Dashboard />} />
  <Route path="/admin/bookings" element={<Bookings />} />
  <Route path="/admin/trips" element={<Trips />} />
  <Route path="/admin/customers" element={<Customers />} />
  <Route path="/admin/settings" element={<Settings />} />
</Routes>
  );
}

export default App;
