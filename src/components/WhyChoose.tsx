import "../styles/WhyChoose.css";
import { ShieldCheck, Sparkles, Truck, HeartHandshake } from "lucide-react";

function WhyChoose() {
  return (
    <section className="why">
      <h2>Why Choose TAAMARA?</h2>

      <p>Luxury, trust, and timeless elegance in every saree.</p>

      <div className="why-grid">

        <div className="why-card">
          <Sparkles size={40} />
          <h3>Premium Quality</h3>
          <p>Carefully selected silk and designer sarees.</p>
        </div>

        <div className="why-card">
          <HeartHandshake size={40} />
          <h3>Handpicked With Love</h3>
          <p>Every saree is chosen with attention to detail.</p>
        </div>

        <div className="why-card">
          <Truck size={40} />
          <h3>Worldwide Shipping</h3>
          <p>Fast and secure delivery across the globe.</p>
        </div>

        <div className="why-card">
          <ShieldCheck size={40} />
          <h3>Secure Payments</h3>
          <p>100% safe and trusted payment methods.</p>
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;