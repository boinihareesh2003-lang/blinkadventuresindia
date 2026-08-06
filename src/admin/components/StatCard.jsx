function StatCard({ icon, iconClass, title, value }) {
  return (
    <div className="stat-card">

      <div className={`card-icon ${iconClass}`}>
        {icon}
      </div>

      <h2>{value}</h2>

      <p>{title}</p>

    </div>
  );
}

export default StatCard;