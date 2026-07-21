import "./DashboardCard.css";

function DashboardCard({
  title,
  value,
  color,
  icon,
}) {
  return (
    <div className="dashboard-card">

      <div>

        <p className="dashboard-title">
          {title}
        </p>

        <h2
          className="dashboard-value"
          style={{ color }}
        >
          {value}
        </h2>

      </div>

      <div className="dashboard-icon">
        {icon}
      </div>

    </div>
  );
}

export default DashboardCard;