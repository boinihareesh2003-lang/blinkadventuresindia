import { useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';
import { trips } from '../utils/tripData';

function TelanganaTripsPage() {
  const telanganaTrips = useMemo(() => {
    return trips.filter((trip) => trip.location.toLowerCase().includes('telangana'));
  }, []);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Telangana Trips from Hyderabad | Weekend Getaways",
    "description": "Explore Telangana trips from Hyderabad including temples, lakes, waterfalls and scenic destinations with Blink Adventures India.",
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
        "name": "Trips",
        "item": "https://blink-adventures.vercel.app/trips"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Telangana Trips",
        "item": "https://blink-adventures.vercel.app/trips/telangana"
      }
    ]
  };

  return (
    <>
      <SEO
        title="Telangana Trips from Hyderabad | Weekend Getaways | Blink Adventures India"
        description="Explore curated Telangana trips from Hyderabad including Ramappa Temple, Laknavaram Lake, Bogatha Waterfalls, and scenic weekend getaways with Blink Adventures India."
        schema={[pageSchema, breadcrumbSchema]}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Trips', to: '/trips' }, { name: 'Telangana Trips', to: '/trips/telangana' }]} />

          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Telangana Trips from Hyderabad
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-300">
              Discover the cultural richness and natural beauty of Telangana. From the architectural marvel of the UNESCO-listed Ramappa Temple to the tranquil hanging bridges of Laknavaram Lake and the roaring cascades of Bogatha Waterfalls, explore our curated Telangana tourism packages.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {telanganaTrips.length > 0 ? (
              telanganaTrips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))
            ) : (
              <div className="text-slate-400 py-10">No upcoming Telangana trips listed. Stay tuned for new announcements!</div>
            )}
          </div>

          {/* Useful Local SEO Content Block */}
          <div className="mt-16 rounded-[2.5rem] border border-slate-800 bg-slate-900/50 p-8 sm:p-10">
            <h2 className="text-2xl font-semibold text-white">Popular Places to Visit Near Hyderabad in Telangana</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3 text-sm leading-6 text-slate-300">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-950/60 p-6">
                <h3 className="font-semibold text-white text-base">Ramappa Temple</h3>
                <p className="mt-2 text-slate-400">
                  A UNESCO World Heritage Site famous for its exquisite Kakatiya sculpture, floating bricks, and sand-box foundation technology. Located about 200 km from Hyderabad.
                </p>
              </div>
              <div className="rounded-[2rem] border border-slate-800 bg-slate-950/60 p-6">
                <h3 className="font-semibold text-white text-base">Laknavaram Lake</h3>
                <p className="mt-2 text-slate-400">
                  Spread across thousands of acres of lush green forests, Laknavaram Lake features scenic islands connected by beautiful hanging wooden bridges, boating, and nature walks.
                </p>
              </div>
              <div className="rounded-[2rem] border border-slate-800 bg-slate-950/60 p-6">
                <h3 className="font-semibold text-white text-base">Bogatha Waterfalls</h3>
                <p className="mt-2 text-slate-400">
                  Known as the Telangana Niagara, Bogatha Waterfalls is a magnificent cascade surrounded by dense forests. It is the perfect spot for nature lovers and landscape photography.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default TelanganaTripsPage;
