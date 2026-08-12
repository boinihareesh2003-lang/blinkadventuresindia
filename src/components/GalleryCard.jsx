function GalleryCard({ item }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/70 shadow-glow transition hover:-translate-y-1 hover:border-[#FFC107]">
      <img 
        src={item.image} 
        alt={`${item.title} trip experience - Blink Adventures India`} 
        loading="lazy" 
        width={400}
        height={300}
        className="h-72 w-full object-cover" 
      />
      <div className="space-y-1 p-5">
        <p className="text-sm uppercase tracking-[0.24em] text-[#FF9800]">{item.subtitle}</p>
        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
      </div>
    </article>
  );
}

export default GalleryCard;
