import SectionHeading from '../components/SectionHeading';
import GalleryCard from '../components/GalleryCard';
import SEO from '../components/SEO';
import { galleryItems } from '../utils/tripData';

function GalleryPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Blink Adventures India Travel Gallery",
    "description": "View real travel photos and experiences from our customers on group trips across India with Blink Adventures.",
    "publisher": {
      "@type": "TravelAgency",
      "name": "Blink Adventures India",
      "url": "https://blink-adventures.vercel.app"
    }
  };

  return (
    <>
      <SEO
        title="Travel Gallery & Customer Photos | Blink Adventures India"
        description="See real memories and photos of our group tours, trekking, and beach trips from Hyderabad. View the Blink Adventures India traveler community in action."
        schema={pageSchema}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Gallery of Adventures" subtitle="Every frame, a story. Every story, a trip with Blink Adventures India." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <GalleryCard key={`${item.title}-${item.subtitle}`} item={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default GalleryPage;
