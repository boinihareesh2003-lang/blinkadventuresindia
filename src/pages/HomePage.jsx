import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import TripCard from '../components/TripCard';
import StatsGrid from '../components/StatsGrid';
import FeaturePill from '../components/FeaturePill';
import TestimonialCard from '../components/TestimonialCard';
import SEO from '../components/SEO';
import { trips } from '../utils/tripData';
import { trackEvent } from '../utils/analytics';

const featuredTrips = trips.slice(0, 4);
const adventureTypes = ['Trekking', 'Camping', 'Rafting', 'Beach Trips', 'Bike Rides'];
const marqueeMessages = [
  '🔥 Monsoon Special • Flat ₹500 OFF on Selected Trips',
  '🏕️ Weekend Getaways • Coorg • Gokarna • Munnar • Lonavala',
  '🎒 Book Now • Limited Seats Available • 📞 +91 8522055081',
  '🚍 AC Transport • Stay Included • Experienced Trip Captains',
];
const marqueeItems = [...marqueeMessages, ...marqueeMessages];
const processSteps = [
  'Pick your destination and dates',
  'Pack your bags, we handle the rest',
  'Local guides, hidden gems',
  'One WhatsApp message away',
  'Stories you\'ll tell forever',
];

const reviews = [
  {
    quote: "My trip to Gokarna & Dandeli was extremely well-organized. The trip captain was helpful and the group vibe was amazing! Highly recommended.",
    initials: "SR",
    name: "Sai Ram",
    location: "Hyderabad"
  },
  {
    quote: "Awesome budget escape to Coorg. Stays and sleeper class travel were perfectly arranged. Looking forward to my next trip with them.",
    initials: "KP",
    name: "Kavya P.",
    location: "Secunderabad"
  },
  {
    quote: "Blink Adventures made our Telangana day trip to Bogatha Falls and Laknavaram Lake so easy. Complete hassle-free execution.",
    initials: "AV",
    name: "Anil Verma",
    location: "Gachibowli, Hyderabad"
  }
];

const faqs = [
  {
    question: "What travel packages do you offer from Hyderabad?",
    answer: "We offer curated group trips, weekend treks, beach escapes, and single-day sightseeing tours from Hyderabad to popular destinations like Coorg, Chikmagalur, Gokarna, Dandeli, Munnar, Lonavala, and local spots within Telangana."
  },
  {
    question: "Do you include transportation and stays in your trips?",
    answer: "Yes, our packages typically cover round-trip train/bus tickets, local tempo travel, comfortable sharing accommodations in resorts or homestays, entry tickets, and professional trip captains."
  },
  {
    question: "Are these trips safe for solo travelers?",
    answer: "Absolutely! We focus on creating a friendly, community-driven group atmosphere. More than 40% of our travelers are solo travelers, and we ensure complete safety and comfort for everyone."
  },
  {
    question: "How do I book a trip with Blink Adventures India?",
    answer: "You can book directly by clicking the 'Book Online' button to fill our booking form, or click the 'Book on WhatsApp' button to chat with our booking assistant instantly."
  }
];

function HomePage() {
  const heroVideoRef = useRef(null);
  const [videoInView, setVideoInView] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  useEffect(() => {
    const videoElement = heroVideoRef.current;
    if (!videoElement) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVideoInView(entry.isIntersecting);
      },
      { threshold: 0.6 }
    );

    observer.observe(videoElement);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videoElement = heroVideoRef.current;
    if (!videoElement) {
      return;
    }

    const playHeroVideo = async () => {
      if (!videoInView) {
        videoElement.pause();
        return;
      }

      try {
        videoElement.muted = false;
        videoElement.volume = 0.85;
        await videoElement.play();
        setSoundBlocked(false);
      } catch {
        try {
          videoElement.muted = true;
          await videoElement.play();
          setSoundBlocked(true);
        } catch {
          setSoundBlocked(true);
        }
      }
    };

    void playHeroVideo();
  }, [videoInView]);

  const enableVideoSound = async () => {
    const videoElement = heroVideoRef.current;
    if (!videoElement) {
      return;
    }

    try {
      videoElement.muted = false;
      videoElement.volume = 0.85;
      await videoElement.play();
      setSoundBlocked(false);
    } catch {
      setSoundBlocked(true);
    }
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Blink Adventures India",
    "url": "https://blink-adventures.vercel.app",
    "logo": "https://blink-adventures.vercel.app/favicon.png",
    "description": "Blink Adventures India offers curated group trips, weekend getaways, one-day trips and travel packages from Hyderabad to Telangana, Karnataka, Kerala, Goa, Kashmir, Himachal Pradesh and other destinations across India.",
    "telephone": "+918522055081",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ashok Nagar, Ramachandrapuram",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "postalCode": "502032",
      "addressCountry": "IN"
    }
  };

  return (
    <div className="overflow-hidden">
      <SEO
        title="Blink Adventures India | Trips & Travel Packages from Hyderabad"
        description="Blink Adventures India offers curated group trips, weekend getaways, one-day trips and travel packages from Hyderabad to Telangana, Karnataka, Kerala, Goa, Kashmir, Himachal Pradesh and other destinations across India."
        schema={businessSchema}
      />

      <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
        <div className="absolute inset-x-0 top-0 h-80 bg-hero-layer" />
        <div className="marquee-container bg-[#0B3A6E] border-y border-[#FFC107]/20 py-2">
          <div className="marquee-track">
            {marqueeItems.map((message, index) => (
              <span key={`${message}-${index}`} className="marquee-item">
                {message}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto mt-5 max-w-7xl px-4 sm:mt-7 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex rounded-full bg-[#0B3A6E]/15 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#FFC107]">
                One Blink Endless Adventures
              </span>
              <div className="max-w-3xl space-y-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Explore India with Blink Adventures</p>
                <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  Explore India with Blink Adventures
                </h1>
                <h2 className="text-xl font-medium text-slate-300">
                  Affordable Group Trips & Travel Packages from Hyderabad
                </h2>
                <p className="max-w-xl text-lg leading-8 text-slate-400">
                  Adventure. Memories. Experiences. Curated weekend trips from Hyderabad, one day trips, and premium travel packages across India's most jaw-dropping coasts, peaks and rivers.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/trips"
                  onClick={() => trackEvent('explore_trips_click', 'Engagement', 'Hero CTA')}
                  className="inline-flex items-center justify-center rounded-full bg-[#0B3A6E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1769c5]"
                >
                  Explore Trips
                </Link>
                <a
                  href="https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20want%20to%20book%3A%0A%0ATrip%20Name%3A%20%0ATravel%20Date%3A%20%0ANumber%20Of%20Travelers%3A%20%0A%0APlease%20provide%20details."
                  onClick={() => trackEvent('whatsapp_hero_click', 'WhatsApp', 'Hero CTA')}
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#FFC107] hover:text-white"
                >
                  Book on WhatsApp
                </a>
              </div>
              <StatsGrid />
            </div>

            <div className="rounded-[2.5rem] border border-slate-800 bg-slate-900/85 p-4 shadow-glow sm:p-6 sm:pt-6">
              <div className="grid gap-6">
                <div className="relative overflow-hidden rounded-[2rem] bg-slate-800 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
                  <video
                    ref={heroVideoRef}
                    src="/video/hero.mp4"
                    className="aspect-video h-full w-full object-cover"
                    autoPlay
                    loop
                    playsInline
                    muted
                    preload="metadata"
                    aria-label="Blink Adventures India travel video"
                  />
                  {soundBlocked && (
                    <button
                      type="button"
                      onClick={enableVideoSound}
                      className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-slate-950/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white backdrop-blur-md transition hover:bg-slate-950"
                    >
                      Tap for sound
                    </button>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 to-transparent" />
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Your Adventure Begins Here</p>
                    <p className="text-xl font-semibold text-white">From hidden waterfalls and misty mountains to unforgettable road trips, we're here to turn every journey into a story worth telling...</p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <a
                      href="https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20want%20to%20book%3A%0A%0ATrip%20Name%3A%20%0ATravel%20Date%3A%20%0ANumber%20Of%20Travelers%3A%20%0A%0APlease%20provide%20details."
                      onClick={() => trackEvent('whatsapp_video_click', 'WhatsApp', 'Video Call CTA')}
                      className="rounded-full bg-[#0B3A6E] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#1769c5]"
                    >
                      Chat on WhatsApp
                    </a>
                    <Link
                      to="/contact"
                      onClick={() => trackEvent('callback_video_click', 'Callback', 'Video Request CTA')}
                      className="rounded-full border border-slate-800 bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-[#FFC107] hover:text-white"
                    >
                      Request a callback
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Why Travel with Blink Adventures India?" subtitle="From Himalayan summits to coastal sunsets — every trip is a chapter crafted by adventurers who have walked it first." align="center" />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {['HANDPICKED', 'LOCAL GUIDES', 'MEMORIES FOR LIFE'].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">{item}</p>
                <p className="mt-4 text-lg leading-7 text-slate-300">
                  {item === 'HANDPICKED' ? 'Each itinerary is chosen for unforgettable local experiences and safety.' : item === 'LOCAL GUIDES' ? 'Travel with guides who know the best trails, views, and hidden spots.' : 'Return with stories that last longer than your trip.'}
                </p>
              </motion.div>
            ))}
          </div> 
        </div>
      </section>

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeading title="Popular Trips from Hyderabad" subtitle="Explore our most popular travel packages and book your next escape." />
            <Link to="/trips" className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#FFC107] hover:text-white">
              View all trips <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {featuredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Every kind of adventure" subtitle="Pick the vibe that matches your next story." />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {adventureTypes.map((type) => (
              <FeaturePill key={type} title={type} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Your journey, simplified" subtitle="A clear process for booking your next trip from Hyderabad." align="center" />
          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <div key={step} className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0B3A6E] text-xl font-bold text-white">
                  {index + 1}
                </div>
                <p className="mt-5 text-sm leading-6 text-slate-300">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEW Traveler Reviews Section */}
      <section className="border-t border-slate-800 bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Traveler Reviews" subtitle="Hear from fellow travelers who embarked on journeys from Hyderabad with us." align="center" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((review, i) => (
              <TestimonialCard key={i} testimonial={review} />
            ))}
          </div>
        </div>
      </section>

      {/* NEW FAQs Section */}
      <section className="border-t border-slate-800 bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Frequently Asked Questions" subtitle="Quick answers about our booking process, safety, and tour packages from Hyderabad." align="center" />
          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="rounded-3xl border border-slate-800 bg-slate-900/40 overflow-hidden transition-all duration-300">
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-white transition hover:bg-slate-900/80"
                  >
                    <span>{faq.question}</span>
                    <span className={`text-[#FF9800] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>&#9662;</span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-800/60 px-6 py-5 text-sm leading-7 text-slate-400">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_0.75fr] lg:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Ready to write your next story?</p>
              <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Your next adventure is one message away.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                Blink Adventures India creates trips that include comfortable stays, transportation, sightseeing and unforgettable sunsets.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/gallery" className="rounded-full border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#FFC107] hover:text-white">
                  Gallery
                </Link>
                <Link to="/about" className="rounded-full border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-[#FFC107] hover:text-white">
                  About
                </Link>
                <Link to="/contact" className="rounded-full bg-[#0B3A6E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1769c5]">
                  Contact
                </Link>
              </div>
            </div>
            <div className="rounded-[2.5rem] border border-slate-800 bg-slate-900/85 p-8 shadow-glow">
              <div className="space-y-5">
                <div className="rounded-3xl bg-slate-950/70 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Visual guide</p>
                  <p className="mt-3 text-xl font-semibold text-white">Plan fast, explore faster.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[2rem] bg-slate-950/80 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Explore</p>
                    <p className="mt-3 text-base text-slate-300">All Trips, Gallery, About, Contact.</p>
                  </div>
                  <div className="rounded-[2rem] bg-slate-950/80 p-5">
                    <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Reach Us</p>
                    <p className="mt-3 text-base text-slate-300">+91 80190 55081 / +91 85220 55081</p>
                  </div>
                </div>
                <div className="rounded-[2rem] bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Follow</p>
                  <p className="mt-3 text-base text-slate-300">@blinkadventuresindia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
