import "../styles/Collection.css";

import kanjivaram from "../assets/products/kanjivaram.jpg";
import banarasi from "../assets/products/banarasi.jpg";
import organza from "../assets/products/organza.jpg";
import cotton from "../assets/products/cotton.jpg";

const products = [
  {
    image: kanjivaram,
    name: "Kanjivaram Silk",
    price: "₹4,999",
  },
  {
    image: banarasi,
    name: "Banarasi Silk",
    price: "₹3,999",
  },
  {
    image: organza,
    name: "Organza Saree",
    price: "₹2,799",
  },
  {
    image: cotton,
    name: "Cotton Saree",
    price: "₹1,999",
  },
];

function Collection() {
  return (
    <section className="collection">
      <h2>Our Collections</h2>

      <p>Handpicked elegance for every occasion</p>

      <div className="collection-grid">
        {products.map((item, index) => (
          <div className="card" key={index}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <span>{item.price}</span>

            <button>View Details</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Collection;