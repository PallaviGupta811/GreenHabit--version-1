import "./../styles/Hero.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="hero-badge">
          🌍 Supporting UN SDG 13 – Climate Action
        </span>

        <h1>
          Small Habits.
          <br />
          <span>Big Impact.</span>
        </h1>

        <p>
          GreenHabit empowers you to adopt sustainable daily habits,
          monitor your environmental impact, earn Eco Points,
          and take meaningful action toward a healthier planet.
        </p>

        <div className="hero-buttons">

          <Link to="/tracker">
            <button className="primary-btn">
              Start Tracking
            </button>
          </Link>

          <Link to="/dashboard">
            <button className="secondary-btn">
              View Dashboard
            </button>
          </Link>

        </div>

        <div className="hero-stats">

          <div>
            <h2>15+</h2>
            <p>Eco Habits</p>
          </div>

          <div>
            <h2>100%</h2>
            <p>Free</p>
          </div>

          <div>
            <h2>24/7</h2>
            <p>Track Anytime</p>
          </div>

        </div>

      </div>

      <div className="hero-right">

        <div className="floating-card">
          <h3>🌱 Eco Score</h3>
          <h1>150</h1>
          <p>Eco Points</p>
        </div>

        <div className="floating-card">
          <h3>🔥 Daily Streak</h3>
          <h1>7</h1>
          <p>Days</p>
        </div>

        <div className="floating-card">
          <h3>🏆 Achievement</h3>
          <h2>Eco Beginner</h2>
        </div>

      </div>

    </section>
  );
}

export default Hero;