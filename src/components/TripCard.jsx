 import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

function TripCard({ trip }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[#1E88E5] bg-[#071628]/90 shadow-[0_30px_70px_-40px_rgba(30,136,229,0.55)] transition hover:-translate-y-1 hover:border-[#FFC107] hover:bg-[#071628]/95">
      <div className="relative h-72 overflow-hidden">
        <img src={trip.image} alt={trip.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071628]/95 to-transparent p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-[#FFC107]">Featured</p>
          <h3 className="mt-2 text-xl font-semibold text-white">{trip.title}</h3>
        </div>
      </div>
      <div className="space-y-3 p-6">
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
          <span className="text-[#1E88E5]">{trip.category}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#0B3A6E] px-3 py-1 text-slate-100">
            {trip.rating} <Star size={14} className="text-[#FFC107]" />
          </span>
        </div>
        <p className="text-sm leading-6 text-slate-300">{trip.subtitle}</p>
        <div className="grid gap-2 text-sm text-slate-400 sm:grid-cols-2">
          <span>{trip.duration}</span>
          <span>{trip.seats}</span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-lg font-semibold text-white">Starts from {trip.price}</p>
          <Link to={`/trips/${trip.id}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E88E5] transition hover:text-[#FFC107]">
            View Trip <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default TripCard;
