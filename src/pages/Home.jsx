import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WhyGreenHabit from "../components/WhyGreenHabit";
import HowItWorks from "../components/HowItWorks";
import SDGSection from "../components/SDGSection";
import StatsSection from "../components/StatsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

function Home({ darkMode, toggleDarkMode }) {
  return (
    <>
      <Navbar />

      <Hero />

      <WhyGreenHabit />

      <HowItWorks />

      <SDGSection />

      <StatsSection />

      <CTASection />

      <Footer />
    </>
  );
}

export default Home;