import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <h2>Little Lemon</h2>

      <h3>Chicago</h3>

      <p>
        We are a family owned Mediterranean restaurant focused on
        traditional recipes served with a modern twist.
      </p>

      <Link to="/booking">
        <button>Reserve a Table</button>
      </Link>
    </section>
  );
}

export default Hero;