import "../styles/ImpactCard.css";

function ImpactCard({ icon, title, value, unit }) {
  return (
    <div className="impact-card">

      <div className="impact-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <h1>
        {value}
        <span>{unit}</span>
      </h1>

    </div>
  );
}

export default ImpactCard;