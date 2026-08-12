import ContactForm from '../components/ContactForm';
import SectionHeading from '../components/SectionHeading';
import SEO from '../components/SEO';
import { MapPin, Phone, MessageCircle, Instagram } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

function ContactPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Blink Adventures India",
    "description": "Get in touch with Blink Adventures India. Book a tour, request callback, or message us on WhatsApp.",
    "publisher": {
      "@type": "TravelAgency",
      "name": "Blink Adventures India",
      "url": "https://blink-adventures.vercel.app"
    }
  };

  return (
    <>
      <SEO
        title="Contact Blink Adventures India | Hyderabad Travel & Trips"
        description="Get in touch with Blink Adventures India. Reach us via phone call, WhatsApp messaging, or email. We are ready to help you plan your next trip from Hyderabad."
        schema={pageSchema}
      />

      <section className="bg-slate-950 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_0.75fr] lg:items-start">
            <div className="space-y-6">
              <SectionHeading
                title="Let's plan your next trip"
                subtitle="We respond within hours, every day of the week."
              />
              <div className="grid gap-6 rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 sm:p-10">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-orange-300">Contact</p>
                  <p className="mt-3 text-lg font-semibold text-white">Blink Adventures India</p>
                </div>
                <div className="space-y-4 rounded-[1.75rem] border border-slate-800 bg-slate-950 px-5 py-5">
                  <div className="flex items-start gap-3 text-slate-300">
                    <MapPin size={20} />
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Location</p>
                      <p className="mt-2 text-base font-semibold text-white">
                        Ashok Nagar, Ramachandrapuram,
                        <br /> Hyderabad, Telangana 502032
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <a
                    href="tel:+918019055081"
                    onClick={() => trackEvent('contact_phone_click', 'Engagement', 'Contact Page Call')}
                    className="rounded-[1.75rem] border border-slate-800 bg-slate-950 px-5 py-5 text-left transition hover:border-[#FFC107]"
                  >
                    <div className="flex items-center gap-3 text-slate-300">
                      <Phone size={20} />
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Call</p>
                        <p className="mt-2 text-base font-semibold text-white">+91 80190 55081</p>
                      </div>
                    </div>
                  </a>
                  <a
                    href="https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20am%20interested%20in%20your%20travel%20packages.%0A%0APlease%20share%20more%20details."
                    onClick={() => trackEvent('contact_whatsapp_click', 'WhatsApp', 'Contact Page Message')}
                    className="rounded-[1.75rem] border border-slate-800 bg-slate-950 px-5 py-5 text-left transition hover:border-[#FFC107]"
                  >
                    <div className="flex items-center gap-3 text-slate-300">
                      <MessageCircle size={20} />
                      <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">WhatsApp</p>
                        <p className="mt-2 text-base font-semibold text-white">+91 85220 55081</p>
                      </div>
                    </div>
                  </a>
                </div>
                <div className="rounded-[1.75rem] border border-slate-800 bg-slate-950 px-5 py-5">
                  <div className="flex items-center gap-3 text-slate-300">
                    <Instagram size={20} />
                    <div>
                      <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">Instagram</p>
                      <a
                        href="https://www.instagram.com/blinkadventuresindia"
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 block text-base font-semibold text-white transition hover:text-[#FFC107]"
                      >
                        @blinkadventuresindia
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
