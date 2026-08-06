function TestimonialCard({ testimonial }) {
  return (
    <article className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:border-[#FFD700]/80 hover:bg-[#0A3D7A]/15">
      <p className="text-lg leading-8 text-slate-100">“{testimonial.quote}”</p>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-[#FF8C00]/10 text-xl font-semibold text-[#FF8C00]">
          {testimonial.initials}
        </div>
        <div>
          <p className="font-semibold text-white">{testimonial.name}</p>
          <p className="text-sm text-slate-400">{testimonial.location}</p>
        </div>
      </div>
    </article>
  );
}

export default TestimonialCard;
