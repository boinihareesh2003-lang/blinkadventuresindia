import BookingForm from '../components/BookingForm';

/**
 * BookingPage Component
 * Displays the booking form for users to book trips
 */
function BookingPage() {
  return (
    <>
      <h1 className="sr-only">Book Your Trip with Blink Adventures India</h1>

      <BookingForm />
    </>
  );
}

export default BookingPage;
