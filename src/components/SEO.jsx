import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const defaultTitle = "Blink Adventures India | Trips & Travel Packages from Hyderabad";
const defaultDescription = "Blink Adventures India offers curated group trips, weekend getaways, one-day trips and travel packages from Hyderabad to Telangana, Karnataka, Kerala, Goa, Kashmir, Himachal Pradesh and other destinations across India.";
const defaultCanonicalDomain = "https://blink-adventures.vercel.app";

function SEO({
  title = defaultTitle,
  description = defaultDescription,
  canonicalUrl,
  ogTitle,
  ogDescription,
  ogImage,
  ogUrl,
  ogType = 'website',
  twitterTitle,
  twitterDescription,
  twitterImage,
  robots = 'index, follow',
  schema
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Title
    document.title = title;

    // Helper to update/create meta tags
    const updateOrCreateMeta = (attr, attrValue, content) => {
      if (content === undefined || content === null) return;
      let element = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to update/create link tags
    const updateOrCreateLink = (rel, href) => {
      if (!href) return;
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    // 2. Meta description
    updateOrCreateMeta('name', 'description', description);

    // 3. Robots directive
    updateOrCreateMeta('name', 'robots', robots);

    // 4. Canonical URL
    const canonical = canonicalUrl || `${defaultCanonicalDomain}${location.pathname}`;
    updateOrCreateLink('canonical', canonical);

    // 5. Open Graph tags
    updateOrCreateMeta('property', 'og:title', ogTitle || title);
    updateOrCreateMeta('property', 'og:description', ogDescription || description);
    updateOrCreateMeta('property', 'og:url', ogUrl || canonical);
    updateOrCreateMeta('property', 'og:type', ogType);
    updateOrCreateMeta('property', 'og:image', ogImage || `${defaultCanonicalDomain}/favicon.png`);

    // 6. Twitter tags
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:title', twitterTitle || ogTitle || title);
    updateOrCreateMeta('name', 'twitter:description', twitterDescription || ogDescription || description);
    updateOrCreateMeta('name', 'twitter:image', twitterImage || ogImage || `${defaultCanonicalDomain}/favicon.png`);

    // 7. Structured Data (JSON-LD)
    let schemaScript = document.getElementById('jsonld-seo');
    if (schemaScript) {
      schemaScript.remove();
    }
    if (schema) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'jsonld-seo';
      schemaScript.type = 'application/ld+json';
      schemaScript.text = JSON.stringify(schema);
      document.head.appendChild(schemaScript);
    }

    return () => {
      // Clean up dynamic schema script when component unmounts
      const sScript = document.getElementById('jsonld-seo');
      if (sScript) {
        sScript.remove();
      }
    };
  }, [
    title,
    description,
    canonicalUrl,
    ogTitle,
    ogDescription,
    ogImage,
    ogUrl,
    ogType,
    twitterTitle,
    twitterDescription,
    twitterImage,
    robots,
    schema,
    location.pathname
  ]);

  return null;
}

export default SEO;
