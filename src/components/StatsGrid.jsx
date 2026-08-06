function StatsGrid() {
  const stats = [
    { label: 'Happy travelers', value: '5k+' },
    { label: 'Destinations', value: '20+' },
    { label: 'Avg. rating', value: '4.9★' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div key={stat.label} className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-6 text-center">
          <p className="text-3xl font-semibold text-white">{stat.value}</p>
          <p className="mt-2 text-sm uppercase tracking-[0.24em] text-slate-400">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}

export default StatsGrid;
