function Featured({ addToCart }) {
  const products = [
    {
      id: 1,
      name: "Dragon Edition Chronograph",
      price: 499,
      image:
        "src/assets/watch4.jpg",
    },

    {
      id: 2,
      name: "Royal Gold Master",
      price: 199,
      image:
        "src/assets/watch5.jpg",
    },

    {
      id: 3,
      name: "Platinum Prestige",
      price: 299,
      image:
        "src/assets/watch6.jpg",
    },
  ];

  return (
    <section className="featured" id="featured">
      <h2>Featured Watches</h2>

      <div className="featured-grid">
        {products.map((product) => (
          <div
            className="featured-card"
            key={product.id}
            data-aos="zoom-in"
          >
            <img
              src={product.image}
              alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>${product.price}</p>

            <button
              className="add-cart-btn"
              onClick={() => addToCart(product.price)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Featured;