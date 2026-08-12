import SectionHeading from '../components/SectionHeading';
import SEO from '../components/SEO';

const highlights = [
  'Expertly planned weekend and holiday trips',
  'Comfortable transportation and quality accommodations',
  'Friendly and experienced trip captains',
  'Safe, affordable, and well-organized experiences',
  'Perfect for solo travelers, couples, friends, and corporate groups',
  'Transparent pricing with no hidden surprises',
  'Hundreds of unforgettable memories waiting to be created',
];

function AboutPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About Blink Adventures India",
    "description": "Learn about Blink Adventures India, a premium travel company based in Hyderabad offering curated group trips and weekend tours.",
    "publisher": {
      "@type": "TravelAgency",
      "name": "Blink Adventures India",
      "url": "https://blink-adventures.vercel.app"
    }
  };

  return (
    <>
      <SEO
        title="About Blink Adventures India | Hyderabad Travel Company"
        description="Learn about Blink Adventures India, a premium travel company based in Hyderabad. We offer curated group trips, weekend treks, and adventure tours across India."
        schema={pageSchema}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 lg:space-y-10">
            <div className="space-y-6">
              <SectionHeading title="About Blink Adventures India" subtitle="Join us and discover India one adventure at a time." />

              <div className="mx-auto max-w-2xl overflow-hidden rounded-[2.5rem] border border-slate-800 bg-slate-900/95 p-4 shadow-glow sm:p-6">
                <img
                  src="https://res.cloudinary.com/dkljamgzd/image/upload/f_auto,q_auto/founder_fxwzgz"
                  alt="Blink Adventures India founder and team - travel experience organizers"
                  loading="lazy"
                  width={600}
                  height={400}
                  className="w-full rounded-[1.5rem] object-contain"
                />
              </div>
            </div>

            <div className="rounded-[2.5rem] border border-slate-800 bg-slate-900/95 p-6 shadow-glow sm:p-8">
              <div className="space-y-5 text-slate-300">
                <p className="text-lg leading-8">
                  At Blink Adventures India, we believe that every journey should be more than just a trip — it should become a memory that lasts a lifetime. We specialize in carefully planned group tours, weekend getaways, trekking adventures, camping experiences, and road trips across some of India’s most beautiful destinations.
                </p>
                <p className="text-base leading-7">
                  Our goal is to make travel exciting, affordable, and hassle-free. Whether you&apos;re a solo traveler looking to meet new people, a group of friends planning an adventure, or someone seeking a peaceful escape from city life, we create experiences that bring people together through exploration and adventure.
                </p>
                <p className="text-base leading-7">
                  From misty mountains and scenic waterfalls to pristine beaches and wildlife destinations, every itinerary is designed with comfort, safety, fun, and unforgettable moments in mind. Our experienced trip captains ensure every traveler enjoys a smooth, well-organized, and memorable journey.
                </p>
                <p className="text-base leading-7">
                  At Blink Adventures India, we don&apos;t just organize tours — we build a community of passionate travelers who love discovering new places, making new friends, and creating stories worth sharing.
                </p>
              </div>

              <div className="mt-8 rounded-[2rem] border border-slate-800 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Why Choose Blink Adventures India?</p>
                <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-300 sm:grid-cols-2">
                  {highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#FF9800]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Our Mission</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    To inspire people to explore India&apos;s incredible beauty by providing safe, affordable, and unforgettable travel experiences that connect people with nature, culture, and adventure.
                  </p>
                </div>
                <div className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Our Vision</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    To become one of India&apos;s most trusted adventure travel communities, known for exceptional service, memorable experiences, and a passion for responsible tourism.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
