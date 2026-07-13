import "../styles/Hero.css";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="overlay">
        <div className="hero-content">
          <h1>
            Timeless Elegance,
            <br />
            Woven for <span>You</span>
          </h1>

          <p>
            Handpicked silk sarees that celebrate tradition,
            grace and timeless beauty.
          </p>

          <button>EXPLORE COLLECTION</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;