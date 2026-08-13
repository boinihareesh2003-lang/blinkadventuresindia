import { useMemo, useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import { categories, trips } from '../utils/tripData';

function TripsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredTrips = useMemo(() => {
    if (activeCategory === 'All') return trips;
    return trips.filter((trip) => trip.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <h1 className="sr-only">Travel Packages by Blink Adventures India</h1>

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Pick your next escape" subtitle="Browse all trips and choose the experience that fits your travel style." />

          <div className="mt-10 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
                  activeCategory === category
                    ? 'bg-[#0B3A6E] text-white'
                    : 'border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default TripsPage;
