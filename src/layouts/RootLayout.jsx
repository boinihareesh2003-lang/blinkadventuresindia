import { Outlet, NavLink, Link } from 'react-router-dom';
import { Menu, X, MapPin, Mail, Phone, Instagram, MessageCircle } from 'lucide-react';
import logo from '../assets/logo.png';
import { useEffect, useState } from 'react';
import { trackEvent } from '../utils/analytics';
import SEOManager from '../components/SEOManager';

const navigation = [
  { name: 'Home', to: '/' },
  { name: 'Trips', to: '/trips' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'About', to: '/about' },
  { name: 'Contact', to: '/contact' },
];

function RootLayout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#03152a] text-slate-100">
      <SEOManager />

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-slate-800/70 bg-[#03152a]/95 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.7)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center">
            <img 
              src={logo} 
              alt="Blink Adventures India logo" 
              className="h-14 w-14 rounded-full object-cover border-2 border-white/20 shadow-lg sm:h-16 sm:w-16 transition-transform hover:scale-110" 
            />
          </NavLink>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href="https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20want%20to%20book%3A%0A%0ATrip%20Name%3A%20%0ATravel%20Date%3A%20%0ANumber%20Of%20Travelers%3A%20%0A%0APlease%20provide%20details."
              onClick={() => trackEvent('whatsapp_header_click', 'WhatsApp', 'Header CTA')}
              className="rounded-full bg-[#0A3D7A] px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-[#104c8f]"
            >
              Book on WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#07283d]/95 text-slate-200 md:hidden"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-slate-800 bg-[#03152a]/98 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-2xl px-4 py-3 text-base font-medium transition ${
                      isActive ? 'bg-[#0A3D7A] text-white' : 'text-slate-300 hover:bg-[#0A3D7A]/80 hover:text-white'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>
        <Outlet />
      </main>

      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6 sm:gap-3">
        <a
          href="https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20want%20to%20book%20a%20trip.%0A%0APlease%20help%20me%20with%20details."
          onClick={() => trackEvent('whatsapp_float_click', 'WhatsApp', 'Float Widget')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_45px_-22px_rgba(37,211,102,0.85)] transition hover:bg-[#1fae57] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
          aria-label="WhatsApp"
        >
          <MessageCircle size={16} className="sm:size-[16px]" />
          <span className="sr-only sm:not-sr-only">WhatsApp</span>
        </a>
        <a
          href="tel:+918019055081"
          onClick={() => trackEvent('phone_float_click', 'Engagement', 'Float Widget')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0A3D7A] text-white shadow-[0_18px_45px_-22px_rgba(10,61,122,0.7)] transition hover:bg-[#13518f] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
          aria-label="Call us"
        >
          <Phone size={16} className="sm:size-[16px]" />
          <span className="sr-only sm:not-sr-only">Call us</span>
        </a>
        <a
          href="https://www.instagram.com/blinkadventuresindia"
          target="_blank"
          rel="noreferrer"
          onClick={() => trackEvent('instagram_float_click', 'Social', 'Float Widget')}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFD700] text-[#0A3D7A] shadow-[0_18px_45px_-22px_rgba(255,215,0,0.45)] transition hover:bg-[#ffcd00] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3 sm:text-sm"
          aria-label="Instagram"
        >
          <Instagram size={16} className="sm:size-[16px]" />
          <span className="sr-only sm:not-sr-only">Instagram</span>
        </a>
      </div>

      <footer className="border-t border-slate-800 bg-[#03152a]/95 text-slate-400">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:px-8 lg:grid-cols-4">
          <div>
            <p className="text-xl font-semibold text-white">Blink Adventures India</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              Curated adventure travel across India. Beaches, mountains, rivers, and premium experiences designed for explorers.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li><Link to="/trips" className="hover:text-white transition">All Trips</Link></li>
              <li><Link to="/trips-from-hyderabad" className="hover:text-white transition">Trips from Hyderabad</Link></li>
              <li><Link to="/weekend-trips-from-hyderabad" className="hover:text-white transition">Weekend Trips</Link></li>
              <li><Link to="/one-day-trips-from-hyderabad" className="hover:text-white transition">One Day Trips</Link></li>
              <li><Link to="/trips/telangana" className="hover:text-white transition">Telangana Getaways</Link></li>
              <li><Link to="/blog" className="hover:text-white transition">Travel Guides & Blog</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Reach Us</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2"><Phone size={16} /><a href="tel:+918019055081" className="hover:text-white">+91 80190 55081</a></li>
              <li className="flex items-center gap-2"><Phone size={16} /><a href="tel:+918522055081" className="hover:text-white">+91 85220 55081</a></li>
              <li className="flex items-center gap-2"><Mail size={16} /><a href="mailto:blinkadventures@gmail.com" className="hover:text-white">blinkadventures@gmail.com</a></li>
              <li className="flex items-center gap-2"><MapPin size={16} /><span className="leading-6">Ashok Nagar, Ramachandrapuram, Hyderabad, Telangana 502032</span></li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Follow</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">@blinkadventuresindia</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                href="https://wa.me/918522055081?text=Hello%20Blink%20Adventures%20India%2C%0A%0AI%20want%20to%20book%3A%0A%0ATrip%20Name%3A%20%0ATravel%20Date%3A%20%0ANumber%20Of%20Travelers%3A%20%0A%0APlease%20provide%20details."
                onClick={() => trackEvent('whatsapp_footer_click', 'WhatsApp', 'Footer CTA')}
                className="rounded-full bg-[#0A3D7A] px-4 py-2 text-white transition hover:bg-[#13518f]"
              >
                Chat on WhatsApp
              </a>
              <a 
                href="tel:+918019055081" 
                onClick={() => trackEvent('phone_footer_click', 'Engagement', 'Footer CTA')}
                className="rounded-full border border-slate-800 px-4 py-2 text-slate-400 transition hover:border-[#FFD700] hover:text-white"
              >
                Call us
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          © 2026 Blink Adventures India · Designed for premium travelers
        </div>
      </footer>
    </div>
  );
}

export default RootLayout;
