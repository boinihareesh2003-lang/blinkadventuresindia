function SectionHeading({ title, subtitle, align = 'left', compact = false }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p className={`${compact ? 'text-xs sm:text-sm' : 'text-sm'} font-semibold uppercase tracking-[0.24em] text-[#FF9800]`}>{title}</p>
      <h2 className={`mt-3 font-semibold tracking-tight text-white ${compact ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-4xl'}`}>{subtitle}</h2>
    </div>
  );
}

export default SectionHeading;
