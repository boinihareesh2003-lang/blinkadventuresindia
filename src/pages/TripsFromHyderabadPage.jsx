import { useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import { trips } from '../utils/tripData';

function TripsFromHyderabadPage() {
  const allTrips = useMemo(() => trips, []);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Trips from Hyderabad | Weekend & Group Travel Packages",
    "description": "Discover one-day trips, weekend getaways and multi-day group trips from Hyderabad with Blink Adventures India.",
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
        "name": "Trips from Hyderabad",
        "item": "https://blink-adventures.vercel.app/trips-from-hyderabad"
      }
    ]
  };

  return (
    <>
      <SEO
        title="Trips from Hyderabad | Weekend & Group Travel Packages | Blink Adventures India"
        description="Discover one-day trips, weekend getaways, nature treks, and multi-day group travel packages from Hyderabad with Blink Adventures India. Book your adventure today."
        schema={[pageSchema, breadcrumbSchema]}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Trips from Hyderabad', to: '/trips-from-hyderabad' }]} />

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Trips and Travel Packages from Hyderabad
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              Escape the hustle of city life. We offer meticulously planned group travel packages, weekend treks, and cultural getaways starting from Hyderabad. Choose your destination and travel worry-free with experienced captains.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {allTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default TripsFromHyderabadPage;
