import { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Info, MapPin, ArrowRight } from 'lucide-react';
import { trips } from '../utils/tripData';
import SectionHeading from '../components/SectionHeading';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { trackEvent } from '../utils/analytics';

function TripDetailPage() {
  const { tripId } = useParams();

  // Normalize tripId to match tripData keys
  const normalizedTripId = useMemo(() => {
    if (!tripId) return '';
    const idMap = {
      'ooty-coonoor': 'isha-ooty-coonoor',
      'kashmir': 'kashmir-adventure',
      'manali': 'manali-kasol-getaway',
      'coorg-chikmagalur': 'coorg-chikmagalur',
      'gokarna-dandeli': 'gokarna-dandeli',
      'munnar-thekkady': 'munnar-thekkady',
    };
    return idMap[tripId.toLowerCase()] || tripId;
  }, [tripId]);

  const trip = useMemo(() => trips.find((item) => item.id === normalizedTripId), [normalizedTripId]);

  // Generate 2 related trips for internal linking (excluding the current one)
  const relatedTrips = useMemo(() => {
    if (!trip) return [];
    return trips.filter((t) => t.id !== trip.id).slice(0, 2);
  }, [trip]);

  if (!trip) {
    return (
      <section className="bg-slate-950 py-24">
        <SEO title="Trip Not Found | Blink Adventures India" robots="noindex, nofollow" />
        <div className="mx-auto max-w-5xl px-4 text-center text-slate-300 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold text-white">Trip not found</h2>
          <p className="mt-4">Please return to the trips page to select a different adventure.</p>
          <Link to="/trips" className="mt-6 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#FFC107]">
            <ChevronLeft size={16} /> Back to trips
          </Link>
        </div>
      </section>
    );
  }

  // Create Product / Offer Structured Data
  const productPrice = parseFloat(trip.price.replace(/[^\d]/g, ''));
  const tripSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": trip.title,
    "image": `https://blink-adventures.vercel.app${trip.image.startsWith('http') ? '' : ''}${trip.image}`,
    "description": trip.subtitle || trip.about,
    "brand": {
      "@type": "Brand",
      "name": "Blink Adventures India"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "INR",
      "price": productPrice || 0,
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "url": `https://blink-adventures.vercel.app/trips/${tripId}`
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
        "name": trip.title,
        "item": `https://blink-adventures.vercel.app/trips/${tripId}`
      }
    ]
  };

  // Generate page metadata based on trip data
  const metaTitle = `${trip.title} Trip from Hyderabad | Blink Adventures India`;
  const metaDescription = `Book the ${trip.title} from Hyderabad with Blink Adventures India. Explore scenic views, local sightseeing and adventure itineraries on a curated group tour.`;

  return (
    <>
      <SEO
        title={metaTitle}
        description={metaDescription}
        ogImage={trip.image.startsWith('http') ? trip.image : `https://blink-adventures.vercel.app${trip.image}`}
        schema={[tripSchema, breadcrumbSchema]}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Trips', to: '/trips' }, { name: trip.title, to: `/trips/${tripId}` }]} />

          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">{trip.location}</p>
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{trip.title} Trip from Hyderabad</h1>
                <p className="max-w-3xl text-lg leading-8 text-slate-300">{trip.subtitle}</p>
              </div>
              <img 
                src={trip.image} 
                alt={`${trip.title} tour package - Blink Adventures India`} 
                loading="eager"
                width={800}
                height={450}
                className="w-full rounded-[2rem] object-cover aspect-video" 
              />
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Duration</p>
                  <p className="mt-2 text-lg font-semibold text-white">{trip.duration}</p>
                </div>
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Seats left</p>
                  <p className="mt-2 text-lg font-semibold text-white">{trip.seats}</p>
                </div>
                <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Difficulty</p>
                  <p className="mt-2 text-lg font-semibold text-white">{trip.difficulty}</p>
                </div>
              </div>
            </div>

            <aside className="space-y-6 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-glow">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Book now</p>
                <p className="text-3xl font-semibold text-white">{trip.price}/ person</p>
              </div>
              <a
                href={`https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20want%20to%20book%3A%0A%0ATrip%20Name%3A%20${encodeURIComponent(trip.title)}%0ATravel%20Date%3A%20%0ANumber%20Of%20Travelers%3A%20%0A%0APlease%20provide%20details.`}
                onClick={() => trackEvent('whatsapp_booking_click', 'WhatsApp', trip.title)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#0B3A6E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1769c5]"
              >
                Book on WhatsApp
              </a>
              <Link
                to={`/booking?tripId=${trip.id}`}
                onClick={() => trackEvent('online_booking_click', 'BookingForm', trip.title)}
                className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[#FF9800] to-[#FFB74D] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,152,0,0.3)] transition-all duration-300 hover:from-[#E68900] hover:to-[#FFA726] hover:shadow-[0_0_30px_rgba(255,152,0,0.6)] hover:-translate-y-0.5"
              >
                Book Online
              </Link>
              <Link
                to="/contact"
                onClick={() => trackEvent('callback_detail_click', 'Callback', trip.title)}
                className="inline-flex w-full items-center justify-center rounded-full border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#FFC107] hover:text-white"
              >
                Request a callback
              </Link>
              <div className="space-y-4 rounded-[2rem] border border-slate-800 bg-slate-950/90 p-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <Info size={18} />
                  <span className="text-sm">Inclusions</span>
                </div>
                <ul className="space-y-2 text-sm text-slate-400">
                  {trip.included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#FF9800]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-8">
              <SectionHeading title="About this trip" subtitle={trip.about} compact />
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  {trip.showDayNumbers === false && (
                    <div className="sm:col-span-2">
                      <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Itinerary</p>
                    </div>
                  )}
                  {trip.itinerary.map((step, index) => (
                    <article key={step.title} className="rounded-[1.75rem] bg-slate-950 p-6">
                      {trip.showDayNumbers !== false && (
                        <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Day {index + 1}</p>
                      )}
                      <h3 className="mt-3 text-xl font-semibold text-white">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{step.description}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8">
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Not included</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-400">
                  {trip.excluded.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8">
                <div className="flex items-center gap-3 text-slate-300">
                  <MapPin size={18} />
                  <span className="text-sm uppercase tracking-[0.24em]">Trip location</span>
                </div>
                <p className="mt-4 text-lg font-semibold text-white">{trip.location}</p>
              </div>

              {/* Related Trips Block for Internal Linking */}
              <div className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 space-y-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Other Popular Trips</p>
                <div className="space-y-4">
                  {relatedTrips.map((rt) => (
                    <div key={rt.id} className="flex items-center gap-4 rounded-2xl bg-slate-950 p-4 border border-slate-800 hover:border-[#FFC107] transition">
                      <img src={rt.image} alt={rt.title} className="h-16 w-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-white truncate">{rt.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">{rt.duration} · {rt.price}</p>
                      </div>
                      <Link to={`/trips/${rt.id}`} className="text-[#1E88E5] hover:text-[#FFC107]">
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Tell your friends</p>
            <p className="mt-4 text-lg leading-8 text-slate-300">
              Adventure is better with a group. Share this trip with friends and plan your next escape together.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default TripDetailPage;
