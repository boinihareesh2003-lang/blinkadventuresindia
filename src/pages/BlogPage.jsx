import { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import Breadcrumbs from '../components/Breadcrumbs';
import SEO from '../components/SEO';

const articles = [
  {
    id: 'weekend-trips-from-hyderabad',
    title: 'Best Weekend Trips from Hyderabad',
    subtitle: 'Plan your perfect 2 to 3-day weekend escape from Hyderabad.',
    date: 'August 10, 2026',
    author: 'Blink Adventures Editorial',
    content: (
      <div className="space-y-6 text-slate-300 text-base leading-7">
        <p>
          Hyderabad is perfectly positioned for weekend explorers. With excellent highway connectivity and direct overnight trains, you can easily access mountain retreats, serene beaches, and historic monuments in neighboring states. Here are the top weekend getaways:
        </p>
        <h3 className="text-xl font-bold text-white mt-4">1. Coorg & Chikmagalur (Karnataka)</h3>
        <p>
          If misty mountains and coffee plantations are your style, Coorg and Chikmagalur are the ideal weekend escapes. Reachable via overnight trains or buses to Mysore or Bangalore, these hill stations offer cascading waterfalls, scenic viewpoints like Mullayanagiri, and tea gardens.
        </p>
        <h3 className="text-xl font-bold text-white mt-4">2. Gokarna & Dandeli (Karnataka)</h3>
        <p>
          For beach lovers and water sports enthusiasts, the Gokarna-Dandeli combo offers the best of both worlds. Enjoy kayaking and boating on the Kali River in Dandeli, followed by beach trekking and temple hopping in Gokarna.
        </p>
        <h3 className="text-xl font-bold text-white mt-4">3. Lonavala & Western Ghats (Maharashtra)</h3>
        <p>
          Monsoon transforms the Western Ghats into a paradise. Explore Visapur Fort, Rajmachi Trek, and Pawna Lake near Lonavala for a refreshing, adventurous weekend.
        </p>
      </div>
    )
  },
  {
    id: 'one-day-trips-from-hyderabad',
    title: 'Best One Day Trips from Hyderabad',
    subtitle: 'Quick single-day itineraries to escape city life.',
    date: 'August 08, 2026',
    author: 'Blink Adventures Editorial',
    content: (
      <div className="space-y-6 text-slate-300 text-base leading-7">
        <p>
          Don't have a full weekend? Telangana features outstanding destinations located within 200 km of Hyderabad that you can explore in a single day:
        </p>
        <h3 className="text-xl font-bold text-white mt-4">1. Ramappa Temple, Laknavaram Lake & Bogatha Waterfalls</h3>
        <p>
          This is the ultimate day-trip package from Hyderabad. You start early at 6 AM, visit the Kakatiya architecture at Ramappa Temple, walk across the famous hanging wooden bridge on Laknavaram Lake, and enjoy the views of Bogatha Waterfalls.
        </p>
        <h3 className="text-xl font-bold text-white mt-4">2. Ananthagiri Hills, Vikarabad</h3>
        <p>
          Located just 80 km away, Ananthagiri Hills offers lush forests, trekking trails, and viewpoints. It is the closest hill station to Hyderabad.
        </p>
        <h3 className="text-xl font-bold text-white mt-4">3. Kondapochamma Sagar & Singur Dam</h3>
        <p>
          Perfect for a quiet morning drive or sunset view, these reservoir spots offer peaceful backdrops and pleasant breezes.
        </p>
      </div>
    )
  },
  {
    id: 'coorg-trip-guide',
    title: 'Coorg Trip from Hyderabad: Complete Guide',
    subtitle: 'Everything you need to know before booking a Coorg package.',
    date: 'July 28, 2026',
    author: 'Blink Adventures Editorial',
    content: (
      <div className="space-y-6 text-slate-300 text-base leading-7">
        <p>
          Coorg, often referred to as the 'Scotland of India', is one of the most requested destinations. Here is the complete travel guide:
        </p>
        <h3 className="text-xl font-bold text-white mt-4">How to reach Coorg from Hyderabad</h3>
        <p>
          The most convenient route is taking an overnight train (like the Kachiguda-Mysore Express) to Mysore, then a private vehicle or bus to Coorg (about 3 hours drive). Alternatively, fly to Bangalore or Mangalore and drive from there.
        </p>
        <h3 className="text-xl font-bold text-white mt-4">Top attractions to visit in Coorg</h3>
        <ul className="list-disc pl-5 space-y-2 text-slate-400">
          <li><strong>Abbey Falls & Mallalli Falls:</strong> Roaring waterfalls nestled inside coffee estates.</li>
          <li><strong>Mandalpatti Trek:</strong> A thrilling jeep ride through misty grasslands to the peak.</li>
          <li><strong>Dubare Elephant Camp:</strong> Interact with elephants, enjoy rafting, and walk along the river.</li>
          <li><strong>Tibetan Golden Temple (Bylakuppe):</strong> Beautiful monastery with massive gold statues.</li>
        </ul>
        <h3 className="text-xl font-bold text-white mt-4">Best time to visit</h3>
        <p>
          Coorg is beautiful year-round, but the monsoon season (July to September) offers lush greenery and full waterfalls, while the winter (October to March) is perfect for trekking and plantation walks.
        </p>
      </div>
    )
  },
  {
    id: 'gokarna-trip-guide',
    title: 'Gokarna Trip from Hyderabad: Complete Guide',
    subtitle: 'Beaches, treks, and temples in Karnataka\'s coastal paradise.',
    date: 'July 15, 2026',
    author: 'Blink Adventures Editorial',
    content: (
      <div className="space-y-6 text-slate-300 text-base leading-7">
        <p>
          Gokarna is the perfect alternative to Goa, offering clean beaches, beach trekking routes, and rich history. Here is how to plan your trip:
        </p>
        <h3 className="text-xl font-bold text-white mt-4">The Beach Trek Route</h3>
        <p>
          Gokarna is famous for its beach trek which connects the major coastal spots: Kudle Beach, Om Beach, Half Moon Beach, and Paradise Beach. You hike over small hills, overlooking the Arabian Sea, with forests on one side and waves on the other.
        </p>
        <h3 className="text-xl font-bold text-white mt-4">Must-visit spots</h3>
        <ul className="list-disc pl-5 space-y-2 text-slate-400">
          <li><strong>Mahabaleshwar Temple:</strong> An ancient temple dedicated to Lord Shiva housing the Atmalinga.</li>
          <li><strong>Om Beach:</strong> Shaped naturally like the spiritual 'Om' symbol, famous for water sports and cafes.</li>
          <li><strong>Mirzan Fort:</strong> Historical fort with grand brick arches, looking like a green castle in monsoons.</li>
          <li><strong>Honnavar Backwaters:</strong> Enjoy boating in the serene mangrove forests.</li>
        </ul>
      </div>
    )
  }
];

function BlogPage() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Blink Adventures Blog | Hyderabad Travel Guides",
    "description": "Read curated weekend travel guides, trip itineraries and travel tips from Hyderabad to destinations across India.",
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
        "name": "Blog",
        "item": "https://blink-adventures.vercel.app/blog"
      }
    ]
  };

  return (
    <>
      <SEO
        title="Blink Adventures India Blog | Travel Guides & Itineraries from Hyderabad"
        description="Explore travel guides, itineraries, weekend trip ideas and travel packages starting from Hyderabad to Coorg, Gokarna, Kerala, and Telangana destinations."
        schema={[pageSchema, breadcrumbSchema]}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: 'Blog', to: '/blog' }]} />

          {!selectedArticle ? (
            <>
              <SectionHeading
                title="Blink Adventures Travel Guides"
                subtitle="Expertly curated itineraries, packing lists, and local guides for your next escape from Hyderabad."
              />

              <div className="mt-12 grid gap-8 md:grid-cols-2">
                {articles.map((article) => (
                  <article
                    key={article.id}
                    className="flex flex-col justify-between rounded-[2rem] border border-slate-800 bg-slate-900/60 p-8 shadow-glow transition hover:border-[#FFC107] hover:bg-slate-900/80 cursor-pointer"
                    onClick={() => setSelectedArticle(article)}
                  >
                    <div>
                      <span className="text-xs uppercase tracking-[0.24em] text-[#FF9800]">
                        {article.date} · By {article.author}
                      </span>
                      <h2 className="mt-4 text-2xl font-bold text-white hover:text-[#FFC107] transition">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-slate-300 text-sm leading-6">
                        {article.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#1E88E5] hover:text-[#FFC107] transition self-start"
                    >
                      Read full article &rarr;
                    </button>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-3xl">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-300 transition hover:border-[#FFC107] hover:text-white"
              >
                &larr; Back to all guides
              </button>

              <article className="rounded-[2.5rem] border border-slate-800 bg-slate-900/70 p-6 sm:p-10 shadow-glow">
                <header className="space-y-4">
                  <span className="text-xs uppercase tracking-[0.24em] text-[#FF9800]">
                    {selectedArticle.date} · By {selectedArticle.author}
                  </span>
                  <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {selectedArticle.title}
                  </h1>
                  <p className="text-lg leading-7 text-slate-300 italic border-l-2 border-[#FF9800] pl-4">
                    {selectedArticle.subtitle}
                  </p>
                </header>

                <div className="mt-8 border-t border-slate-800 pt-8">
                  {selectedArticle.content}
                </div>
              </article>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default BlogPage;
