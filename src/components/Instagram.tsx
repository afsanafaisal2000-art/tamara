import "../styles/Instagram.css";

import look1 from "../assets/Instagram/look1.png";
import look2 from "../assets/Instagram/look2.png";
import look3 from "../assets/Instagram/look3.png";
import look4 from "../assets/Instagram/look4.png";
import look5 from "../assets/Instagram/look5.png";
import look6 from "../assets/Instagram/look6.png";

const images = [look1, look2, look3, look4, look5, look6];

function Instagram() {
  return (
    <section className="instagram">
      <h2>Follow Us on Instagram</h2>

      <p>@taamara.sarees</p>

      <div className="instagram-grid">
        {images.map((image, index) => (
          <div className="instagram-card" key={index}>
            <img src={image} alt={`Instagram ${index + 1}`} />
          </div>
        ))}
      </div>

      <a
        href="https://www.instagram.com/taamara.sarees"
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-btn"
      >
        Visit Instagram
      </a>
    </section>
  );
}

export default Instagram;