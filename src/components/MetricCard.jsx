export default function MetricCard({
  title,
  value,
  icon,
}) {
  return (
    <div className="metric-card">
      <div className="metric-icon">
        {icon}
      </div>

      <div>
        <h4>{title}</h4>

        <h2>{value}</h2>
      </div>
    </div>
  );
}