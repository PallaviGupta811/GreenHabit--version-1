import "../styles/HowItWorks.css";

function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Choose Eco Habits",
      description:
        "Select simple sustainable habits such as saving water, recycling, or using public transport.",
    },
    {
      number: "02",
      title: "Complete Daily",
      description:
        "Mark habits as completed each day and stay consistent with your eco-friendly lifestyle.",
    },
    {
      number: "03",
      title: "Track Your Progress",
      description:
        "Monitor your Eco Score, achievements, and streaks through an interactive dashboard.",
    },
    {
      number: "04",
      title: "Create Real Impact",
      description:
        "Every small habit contributes to protecting our environment and supporting SDG 13.",
    },
  ];

  return (
    <section className="how-section">
      <h2>How GreenHabit Works</h2>

      <p className="subtitle">
        Four simple steps to build sustainable habits.
      </p>

      <div className="steps">
        {steps.map((step) => (
          <div className="step-card" key={step.number}>
            <div className="step-number">{step.number}</div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;