import { useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import Breadcrumbs from '../components/Breadcrumbs';
import { trips } from '../utils/tripData';

function TripsFromHyderabadPage() {
  const allTrips = useMemo(() => trips, []);

  return (
    <>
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
