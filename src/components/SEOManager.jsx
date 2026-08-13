import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL, toAbsoluteUrl } from '../config/site';
import { trips } from '../utils/tripData';

const HOME_TITLE = 'Blink Adventures India | Travel Packages & Tours';
const HOME_DESCRIPTION = 'Blink Adventures India offers travel packages, group trips, weekend getaways and customized tour experiences across India. Explore exciting destinations and plan your next trip with us.';
const DEFAULT_IMAGE = toAbsoluteUrl('/favicon.png');

const staticRouteMeta = {
  '/': {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
  '/about': {
    title: 'About Blink Adventures India | Travel Company',
    description: 'Learn about Blink Adventures India and how we design group trips, weekend getaways, and curated travel experiences across India.',
  },
  '/trips': {
    title: 'Travel Packages | Blink Adventures India',
    description: 'Explore travel packages from Blink Adventures India including weekend tours, group trips, and destination getaways across India.',
  },
  '/trips/telangana': {
    title: 'Telangana Trips | Blink Adventures India',
    description: 'Discover Telangana trips from Hyderabad with Blink Adventures India including temple, lake, and waterfall experiences.',
  },
  '/trips-from-hyderabad': {
    title: 'Trips from Hyderabad | Blink Adventures India',
    description: 'Browse one-day and multi-day trips from Hyderabad with Blink Adventures India and choose your next travel experience.',
  },
  '/weekend-trips-from-hyderabad': {
    title: 'Weekend Trips from Hyderabad | Blink Adventures India',
    description: 'Find curated weekend trips from Hyderabad with Blink Adventures India across beaches, hills, and adventure destinations.',
  },
  '/one-day-trips-from-hyderabad': {
    title: 'One Day Trips from Hyderabad | Blink Adventures India',
    description: 'Explore one-day trips from Hyderabad with Blink Adventures India for quick travel escapes and local experiences.',
  },
  '/blog': {
    title: 'Travel Blog | Blink Adventures India',
    description: 'Read travel guides, destination tips, and itinerary ideas from Blink Adventures India for your upcoming trips.',
  },
  '/booking': {
    title: 'Book Your Trip | Blink Adventures India',
    description: 'Reserve your trip with Blink Adventures India by submitting your travel details through our booking form.',
  },
  '/gallery': {
    title: 'Travel Gallery | Blink Adventures India',
    description: 'View travel photos and moments from Blink Adventures India trips across destinations in India.',
  },
  '/contact': {
    title: 'Contact Blink Adventures India',
    description: 'Contact Blink Adventures India for trip planning, booking support, and travel package information.',
  },
  '/admin-login': {
    title: 'Admin Login | Blink Adventures India',
    description: 'Admin login access for Blink Adventures India website management.',
  },
};

const setOrCreateMeta = (attribute, key, value) => {
  if (!value) return;
  let element = document.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', value);
};

const setOrCreateCanonical = (href) => {
  let canonicalElement = document.querySelector('link[rel="canonical"]');
  if (!canonicalElement) {
    canonicalElement = document.createElement('link');
    canonicalElement.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalElement);
  }
  canonicalElement.setAttribute('href', href);
};

const findTripByPath = (path) => {
  const prefix = '/trips/';
  if (!path.startsWith(prefix)) return null;

  const rawTripId = decodeURIComponent(path.slice(prefix.length));
  if (!rawTripId || rawTripId.includes('/')) return null;

  const idMap = {
    'ooty-coonoor': 'isha-ooty-coonoor',
    'kashmir': 'kashmir-adventure',
    'manali': 'manali-kasol-getaway',
  };

  const normalizedTripId = idMap[rawTripId.toLowerCase()] || rawTripId;
  return trips.find((trip) => trip.id === normalizedTripId) || null;
};

function SEOManager() {
  const location = useLocation();

  const seoMeta = useMemo(() => {
    const normalizedPath = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const trip = findTripByPath(normalizedPath);

    if (trip) {
      const tripDescription = trip.subtitle || trip.about || HOME_DESCRIPTION;
      return {
        title: `${trip.title} | Blink Adventures India`,
        description: tripDescription,
        canonical: toAbsoluteUrl(normalizedPath),
        image: trip.image?.startsWith('http') ? trip.image : toAbsoluteUrl(trip.image || '/favicon.png'),
        schema: null,
      };
    }

    const routeMeta = staticRouteMeta[normalizedPath];
    const resolvedPath = routeMeta ? normalizedPath : '/';
    const canonical = toAbsoluteUrl(resolvedPath);
    const schema = resolvedPath === '/'
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Blink Adventures India',
            url: `${SITE_URL}/`,
            logo: DEFAULT_IMAGE,
            description: HOME_DESCRIPTION,
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Blink Adventures India',
            alternateName: 'BlinkAdventuresIndia',
            url: `${SITE_URL}/`,
            description: HOME_DESCRIPTION,
          },
        ]
      : null;

    return {
      title: (routeMeta || staticRouteMeta['/']).title,
      description: (routeMeta || staticRouteMeta['/']).description,
      canonical,
      image: DEFAULT_IMAGE,
      schema,
    };
  }, [location.pathname]);

  useEffect(() => {
    document.title = seoMeta.title;

    setOrCreateMeta('name', 'description', seoMeta.description);
    setOrCreateMeta('name', 'robots', 'index, follow');

    setOrCreateCanonical(seoMeta.canonical);

    setOrCreateMeta('property', 'og:title', seoMeta.title);
    setOrCreateMeta('property', 'og:description', seoMeta.description);
    setOrCreateMeta('property', 'og:type', 'website');
    setOrCreateMeta('property', 'og:url', seoMeta.canonical);
    setOrCreateMeta('property', 'og:image', seoMeta.image);
    setOrCreateMeta('property', 'og:site_name', 'Blink Adventures India');

    setOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    setOrCreateMeta('name', 'twitter:title', seoMeta.title);
    setOrCreateMeta('name', 'twitter:description', seoMeta.description);
    setOrCreateMeta('name', 'twitter:image', seoMeta.image);

    const existingJsonLd = document.querySelectorAll('script[data-seo-jsonld="true"]');
    existingJsonLd.forEach((node) => node.remove());

    if (seoMeta.schema) {
      const schemaItems = Array.isArray(seoMeta.schema) ? seoMeta.schema : [seoMeta.schema];
      schemaItems.forEach((item) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.text = JSON.stringify(item);
        document.head.appendChild(script);
      });
    }
  }, [seoMeta]);

  return null;
}

export default SEOManager;
