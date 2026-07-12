import "../styles/DashboardCard.css";

function DashboardCard({ title, value, color, icon }) {
  return (
    <div
      className="dashboard-card"
      style={{ background: color }}
    >
      <div className="dashboard-icon">
        {icon}
      </div>

      <h3 className="dashboard-title">
        {title}
      </h3>

      <h1 className="dashboard-value">
        {value}
      </h1>
    </div>
  );
}

export default DashboardCard;