import { Link } from "react-router-dom";
import "../styles/CTASection.css";

function CTASection() {
  return (
    <section className="cta">

      <h2>
        Ready to Build Greener Habits?
      </h2>

      <p>
        Join GreenHabit today and take one small step toward a healthier planet.
      </p>

      <Link to="/tracker">
        <button>
          Start Tracking
        </button>
      </Link>

    </section>
  );
}

export default CTASection;