import BookingForm from '../components/BookingForm';
import SEO from '../components/SEO';

/**
 * BookingPage Component
 * Displays the booking form for users to book trips
 */
function BookingPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Book Travel Packages & Trips | Blink Adventures India",
    "description": "Book your travel package, nature trek, beach escape, or weekend getaway from Hyderabad with Blink Adventures India.",
    "publisher": {
      "@type": "TravelAgency",
      "name": "Blink Adventures India",
      "url": "https://blink-adventures.vercel.app"
    }
  };

  return (
    <>
      <SEO
        title="Book Travel Packages & Trips | Blink Adventures India"
        description="Book your next holiday, weekend trek, beach escape, or day trip from Hyderabad online. Complete our secure booking form to reserve your slots."
        schema={pageSchema}
      />
      <BookingForm />
    </>
  );
}

export default BookingPage;
