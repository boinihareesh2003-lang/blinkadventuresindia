import { useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import { trips } from '../utils/tripData';

function WeekendTripsPage() {
  const weekendTrips = useMemo(() => {
    return trips.filter((trip) => trip.duration !== '1D');
  }, []);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Weekend Trips from Hyderabad | Group Travel Packages",
    "description": "Explore exciting weekend trips from Hyderabad with Blink Adventures India, including curated group tours, nature getaways and destination packages.",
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
        "name": "Weekend Trips",
        "item": "https://blink-adventures.vercel.app/weekend-trips-from-hyderabad"
      }
    ]
  };

  return (
    <>
      <SEO
        title="Weekend Trips from Hyderabad | Group Travel Packages | Blink Adventures India"
        description="Explore exciting weekend trips from Hyderabad with Blink Adventures India. Book group travel packages, beach escapes, mountain treks and hill station tours."
        schema={[pageSchema, breadcrumbSchema]}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Weekend Trips', to: '/weekend-trips-from-hyderabad' }]} />

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Weekend Trips from Hyderabad
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              Turn your weekends into memorable adventures. We arrange premium, budget-friendly weekend getaways from Hyderabad to majestic destinations like Coorg, Chikkamagaluru, Gokarna beach, Dandeli waterfalls, Lonavala hill station, and Munnar tea gardens.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {weekendTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default WeekendTripsPage;
