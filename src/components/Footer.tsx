import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>TAAMARA</h2>
          <p>
            Handpicked silk sarees that celebrate tradition,
            elegance and timeless beauty.
          </p>
        </div>


        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#">Home</a>
          <a href="#">Collection</a>
          <a href="#">New Arrivals</a>
          <a href="#">About Us</a>
          <a href="#">Contact</a>
        </div>


        <div className="footer-contact">
          <h3>Contact</h3>
          <p>📍 Kerala, India</p>
          <p>📞 +91 XXXXX XXXXX</p>
          <p>✉ taamara.sarees@gmail.com</p>
        </div>


        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>Pinterest</p>
        </div>

      </div>


      <div className="footer-bottom">
        © 2026 Taamara Sarees. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;