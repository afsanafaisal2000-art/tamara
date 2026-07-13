import { HandHeart, Gem, Truck, ShieldCheck } from "lucide-react";
import "../styles/FeatureBar.css";

function FeatureBar() {
  return (
    <section className="feature-bar">

      <div className="feature">
        <HandHeart />
        <div>
          <h4>HANDPICKED</h4>
          <p>WITH LOVE</p>
        </div>
      </div>

      <div className="feature">
        <Gem />
        <div>
          <h4>PREMIUM QUALITY</h4>
          <p>SILK SAREES</p>
        </div>
      </div>

      <div className="feature">
        <Truck />
        <div>
          <h4>WORLDWIDE</h4>
          <p>SHIPPING</p>
        </div>
      </div>

      <div className="feature">
        <ShieldCheck />
        <div>
          <h4>SECURE PAYMENT</h4>
          <p>OPTIONS</p>
        </div>
      </div>

    </section>
  );
}

export default FeatureBar;