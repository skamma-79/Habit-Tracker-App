function StatCard({ title, value, subtitle, icon: Icon, tone = "lavender" }) {
  return (
    <article className={`stat-card stat-card-${tone}`}>
      <div className="stat-card-icon" aria-hidden="true">
        {Icon && <Icon size={23} strokeWidth={2.2} />}
      </div>

      <div className="stat-card-content">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{subtitle}</span>
      </div>
    </article>
  );
}

export default StatCard;
