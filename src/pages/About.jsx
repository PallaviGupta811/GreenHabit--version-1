import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "60px",
          textAlign: "center",
        }}
      >
        <h1>About GreenHabit</h1>

        <p>
          GreenHabit encourages people to build eco-friendly habits and
          contribute toward SDG 13: Climate Action.
        </p>
      </div>
    </>
  );
}

export default About;