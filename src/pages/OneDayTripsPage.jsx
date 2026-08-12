import { useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import { trips } from '../utils/tripData';

function OneDayTripsPage() {
  const oneDayTrips = useMemo(() => {
    return trips.filter((trip) => trip.duration === '1D');
  }, []);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "One Day Trips from Hyderabad | Blink Adventures India",
    "description": "Discover memorable one-day trips from Hyderabad to waterfalls, lakes, temples, nature destinations and other nearby attractions.",
    "publisher": {
      "@type": "TravelAgency",
      "name": "Blink Adventures India",
      "url": "https://blink-adventures.vercel.app"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://blink-adventures.vercel.app/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "One Day Trips",
        "item": "https://blink-adventures.vercel.app/one-day-trips-from-hyderabad"
      }
    ]
  };

  return (
    <>
      <SEO
        title="One Day Trips from Hyderabad | Blink Adventures India"
        description="Discover memorable one-day trips from Hyderabad to cascading waterfalls, peaceful lakes, historical temples, and nature spots. Explore nearby weekend getaways."
        schema={[pageSchema, breadcrumbSchema]}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'One Day Trips', to: '/one-day-trips-from-hyderabad' }]} />

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              One Day Trips from Hyderabad
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              Short on time? Explore our perfect single-day packages. Enjoy lakes, temples, water sports, waterfalls, and scenic landscape spots, and return to Hyderabad on the same day. Perfect for weekend quick escapes with family and friends.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {oneDayTrips.length > 0 ? (
              oneDayTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))
            ) : (
              <div className="text-slate-400 py-10">No upcoming single day trips listed. Stay tuned for new announcements!</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default OneDayTripsPage;
