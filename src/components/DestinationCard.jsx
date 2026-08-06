import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function DestinationCard({ destination }) {
  return (
    <article className="group overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#FF8C00]/80 hover:bg-[#0A3D7A]/20">
      <div className="relative h-72 overflow-hidden rounded-[2.25rem]">
        <img
          src={destination.image}
          alt={destination.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D7A]/90 via-transparent to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="text-sm uppercase tracking-[0.24em] text-[#FFD700]">{destination.category}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight">{destination.title}</h3>
          <p className="mt-2 text-sm text-slate-200/90">{destination.location}</p>
        </div>
      </div>
      <div className="space-y-4 px-6 py-6 text-slate-200">
        <p className="text-sm leading-6 text-slate-300">{destination.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[#FFD700]">{destination.duration}</span>
          <Link
            to="/trips"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF8C00] transition group-hover:text-[#FFD700]"
          >
            Explore <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default DestinationCard;
