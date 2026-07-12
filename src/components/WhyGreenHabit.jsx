import FeatureCard from "./FeatureCard";
import { FaLeaf, FaChartLine, FaAward } from "react-icons/fa";

function WhyGreenHabit() {
  return (
    <section
      style={{
        padding: "80px 8%",
        background: "#F5F9F6",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "2.8rem",
          color: "#1B4332",
          marginBottom: "15px",
        }}
      >
        Why Choose GreenHabit?
      </h2>

      <p
        style={{
          textAlign: "center",
          maxWidth: "700px",
          margin: "0 auto 60px",
          color: "#666",
          lineHeight: "1.7",
        }}
      >
        GreenHabit helps you build environmentally friendly habits through
        simple daily actions, progress tracking, and motivational rewards.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: "30px",
        }}
      >
        <FeatureCard
          icon={<FaLeaf color="#2E7D32" />}
          title="Build Eco Habits"
          description="Create small daily habits that make a lasting positive impact on the environment."
        />

        <FeatureCard
          icon={<FaChartLine color="#2E7D32" />}
          title="Track Progress"
          description="Monitor your Eco Score, completion rate, and sustainability journey."
        />

        <FeatureCard
          icon={<FaAward color="#2E7D32" />}
          title="Earn Achievements"
          description="Unlock achievements and stay motivated while making greener lifestyle choices."
        />
      </div>
    </section>
  );
}

export default WhyGreenHabit;