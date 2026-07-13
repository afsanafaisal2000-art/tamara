import "../styles/About.css";
import hero from "../assets/hero.png";

function About() {
  return (
    <section className="about">
      <div className="about-image">
        <img src={hero} alt="Taamara Sarees" />
      </div>

      <div className="about-content">
        <h2>About TAAMARA</h2>

        <p>
          At TAAMARA, every saree is carefully handpicked to celebrate
          tradition, elegance, and timeless beauty. Our collection blends
          luxurious craftsmanship with modern sophistication, making every
          woman feel confident and graceful.
        </p>

        <button>Read More</button>
      </div>
    </section>
  );
}

export default About;