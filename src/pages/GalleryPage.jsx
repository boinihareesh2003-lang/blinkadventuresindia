import SectionHeading from '../components/SectionHeading';
import GalleryCard from '../components/GalleryCard';
import { galleryItems } from '../utils/tripData';

function GalleryPage() {
  return (
    <>
      <h1 className="sr-only">Blink Adventures India Travel Gallery</h1>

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
