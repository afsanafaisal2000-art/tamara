import "../styles/Testimonials.css";

const reviews = [
  {
    name: "Anjali Nair",
    review:
      "The saree quality was absolutely amazing. The fabric, colour and finish exceeded my expectations.",
  },
  {
    name: "Meera Thomas",
    review:
      "Beautiful collection with premium quality. Delivery was quick and the packaging was elegant.",
  },
  {
    name: "Aisha Rahman",
    review:
      "I received so many compliments wearing my TAAMARA saree. Definitely ordering again!",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <p>Trusted by women who love timeless elegance.</p>

      <div className="testimonial-grid">
        {reviews.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="review">"{item.review}"</p>

            <h3>{item.name}</h3>

            <div className="stars">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;