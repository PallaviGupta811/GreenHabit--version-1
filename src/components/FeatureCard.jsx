function FeatureCard({ icon, title, description }) {
  return (
    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        textAlign: "center",
        width: "280px",
      }}
    >
      <div
        style={{
          fontSize: "40px",
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h3>{title}</h3>

      <p
        style={{
          color: "#666",
          marginTop: "10px",
        }}
      >
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;